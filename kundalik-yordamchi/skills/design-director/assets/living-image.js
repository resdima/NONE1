/* LivingImage: turns a still photo into a cinemagraph with WebGL (no libraries).
   Effects, each optional: water ripple + shimmering reflections, twinkling lights with glow,
   twinkling stars, drifting fog band, breathing sky, film grain, and a camera (zoom/pan) you drive from scroll.
   Usage: var li = LivingImage(container, {src:"img/hero.webp", water:[x0,y0,x1,y1], fog:[y,height,strength],
            sky:0.45, light:0.55, warm:true, stars:true, glow:1, grain:0.035});
          li.camera(zoom, panX, panY)   // zoom >= 1, pan -1..1 within the spare area
   Coordinates are fractions of the image, top-left = 0,0. The container keeps an <img> as fallback/poster. */
function LivingImage(box, o) {
  "use strict";
  o = Object.assign({water: null, fog: null, sky: -1, light: 0.6, warm: true, stars: false, glow: 1, grain: 0.035, ripple: 1, fogColor: [0.36, 0.42, 0.55]}, o || {});
  var cv = document.createElement("canvas"), gl = null;
  cv.setAttribute("aria-hidden", "true");
  cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .8s";
  try { gl = cv.getContext("webgl", {premultipliedAlpha: false, antialias: false}); } catch (e) {}
  var api = {camera: function () {}, ok: false};
  if (!gl) return api;
  box.appendChild(cv);
  var VS = "attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
  var FS = [
    "precision highp float;varying vec2 v;uniform sampler2D T;uniform vec2 R,I,P;uniform float Z,t,SKY,LT,WARM,ST,GL,GR,RP;",
    "uniform vec4 W;uniform vec3 F,FC;",
    "float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}",
    "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}",
    "float fb(vec2 p){float a=.5,s=0.;for(int k=0;k<4;k++){s+=a*n(p);p*=2.03;a*=.5;}return s;}",
    "vec3 tx(vec2 u){return texture2D(T,clamp(u,.001,.999)).rgb;}",
    "float lm(vec3 c){return dot(c,vec3(.299,.587,.114));}",
    "float lmask(vec3 c){float m=smoothstep(LT,LT+.18,lm(c));return WARM>.5?m*smoothstep(.04,.16,c.r-c.b):m;}",
    "void main(){",
    // object-fit: cover, then camera zoom and pan
    " vec2 s=R/I;float k=max(s.x,s.y);vec2 vis=R/(I*k)/Z;vec2 off=(1.-vis)*(.5+.5*P);",
    " vec2 u=off+vec2(v.x,1.-v.y)*vis;",
    // water: ripple grows with distance below the waterline, plus slow swell
    " if(W.w>W.y&&u.x>W.x&&u.x<W.z&&u.y>W.y&&u.y<W.w){float d=(u.y-W.y)/(W.w-W.y);float e=smoothstep(0.,.08,d)*smoothstep(0.,.03,min(u.x-W.x,W.z-u.x));",
    "  u.x+=RP*e*(sin(u.y*260.+t*1.7+n(u*40.+t*.3)*6.)*.0016+(n(vec2(u.y*90.,t*.5))-.5)*.003*d);u.y+=RP*e*sin(u.x*90.+t*1.1)*.0008;}",
    // sky: clouds breathe
    " float sk=SKY>0.?smoothstep(SKY,SKY-.08,u.y):0.;u+=sk*(vec2(fb(u*3.+t*.03),fb(u*3.+7.+t*.025))-.5)*.006;",
    " vec3 c=tx(u);",
    // lights: twinkle on the light itself and a soft halo from neighbours
    " float tw=.78+.44*n(u*90.+vec2(t*1.6,-t*1.1));float m0=lmask(c);c+=c*m0*(tw-.78)*1.4;",
    " if(GL>0.){vec2 px=1./I;float hl=0.;for(int a=0;a<8;a++){float an=float(a)*.785;vec2 dd=vec2(cos(an),sin(an));hl+=lmask(tx(u+dd*px*5.))+.6*lmask(tx(u+dd*px*11.));}",
    "  c+=vec3(1.,.66,.3)*hl/12.8*GL*.55*(.85+.3*n(u*30.+t));}",
    // stars: small cool points in the sky twinkle fast
    " if(ST>.5){float sm=smoothstep(.42,.7,lm(c))*step(c.r,c.b+.06)*(SKY>0.?smoothstep(SKY+.05,SKY-.05,u.y):1.);c*=1.+sm*(n(u*400.+t*4.)-.45)*1.6;}",
    // fog band drifting sideways
    " if(F.z>0.){float b=exp(-pow((u.y-F.x)/F.y,2.));float f=fb(vec2(u.x*3.-t*.035,u.y*9.+t*.01))*fb(vec2(u.x*1.7+t*.02,u.y*5.));c=mix(c,FC,clamp(b*f*F.z*1.6,0.,.75));}",
    // grain and a gentle vignette
    " c+=(h(v*R+fract(t)*91.)-.5)*GR;vec2 q=v-.5;c*=1.-dot(q,q)*.35;",
    " gl_FragColor=vec4(c,1.);}"].join("\n");
  function sh(t, src) { var s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(s); return s; }
  var pr = gl.createProgram();
  try { gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); } catch (e) { cv.remove(); console.warn("LivingImage", e); return api; }
  gl.useProgram(pr);
  var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  var lp = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
  var L = {}; ["T", "R", "I", "P", "Z", "t", "SKY", "LT", "WARM", "ST", "GL", "GR", "RP", "W", "F", "FC"].forEach(function (k) { L[k] = gl.getUniformLocation(pr, k); });
  var cam = {z: 1, x: 0, y: 0}, iw = 1, ih = 1, ready = false, on = false, t0 = performance.now();
  var RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var img = new Image();
  img.onload = function () {
    iw = img.naturalWidth; ih = img.naturalHeight;
    var tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); } catch (e) { cv.remove(); return; }
    ["TEXTURE_MIN_FILTER", "TEXTURE_MAG_FILTER"].forEach(function (f) { gl.texParameteri(gl.TEXTURE_2D, gl[f], gl.LINEAR); });
    ["TEXTURE_WRAP_S", "TEXTURE_WRAP_T"].forEach(function (f) { gl.texParameteri(gl.TEXTURE_2D, gl[f], gl.CLAMP_TO_EDGE); });
    gl.uniform1i(L.T, 0); gl.uniform2f(L.I, iw, ih);
    gl.uniform1f(L.SKY, o.sky); gl.uniform1f(L.LT, o.light); gl.uniform1f(L.WARM, o.warm ? 1 : 0); gl.uniform1f(L.ST, o.stars ? 1 : 0);
    gl.uniform1f(L.GL, o.glow); gl.uniform1f(L.GR, o.grain); gl.uniform1f(L.RP, o.ripple);
    gl.uniform4fv(L.W, o.water || [0, 0, 0, 0]); gl.uniform3fv(L.F, o.fog || [0, 1, 0]); gl.uniform3fv(L.FC, o.fogColor);
    ready = true; api.ok = true; draw(); cv.style.opacity = 1;
  };
  img.src = o.src;
  function draw() {
    if (!ready) return;
    var dpr = Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.25 : 1.5), w = Math.round(box.clientWidth * dpr), h = Math.round(box.clientHeight * dpr);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
    gl.uniform2f(L.R, w, h); gl.uniform1f(L.Z, Math.max(1, cam.z)); gl.uniform2f(L.P, cam.x, cam.y);
    gl.uniform1f(L.t, RM ? 0 : (performance.now() - t0) / 1000);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  new IntersectionObserver(function (e) { on = e[0].isIntersecting; }, {rootMargin: "100px"}).observe(box);
  (function loop() { if (on && !RM) draw(); requestAnimationFrame(loop); })();
  api.camera = function (z, x, y) { cam.z = z; cam.x = x || 0; cam.y = y || 0; if (RM || !on) draw(); };
  return api;
}
