/* NIMBUS — "Rise Above the Cloud"
   Procedural alpine hero: GPU height fields, glass ring, cloud bank, snow.
   three.js r149 (UMD). */
(function () {
'use strict';

var T = window.THREE;
var canvas = document.getElementById('gl');
var boot   = document.getElementById('boot');
var navEl  = document.getElementById('nav');
var whiteout = document.getElementById('whiteout');
var stage  = document.getElementById('stage');
var WORKSHOP_CFG = window.__WORKSHOP_SCENE || {};
var ENABLE_TYPE = WORKSHOP_CFG.showType !== false;
var ENABLE_RING = WORKSHOP_CFG.showRing !== false;
var ENABLE_CRYSTALS = WORKSHOP_CFG.showCrystals !== false;
var ENABLE_ASCENT = WORKSHOP_CFG.enableAscent !== false;
var ORBIT_STRENGTH = Math.max(0, Number(WORKSHOP_CFG.orbitStrength) || 1);

/* ── viewport helpers (defensive: hidden tabs report 0) ─────────────── */
function vw(){ return Math.max(1, window.innerWidth  || document.documentElement.clientWidth  || Math.min(screen.width, 1600)); }
function vh(){ return Math.max(1, window.innerHeight || document.documentElement.clientHeight || Math.min(screen.height, 900)); }

var W = vw(), H = vh();
var MOBILE = W < 900;

/* ── world constants ───────────────────────────────────────────────── */
var SEA_TOP   = 360;
var HTOP      = 1150;          // summit height
var DECK_RISE = 1350;          // how far the cloud deck climbs over the scroll
var MTN_FOLLOW= 0.48;          // the massif rides up this fraction of that. Past
                               // ~0.5 its drowned plain reaches eye level and
                               // draws a razor horizon straight across the frame.
var MTN_LEAD  = 170;           // ...plus a lead-in that offsets the camera's climb
var SUMMIT_Z  = -1200;
var FAR_SIZE  = 9000, FAR_CX = 0,   FAR_CZ = -600;
var NEAR_SIZE = 7400, NEAR_CX = 0,  NEAR_CZ = SUMMIT_Z + 1550;
var CAM0 = new T.Vector3(0, 690, 3250);

/* ── renderer ──────────────────────────────────────────────────────── */
var renderer = new T.WebGLRenderer({ canvas: canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
renderer.setSize(W, H, false);
var PR_MAX = Math.min(window.devicePixelRatio || 1, MOBILE ? 1.2 : 1.5);
var pr = PR_MAX;
renderer.setPixelRatio(pr);
renderer.outputEncoding = T.sRGBEncoding;
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.84;

var gl2 = renderer.capabilities.isWebGL2;
var floatOK = gl2 && !!renderer.getContext().getExtension('EXT_color_buffer_float');

var scene  = new T.Scene();
var camera = new T.PerspectiveCamera(36, W / H, 4, 26000);
camera.position.copy(CAM0);

/* Portrait / narrow viewports: keep the massif inside the frame by widening the
   vertical fov and pulling the camera back rather than cropping the hero. */
var fitFov = 36, fitDist = CAM0.z - SUMMIT_Z, fitY = CAM0.y;
function fitCamera() {
  var a = Math.max(W / H, 0.35);
  fitFov = (a < 0.95) ? 54 : (a < 1.35 ? 44 : 36);
  var halfV = T.MathUtils.degToRad(fitFov / 2);
  var halfH = Math.atan(Math.tan(halfV) * a);
  // portrait crops the massif rather than dollying the camera into the haze
  var margin = a < 1.25 ? 0.74 : 1.04;
  var d = (1320 / Math.tan(halfH)) * margin;
  fitDist = Math.min(Math.max(d, 4450), 6200);
  fitY = 820 - 130 * (fitDist / 4450);
}
fitCamera();


/* ── palette ───────────────────────────────────────────────────────── */
var SKY_ZENITH = new T.Color(0x01040d);
var SKY_MID    = new T.Color(0x0a1730);
var SKY_HAZE   = new T.Color(0x294466);
var SUN_TINT   = new T.Color(0x9dc5ff);
var SUN_DIR    = new T.Vector3(0.83, 0.255, -0.50).normalize(); // toward the sun

/* ══════════════════════════════════════════════════════════════════════
   NOISE  (shared GLSL)
   ════════════════════════════════════════════════════════════════════ */
var NOISE = [
'float hash1(vec2 p){',
'  p = 50.0*fract(p*0.3183099 + vec2(0.71,0.113));',
'  return -1.0 + 2.0*fract(p.x*p.y*(p.x+p.y));',
'}',
'vec2 hash2(vec2 p){',
'  p = vec2(dot(p,vec2(127.1,311.7)), dot(p,vec2(269.5,183.3)));',
'  return -1.0 + 2.0*fract(sin(p)*43758.5453123);',
'}',
'float gnoise(vec2 p){',
'  vec2 i = floor(p), f = fract(p);',
'  vec2 u = f*f*(3.0-2.0*f);',
'  return mix(mix(dot(hash2(i+vec2(0.0,0.0)), f-vec2(0.0,0.0)),',
'                 dot(hash2(i+vec2(1.0,0.0)), f-vec2(1.0,0.0)), u.x),',
'             mix(dot(hash2(i+vec2(0.0,1.0)), f-vec2(0.0,1.0)),',
'                 dot(hash2(i+vec2(1.0,1.0)), f-vec2(1.0,1.0)), u.x), u.y);',
'}',
// value noise + analytic gradient (iq)
'vec3 noised(vec2 x){',
'  vec2 p = floor(x), f = fract(x);',
'  vec2 u  = f*f*f*(f*(f*6.0-15.0)+10.0);',
'  vec2 du = 30.0*f*f*(f*(f-2.0)+1.0);',
'  float a = hash1(p+vec2(0.0,0.0));',
'  float b = hash1(p+vec2(1.0,0.0));',
'  float c = hash1(p+vec2(0.0,1.0));',
'  float d = hash1(p+vec2(1.0,1.0));',
'  float k0=a, k1=b-a, k2=c-a, k3=a-b-c+d;',
'  return vec3(k0 + k1*u.x + k2*u.y + k3*u.x*u.y,',
'              du*vec2(k1 + k3*u.y, k2 + k3*u.x));',
'}',
'const mat2 M2 = mat2(0.80, 0.60, -0.60, 0.80);',
'float fbm(vec2 p, const int oct){',
'  float a = 0.5, s = 0.0;',
'  for(int i=0;i<8;i++){ if(i>=oct) break; s += a*gnoise(p); p = M2*p*2.03; a *= 0.5; }',
'  return s;',
'}',
'float ridged(vec2 p, const int oct){',
'  float a = 0.5, s = 0.0, prev = 1.0, tot = 0.0;',
'  for(int i=0;i<9;i++){ if(i>=oct) break;',
'    float n = 1.0 - abs(gnoise(p));',
'    n *= n; s += a*n*prev; prev = mix(1.0, n, 0.72); tot += a;',
'    p = M2*p*2.07; a *= 0.5; }',
'  return s/tot;',
'}',
// erosion-damped ridged fBm: high octaves fade on steep ground, so faces stay
// smooth and only the crests keep detail.  This is what makes it read alpine.
'float erode(vec2 p, const int oct, float damp){',
'  float a = 0.5, h = 0.0, tot = 0.0;',
'  vec2 d = vec2(0.0);',
'  for(int i=0;i<9;i++){ if(i>=oct) break;',
'    vec3 n = noised(p);',
'    float v = 1.0 - abs(n.x);',
'    vec2  g = -sign(n.x)*n.yz;',
'    d += g;',
'    h += a * v / (1.0 + damp*dot(d,d));',
'    tot += a;',
'    p = M2*p*2.02; a *= 0.5; }',
'  return h/tot;',
'}'
].join('\n');

/* ══════════════════════════════════════════════════════════════════════
   TERRAIN HEIGHT FIELD (GLSL, rendered to textures)
   ════════════════════════════════════════════════════════════════════ */
var TERRAIN_FN = [
'float segD(vec2 p, vec2 a, vec2 b, out float t){',
'  vec2 pa = p-a, ba = b-a;',
'  t = clamp(dot(pa,ba)/max(dot(ba,ba),1e-4), 0.0, 1.0);',
'  return length(pa - ba*t);',
'}',
// one crest running out from a summit
'float crest(vec2 p, vec2 c, float top, float deg, float len, float endF, float fall, float flt){',
'  float a = radians(deg);',
'  vec2 b = c + vec2(cos(a), sin(a))*len;',
'  float t; float d = segD(p, c, b, t);',
'  float tt = smoothstep(flt, 1.0, t);',
'  float hc = mix(top, top*endF, tt*tt*(3.0-2.0*tt));',
'  return hc - fall*d;',
'}',
'float smax(float a, float b, float k){',
'  float t = clamp(0.5 + 0.5*(a-b)/k, 0.0, 1.0);',
'  return mix(b, a, t) + k*t*(1.0-t);',
'}',
'float horn(vec2 p, vec2 c, float top, float slope, vec2 an, float rot){',
'  vec2 v = p - c;',
'  float ca = cos(rot), sa = sin(rot);',
'  v = vec2(v.x*ca - v.y*sa, v.x*sa + v.y*ca) * an;',
'  return top - slope*length(v);',
'}',
'float massif(vec2 p){',
'  float h = -1e5;',
// ── hero massif: a horn with long ridge blades
'  vec2 c = vec2(0.0, SZ);',
'  h = smax(h, horn(p, c, 1305.0, 2.62, vec2(1.00, 0.86), 0.30), 105.0);',
'  h = smax(h, horn(p, c + vec2(30.0,-40.0), 1010.0, 1.26, vec2(1.00, 0.88), 0.30), 105.0);',
'  h = smax(h, horn(p, c + vec2( 205.0,  75.0), 1215.0, 2.38, vec2(1.00, 0.92), -0.20), 105.0);',
'  h = smax(h, horn(p, c + vec2(-245.0, 130.0), 1095.0, 2.48, vec2(1.00, 0.95),  0.50), 105.0);',
// two long shoulders that set the wide base, swept back
'  h = smax(h, crest(p, c, 1305.0, 205.0, 2100.0, 0.05, 1.367, 0.05), 105.0);',
'  h = smax(h, crest(p, c, 1305.0, 337.0, 2350.0, 0.04, 1.273, 0.05), 105.0);',
// short ribs toward the viewer keep the face from reading flat
'  h = smax(h, crest(p, c, 1305.0, 108.0,  760.0, 0.42, 2.171, 0.12), 105.0);',
'  h = smax(h, crest(p, c, 1305.0,  62.0,  700.0, 0.46, 2.278, 0.12), 105.0);',
'  h = smax(h, crest(p, c, 1305.0, 262.0,  980.0, 0.30, 2.010, 0.10), 105.0);',
// ── left range, well off to the side and set back
'  vec2 l = vec2(-3150.0, SZ+300.0);',
'  h = smax(h, horn(p, l, 640.0, 2.00, vec2(1.00, 0.90), 0.80), 105.0);',
'  h = smax(h, horn(p, l + vec2(60.0,-30.0), 505.0, 1.16, vec2(1.00, 0.90), 0.80), 105.0);',
'  h = smax(h, crest(p, l, 640.0, 196.0, 1700.0, 0.05, 1.152, 0.07), 105.0);',
'  h = smax(h, crest(p, l,  640.0, 22.0, 1900.0, 0.05, 1.099, 0.07), 105.0);',
'  h = smax(h, crest(p, l+vec2(700.0,420.0), 470.0, 130.0, 900.0, 0.20, 1.608, 0.10), 105.0);',
// ── right range
'  vec2 r = vec2(3050.0, SZ+120.0);',
'  h = smax(h, horn(p, r, 720.0, 2.05, vec2(1.00, 0.86), -0.60), 105.0);',
'  h = smax(h, horn(p, r + vec2(-40.0,-50.0), 566.0, 1.14, vec2(1.00, 0.86), -0.60), 105.0);',
'  h = smax(h, crest(p, r, 720.0, 340.0, 1900.0, 0.05, 1.126, 0.07), 105.0);',
'  h = smax(h, crest(p, r, 720.0, 160.0, 2100.0, 0.05, 1.072, 0.07), 105.0);',
'  h = smax(h, crest(p, r+vec2(-820.0,520.0), 520.0, 55.0, 950.0, 0.22, 1.554, 0.10), 105.0);',
// ── far range behind everything (reads as haze layers)
'  vec2 f1 = vec2(-2100.0, SZ-2100.0);',
'  h = smax(h, horn(p, f1, 880.0, 0.96, vec2(1.0,0.9), 0.10), 105.0);',
'  h = smax(h, crest(p, f1, 880.0, 355.0, 2400.0, 0.10, 0.965, 0.05), 105.0);',
'  h = smax(h, crest(p, f1, 880.0, 175.0, 2200.0, 0.12, 1.005, 0.05), 105.0);',
'  vec2 f2 = vec2(2300.0, SZ-2500.0);',
'  h = smax(h, horn(p, f2, 960.0, 0.98, vec2(1.0,0.9), -0.30), 105.0);',
'  h = smax(h, crest(p, f2, 960.0, 350.0, 2600.0, 0.08, 0.938, 0.05), 105.0);',
'  h = smax(h, crest(p, f2, 960.0, 170.0, 2400.0, 0.10, 0.992, 0.05), 105.0);',
// ── low ridge crossing the near foreground on the left
'  vec2 n1 = vec2(-3300.0, SZ+3100.0);',
'  h = smax(h, horn(p, n1, 210.0, 0.62, vec2(1.0,0.85), 0.3), 105.0);',
'  h = smax(h, crest(p, n1, 210.0, 350.0, 1800.0, 0.06, 0.616, 0.06), 105.0);',
'  h = smax(h, crest(p, n1, 210.0, 168.0, 1600.0, 0.10, 0.670, 0.06), 105.0);',
'  return h;',
'}',
'float ribs(vec2 w, vec2 c, float k, float rs){',
'  vec2 rel = w - c;',
'  float rr = length(rel);',
'  float th = atan(rel.x, rel.y);',            // seam points away from the camera
'  th += fbm(rel*0.00085, 3)*0.42;',
'  return ridged(vec2(th*k, rr*rs), 5);',
'}',
'float terrainH(vec2 w){',
'  float base = massif(w);',
'  float shell = smoothstep(-260.0, 160.0, base);',
'  float alt   = clamp(base/1150.0, 0.0, 1.0);',
'  vec2 q  = w*0.00085;',
'  vec2 wp = vec2(fbm(q*0.75 + vec2( 2.31, 7.13), 3), fbm(q*0.75 + vec2( 9.27, 4.41), 3));',
'  vec2 qw = q + wp*0.30;',
'  float er  = erode(qw*1.48, 4, 0.42);',
'  float er3 = erode(qw*4.05 + vec2(1.7,8.2), 4, 0.42);',
'  float er2 = erode(qw*9.50 + vec2(5.0,3.0), 4, 0.52);',
'  float ro  = ridged(qw*19.0 + vec2(8.0,2.0), 3);',
'  float h = max(base, 0.0);',
'  h += (er - 0.470) * 610.0 * shell * (0.26 + 0.74*alt);',
'  h += (er3 - 0.470) * 285.0 * shell * (0.28 + 0.72*alt);',
'  h += (er2 - 0.470) * 52.0 * shell * (0.34 + 0.66*alt);',
'  h += (ro  - 0.500) * 17.0 * shell * (0.40 + 0.60*alt);',
'  float wHero = smoothstep(3200.0, 700.0, distance(w, vec2(0.0, SZ)));',
'  h += (ribs(w, vec2(0.0, SZ), 5.6, 0.0058) - 0.50) * 44.0 * shell * wHero * alt;',
// broad snow apron / rolling ground everywhere
'  h += (fbm(w*0.00042 + vec2(31.0,17.0), 4)) * 44.0;',
'  float fg = smoothstep(400.0, 3400.0, w.y);',
'  h += fg * (150.0 + fbm(w*0.00088 + vec2(7.0,23.0), 4)*160.0);',
'  h += fg * fbm(w*0.0034 + vec2(19.0,5.0), 3) * 14.0;',
'  h += (fbm(w*0.0016  + vec2(3.0,11.0), 3)) * 11.0;',
'  return max(h, -30.0);',
'}'
].join('\n').replace(/SZ/g, SUMMIT_Z.toFixed(1));

var heightMat = new T.ShaderMaterial({
  uniforms: { uOrigin: { value: new T.Vector2() }, uSize: { value: 1 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: [
    'precision highp float;',
    'varying vec2 vUv; uniform vec2 uOrigin; uniform float uSize;',
    NOISE, TERRAIN_FN,
    'void main(){',
    '  vec2 w = uOrigin + (vUv-0.5)*uSize;',
    '  gl_FragColor = vec4(terrainH(w), 0.0, 0.0, 1.0);',
    '}'
  ].join('\n')
});

function makeHeightRT(res) {
  var rt = new T.WebGLRenderTarget(res, res, {
    minFilter: T.LinearFilter, magFilter: T.LinearFilter,
    wrapS: T.ClampToEdgeWrapping, wrapT: T.ClampToEdgeWrapping,
    format: floatOK ? T.RedFormat : T.RGBAFormat, type: floatOK ? T.FloatType : T.HalfFloatType,
    depthBuffer: false, stencilBuffer: false, generateMipmaps: false
  });
  return rt;
}
var quadScene = new T.Scene();
var quadCam   = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
var quadMesh  = new T.Mesh(new T.PlaneGeometry(2, 2), heightMat);
quadScene.add(quadMesh);

function bake(rt, cx, cz, size) {
  heightMat.uniforms.uOrigin.value.set(cx, cz);
  heightMat.uniforms.uSize.value = size;
  var prev = renderer.getRenderTarget();
  renderer.setRenderTarget(rt);
  renderer.render(quadScene, quadCam);
  renderer.setRenderTarget(prev);
}

/* Normals and the snow/rock mask are expensive per pixel, so bake them once
   into an RGBA8 map alongside each height field. */
var SZM_SRC = SUMMIT_Z.toFixed(1);
var normalMat = new T.ShaderMaterial({
  uniforms: { hTex: { value: null }, uOrigin: { value: new T.Vector2() }, uSize: { value: 1 }, uTexel: { value: 1 }, uDetail: { value: 1 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: [
    'precision highp float;',
    NOISE,
    'varying vec2 vUv;',
    'uniform sampler2D hTex; uniform vec2 uOrigin; uniform float uSize, uTexel, uDetail;',
    'void main(){',
    '  vec2 w = uOrigin + (vUv-0.5)*uSize;',
    '  float e = uTexel;',
    '  vec2 t = vec2(e/uSize, 0.0);',
    '  float hL = texture2D(hTex, vUv - t).r, hR = texture2D(hTex, vUv + t).r;',
    '  float hD = texture2D(hTex, vUv - t.yx).r, hU = texture2D(hTex, vUv + t.yx).r;',
    '  float hC = texture2D(hTex, vUv).r;',
    '  vec3 n0 = normalize(vec3(hL-hR, 2.0*e, hD-hU));',
    '  vec2 t4 = t*6.0;',
    '  float mL = texture2D(hTex, vUv - t4).r, mR = texture2D(hTex, vUv + t4).r;',
    '  float mD = texture2D(hTex, vUv - t4.yx).r, mU = texture2D(hTex, vUv + t4.yx).r;',
    '  vec3 nM = normalize(vec3(mL-mR, 12.0*e, mD-mU));',
    // ── snow first: it decides how much relief survives ──
    '  float slope = 1.0 - nM.y;',
    '  float grain = fbm(w*0.0030 + vec2(4.0,9.0), 4)*0.5 + 0.5;',
    '  float streak = fbm(vec2(w.x*0.0075, w.y*0.0018), 3)*0.5+0.5;',
    '  vec2 rel = w - vec2(0.0, SZM);',
    '  float ang = atan(rel.x, rel.y) + fbm(rel*0.0009, 3)*0.5;',
    '  float couloir = ridged(vec2(ang*24.0, length(rel)*0.0052), 3);',
    '  float thr = 0.470 + 0.082*grain + 0.034*streak + 0.046*(couloir-0.5)*2.0;',
    '  thr -= 0.10*smoothstep(420.0, 1150.0, hC);',
    '  float snow = smoothstep(thr+0.062, thr-0.062, slope);',
    '  snow = mix(snow, 1.0, smoothstep(330.0, 60.0, hC));',
    '  snow = mix(snow, min(snow+0.18,1.0), smoothstep(0.62, 0.97, streak));',
    '  snow = clamp(snow, 0.0, 1.0);',
    // ── relief: rock is carved, snow drapes over it and stays smooth ──
    '  vec3 n = n0;',
    '  if (uDetail > 0.5) {',
    '    float drape = mix(1.0, 0.14, snow);',
    '    vec2 dp = w*0.017; float e2 = 0.42;',
    '    float a0 = ridged(dp, 3);',
    '    float ax = ridged(dp+vec2(e2,0.0), 3);',
    '    float az = ridged(dp+vec2(0.0,e2), 3);',
    '    vec2 fp = w*0.070; float e3 = 0.40;',
    '    float b0 = ridged(fp+vec2(13.0,7.0), 2);',
    '    float bx = ridged(fp+vec2(13.0+e3,7.0), 2);',
    '    float bz = ridged(fp+vec2(13.0,7.0+e3), 2);',
    '    float amp = (0.22 + 0.34 * smoothstep(0.12, 0.42, 1.0-n0.y)) * drape;',
    '    n = normalize(n0 + vec3(-(ax-a0), 0.0, -(az-a0))*amp',
    '                     + vec3(-(bx-b0), 0.0, -(bz-b0))*0.085*drape);',
    // sedimentary bedding — exposed rock only
    '    vec2 fallD = normalize(n0.xz + vec2(1e-5));',
    '    float bedN = fbm(w*0.0011, 2);',
    '    float bed = sin(hC*0.030 + bedN*4.6) + 0.45*sin(hC*0.122 + bedN*2.1);',
    '    float steep = smoothstep(0.18, 0.55, 1.0-n0.y);',
    '    n = normalize(n + vec3(fallD.x, 0.0, fallD.y) * bed * 0.19 * steep * (1.0 - snow*0.88));',
    // sastrugi — barely there, just enough to keep flat snow off plastic
    '    float flatn = smoothstep(0.15, 0.03, 1.0-n0.y);',
    '    vec2 wdir = vec2(0.87, -0.49);',
    '    float rip = sin(dot(w, wdir)*0.028 + fbm(w*0.0009, 2)*4.0);',
    '    n = normalize(n + vec3(wdir.x, 0.0, wdir.y) * rip * 0.022 * flatn);',
    // snow leans toward the wide normal so faces read sculpted, not crumpled
    '    n = normalize(mix(n, normalize(mix(n0, nM, 0.55)), snow*0.55));',
    '  }',
    '  gl_FragColor = vec4(n*0.5+0.5, snow);',
    '}'
  ].join('\n').replace(/SZM/g, SZM_SRC)
});

/* Ray-marched sun shadow and sky occlusion, baked once. This is what turns the
   massif from a lit blob into readable ridges and faces. The spare B/A channels
   carry the rock-strata field and the cloud-deck height offset. */
var shadowMat = new T.ShaderMaterial({
  uniforms: { hTex: { value: null }, uOrigin: { value: new T.Vector2() }, uSize: { value: 1 },
              sunXZ: { value: new T.Vector2() }, sunT: { value: 0.26 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: [
    'precision highp float;',
    NOISE,
    'varying vec2 vUv;',
    'uniform sampler2D hTex; uniform vec2 uOrigin, sunXZ; uniform float uSize, sunT;',
    'float hAt(vec2 w){ return texture2D(hTex, (w-uOrigin)/uSize + 0.5).r; }',
    'void main(){',
    '  vec2 w = uOrigin + (vUv-0.5)*uSize;',
    '  float h0 = hAt(w);',
    '  float sh = 1.0, t = 10.0;',
    '  for (int i=0;i<26;i++){',
    '    if (t > 3000.0) break;',
    '    float hs = hAt(w + sunXZ*t);',
    '    float ang = (hs - h0)/t;',
    '    sh = min(sh, smoothstep(sunT + 0.025, sunT - 0.075, ang));',
    '    t = t*1.32 + 12.0;',
    '  }',
    '  float ao = 0.0;',
    '  for (int k=0;k<5;k++){',
    '    float a = 6.2831853*float(k)/5.0 + 0.4;',
    '    vec2 d = vec2(cos(a), sin(a));',
    '    float mx = 0.0, r = 12.0;',
    '    for (int j=0;j<6;j++){',
    '      float hh = hAt(w + d*r) - h0;',
    '      mx = max(mx, hh/r);',
    '      r *= 2.05;',
    '    }',
    '    ao += 1.0 - clamp(mx*0.62, 0.0, 1.0);',
    '  }',
    '  ao /= 5.0;',
    '  float band = fbm(w*0.0013, 2)*0.5 + 0.5;',
    '  float seaOff = fbm(w*0.00052 + vec2(4.0,9.0), 3) * 235.0',
    '               + fbm(w*0.0021  + vec2(7.0,2.0), 3) * 72.0',
    '               + fbm(w*0.0090  + vec2(1.0,6.0), 2) * 20.0;',
    '  gl_FragColor = vec4(sh, mix(0.56, 1.0, ao), band, seaOff/700.0 + 0.5);',
    '}'
  ].join('\n')
});

var RES_FAR  = MOBILE ? 512 : 1024;
var RES_NEAR = MOBILE ? 768 : 1536;
var rtFar  = makeHeightRT(RES_FAR);
var rtNear = makeHeightRT(RES_NEAR);
bake(rtFar,  FAR_CX,  FAR_CZ,  FAR_SIZE);
bake(rtNear, NEAR_CX, NEAR_CZ, NEAR_SIZE);

function makeNormalRT(res) {
  var rt = new T.WebGLRenderTarget(res, res, {
    minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter,
    wrapS: T.ClampToEdgeWrapping, wrapT: T.ClampToEdgeWrapping,
    format: T.RGBAFormat, type: T.UnsignedByteType,
    depthBuffer: false, stencilBuffer: false, generateMipmaps: true
  });
  rt.texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return rt;
}
function bakeNormals(rt, hRT, cx, cz, size, detail) {
  normalMat.uniforms.hTex.value = hRT.texture;
  normalMat.uniforms.uOrigin.value.set(cx, cz);
  normalMat.uniforms.uSize.value = size;
  normalMat.uniforms.uTexel.value = size / rt.width;
  normalMat.uniforms.uDetail.value = detail;
  quadMesh.material = normalMat;
  var prev = renderer.getRenderTarget();
  renderer.setRenderTarget(rt);
  renderer.render(quadScene, quadCam);
  renderer.setRenderTarget(prev);
  quadMesh.material = heightMat;
}
var nFar  = makeNormalRT(RES_FAR);
var nNear = makeNormalRT(RES_NEAR);
bakeNormals(nFar,  rtFar,  FAR_CX,  FAR_CZ,  FAR_SIZE,  0.0);
bakeNormals(nNear, rtNear, NEAR_CX, NEAR_CZ, NEAR_SIZE, 1.0);

function bakeShadow(rt, hRT, cx, cz, size, dir) {
  shadowMat.uniforms.hTex.value = hRT.texture;
  shadowMat.uniforms.uOrigin.value.set(cx, cz);
  shadowMat.uniforms.uSize.value = size;
  var l = (dir || SUN_DIR).clone();
  var hz = Math.sqrt(l.x * l.x + l.z * l.z);
  shadowMat.uniforms.sunXZ.value.set(l.x / hz, l.z / hz);
  shadowMat.uniforms.sunT.value = l.y / hz;
  quadMesh.material = shadowMat;
  var prev = renderer.getRenderTarget();
  renderer.setRenderTarget(rt);
  renderer.render(quadScene, quadCam);
  renderer.setRenderTarget(prev);
  quadMesh.material = heightMat;
}
var sFar  = makeNormalRT(MOBILE ? 320 : 512);
var sNear = makeNormalRT(MOBILE ? 448 : 768);
bakeShadow(sFar,  rtFar,  FAR_CX,  FAR_CZ,  FAR_SIZE);
bakeShadow(sNear, rtNear, NEAR_CX, NEAR_CZ, NEAR_SIZE);

/* The long-ascent section is this same massif at sunset. A low sun casts
   completely different shadows, so it gets its own baked pair rather than the
   noon maps re-lit — re-using them puts every shadow on the wrong side. */
var SUNSET_DIR = new T.Vector3(0.955, 0.088, -0.28).normalize();
var sFarDusk = sFar, sNearDusk = sNear;
if (ENABLE_ASCENT) {
  sFarDusk = makeNormalRT(MOBILE ? 320 : 512);
  sNearDusk = makeNormalRT(MOBILE ? 448 : 768);
  bakeShadow(sFarDusk,  rtFar,  FAR_CX,  FAR_CZ,  FAR_SIZE, SUNSET_DIR);
  bakeShadow(sNearDusk, rtNear, NEAR_CX, NEAR_CZ, NEAR_SIZE, SUNSET_DIR);
}

/* ══════════════════════════════════════════════════════════════════════
   TERRAIN MESH  — grid warped so cells are finest at the massif
   ════════════════════════════════════════════════════════════════════ */
/* tailX/tailZ push the outermost ring of cells far past the frame without
   touching the density over the massif — u^15 is still under 4% at u = 0.8.
   Without it the grid simply ends, and a straight polygon boundary walks into
   shot the moment the camera climbs above the deck. */
function warpedGrid(sizeX, sizeZ, N, a, cx, cz, tailX, tailZ) {
  var g = new T.BufferGeometry();
  var pos = new Float32Array((N + 1) * (N + 1) * 3);
  var idx = [];
  var k = 0;
  tailX = tailX || 0; tailZ = tailZ || 0;
  function f(u) { return u * (a + (1 - a) * u * u); }   // u in [-1,1]
  function tail(u) { var u2 = u * u, u4 = u2 * u2, u8 = u4 * u4; return u * u4 * u8 * u2; } // u^15
  for (var j = 0; j <= N; j++) {
    var v = (j / N) * 2 - 1, z = cz + f(v) * sizeZ * 0.5 + tail(v) * tailZ;
    for (var i = 0; i <= N; i++) {
      var u = (i / N) * 2 - 1, x = cx + f(u) * sizeX * 0.5 + tail(u) * tailX;
      pos[k++] = x; pos[k++] = 0; pos[k++] = z;
    }
  }
  var big = (N + 1) * (N + 1) > 65535;
  for (var j2 = 0; j2 < N; j2++) for (var i2 = 0; i2 < N; i2++) {
    var A = j2 * (N + 1) + i2, B = A + 1, C = A + N + 1, D = C + 1;
    idx.push(A, C, B, B, C, D);
  }
  g.setAttribute('position', new T.BufferAttribute(pos, 3));
  g.setIndex(big ? new T.BufferAttribute(new Uint32Array(idx), 1)
                 : new T.BufferAttribute(new Uint16Array(idx), 1));
  g.boundingSphere = new T.Sphere(new T.Vector3(cx, 400, cz),
    Math.max(sizeX, sizeZ) + Math.max(tailX, tailZ) * 2);
  return g;
}

var GRID_N = MOBILE ? 240 : 420;
var terrainGeo = warpedGrid(8200, 9600, GRID_N, 0.58, 0, SUMMIT_Z + 1500, 12000, 14000);

var terrainUniforms = {
  hNear:   { value: rtNear.texture },
  hFar:    { value: rtFar.texture },
  nmNear:  { value: nNear.texture },
  nmFar:   { value: nFar.texture },
  shNear:  { value: sNear.texture },
  shFar:   { value: sFar.texture },
  nearC:   { value: new T.Vector2(NEAR_CX, NEAR_CZ) },
  nearS:   { value: NEAR_SIZE },
  farC:    { value: new T.Vector2(FAR_CX, FAR_CZ) },
  farS:    { value: FAR_SIZE },
  sunDir:  { value: SUN_DIR.clone() },
  hazeCol: { value: SKY_HAZE.clone() },
  skyCol:  { value: SKY_MID.clone() },
  sunCol:  { value: SUN_TINT.clone() },
  fogDen:  { value: 0.000112 },
  camPos:  { value: new T.Vector3() },
  uDetail: { value: 1.0 },
  seaCol:  { value: new T.Color(0xdfe8ef) },
  uTime:   { value: 0 },
  seaTop:  { value: SEA_TOP },
  uWhite:  { value: 0.0 },
  // how far the massif has ridden up the frame with the cloud deck on scroll
  uLift:   { value: 0.0 }
};

var SAMPLE_H = [
'uniform sampler2D hNear, hFar;',
'uniform vec2 nearC, farC; uniform float nearS, farS;',
'float nearK(vec2 w){',
'  vec2 d = abs((w-nearC)/nearS);',
'  return smoothstep(0.5, 0.40, max(d.x,d.y));',
'}',
// Past the baked maps the height texture clamps to its border row, which draws
// a dead-flat plateau with a hard rim. Sink it to a floor well under the deck
// instead, so the world simply becomes cloud sea in every direction.
'float farK(vec2 w){',
'  return smoothstep(5200.0, 4000.0, abs(w.x))',
'       * smoothstep(-5800.0, -4400.0, w.y) * smoothstep(6200.0, 4600.0, w.y);',
'}',
'float H(vec2 w){',
'  float hf = texture2D(hFar, (w-farC)/farS + 0.5).r;',
'  hf = mix(-450.0, hf, farK(w));',
'  float k = nearK(w);',
'  if (k <= 0.001) return hf;',
'  float hn = texture2D(hNear, (w-nearC)/nearS + 0.5).r;',
'  return mix(hf, hn, k);',
'}'
].join('\n');

var terrainMat = new T.ShaderMaterial({
  uniforms: terrainUniforms,
  vertexShader: [
    'precision highp float;',
    SAMPLE_H,
    'uniform float uLift;',
    // vW keeps the rock's own height so the strata, the snowline and the
    // cloud-sea band stay painted where they were baked; vP is where the vertex
    // actually ends up once lifted, and drives the fog distance and view ray.
    'varying vec3 vW, vP;',
    'void main(){',
    '  vec3 p = position;',
    '  p.y = H(p.xz);',
    '  vW = p;',
    '  vP = vec3(p.x, p.y + uLift, p.z);',
    '  gl_Position = projectionMatrix * modelViewMatrix * vec4(vP,1.0);',
    '}'
  ].join('\n'),
  fragmentShader: [
    'precision highp float;',
    'uniform sampler2D nmNear, nmFar, shNear, shFar;',
    'uniform vec2 nearC, farC; uniform float nearS, farS;',
    'varying vec3 vW, vP;',
    'uniform vec3 sunDir, hazeCol, skyCol, sunCol, camPos, seaCol;',
    'uniform float fogDen, uWhite, seaTop, uTime;',
    'void main(){',
    '  float dist = length(vP - camPos);',
    '  vec3 V = normalize(camPos - vP);',
    // the apron that keeps the grid boundary out of frame is pure haze — skip
    // the whole shading path for it rather than paying for eight texture fetches
    '  float fogE = 1.0 - exp(-fogDen*fogDen*dist*dist);',
    '  if (fogE > 0.9955) {',
    '    vec3 hzE = mix(hazeCol, mix(hazeCol, skyCol, 0.55), smoothstep(-100.0, 1100.0, vW.y));',
    '    hzE = mix(hzE, hzE*vec3(1.10,1.04,0.96), pow(max(dot(-V, normalize(sunDir)),0.0), 3.0)*0.55);',
    '    gl_FragColor = vec4(mix(hzE, vec3(0.95,0.965,0.97), uWhite), 1.0);',
    '    return;',
    '  }',
    '  vec2 dn = abs((vW.xz-nearC)/nearS);',
    '  float k = smoothstep(0.5, 0.40, max(dn.x,dn.y));',
    '  vec4 nm = mix(texture2D(nmFar,  (vW.xz-farC)/farS  + 0.5),',
    '                texture2D(nmNear, (vW.xz-nearC)/nearS + 0.5), k);',
    '  vec4 sa = mix(texture2D(shFar,  (vW.xz-farC)/farS  + 0.5),',
    '                texture2D(shNear, (vW.xz-nearC)/nearS + 0.5), k);',
    '  float sh = sa.r, ao2 = sa.g, bandN = (sa.b-0.5)*2.0, seaOff = (sa.a-0.5)*700.0;',
    '  vec3 n = normalize(nm.xyz*2.0 - 1.0);',
    '  float snow = clamp(nm.w, 0.0, 1.0);',
    '  float slope = clamp(1.0 - n.y, 0.0, 1.0);',
    // ── rock: sedimentary bedding bands, some iron-stained
    '  float strata = 0.5 + 0.5*sin(vW.y*0.028 + bandN*4.2);',
    '  float strata2 = 0.5 + 0.5*sin(vW.y*0.115 + bandN*2.0);',
    '  vec3 rock = mix(vec3(0.205,0.188,0.170), vec3(0.442,0.414,0.374), strata*0.66 + 0.34*strata2);',
    '  rock = mix(rock, rock*vec3(1.19,1.03,0.85), smoothstep(0.66,0.97,strata)*0.55);',
    '  rock = mix(rock, rock*vec3(0.92,0.96,1.06), smoothstep(0.30,0.02,strata)*0.5);',
    // ── snow: white on the heights, blue glacier ice pooling in the basins
    '  float ice = clamp(smoothstep(620.0, 130.0, vW.y) * (1.0 - slope*1.7), 0.0, 1.0);',
    '  vec3 snowC = mix(vec3(0.912,0.934,0.972), vec3(0.680,0.782,0.902), ice*0.62);',
    '  vec3 alb = mix(rock, snowC, snow);',
    // ── lighting: warm sun against a cool sky, snow bounce from below
    '  vec3 L = normalize(sunDir);',
    '  float ndl = max(dot(n, L), 0.0);',
    '  float shd = mix(1.0, sh, smoothstep(0.0, 0.13, ndl));',
    '  float wrap = clamp((dot(n,L)+0.40)/1.40, 0.0, 1.0);',
    '  float skyF = clamp(0.5 + 0.5*n.y, 0.0, 1.0);',
    '  float ao = mix(0.78, 1.0, smoothstep(0.0, 460.0, vW.y)) * mix(0.82, 1.0, 1.0-slope);',
    '  vec3 sunL   = vec3(0.540, 0.690, 1.000) * 1.28;',
    '  vec3 skyL   = vec3(0.110, 0.190, 0.350) * 0.88;',
    '  vec3 bounce = vec3(0.120, 0.190, 0.330) * 0.42;',
    '  vec3 lit = alb * (sunL*(ndl*shd + wrap*0.17*mix(0.32,1.0,shd))',
    '                  + (skyL*skyF + bounce*(1.0-skyF))*ao2) * ao;',
    // forward scatter: sunlit snow edges glow when you look toward the sun
    '  float fs = pow(max(dot(V, -L), 0.0), 4.0);',
    '  lit += snowC * snow * shd * fs * 0.13;',
    '  float spec = pow(max(dot(reflect(-L, n), V), 0.0), 7.0);',
    '  lit += sunCol * spec * mix(0.45, 1.0, snow) * shd * 0.022;',
    '  float rim = pow(1.0 - max(dot(n, V), 0.0), 3.0);',
    '  lit += vec3(0.58,0.68,0.82) * rim * 0.055;',
    // ── the cloud sea: everything below the deck drowns in it, ragged edge
    '  float sTop = seaTop + seaOff;',
    '  float inSea = smoothstep(sTop + 210.0, sTop - 300.0, vW.y);',
    '  float surf = 0.5 + 0.5*sin(seaOff*0.019 + bandN*3.4 + vW.x*0.0011);',
    '  float surf2 = 0.5 + 0.5*sin(seaOff*0.061 + vW.z*0.0026);',
    // The massif shadow lands on the deck a kilometre below the ridge that casts
    // it, so a single tap of the ray-marched map draws a razor edge across the
    // cloud that reads as a clipped polygon. Spread it into a real penumbra.
    '  float deckSh = shd;',
    '  if (inSea > 0.004) {',
    '    float acc = 0.0;',
    '    for (int i = 0; i < 5; i++) {',
    '      float a = 6.2831853*float(i)/5.0 + 0.7;',
    '      vec2 wo = vW.xz + vec2(cos(a), sin(a)) * 560.0;',
    '      float kk = smoothstep(0.5, 0.40, max(abs((wo.x-nearC.x)/nearS), abs((wo.y-nearC.y)/nearS)));',
    '      acc += mix(texture2D(shFar, (wo-farC)/farS + 0.5).r,',
    '                 texture2D(shNear, (wo-nearC)/nearS + 0.5).r, kk);',
    '    }',
    '    deckSh = mix(shd, acc*0.2, 0.88);',
    '  }',
    '  vec3 deck = seaCol * (0.87 + 0.21*deckSh) * (0.925 + 0.105*surf + 0.045*surf2);',
    '  lit = mix(lit, deck, inSea*0.97);',
    '  lit += deck * 0.14 * smoothstep(0.10, 0.55, inSea) * (1.0 - smoothstep(0.55, 0.95, inSea));',
    // mist creeping up the gullies just above the deck
    '  float band = smoothstep(sTop + 820.0, sTop + 90.0, vW.y);',
    '  float mN = clamp(seaOff/280.0 + 0.5 + 0.20*sin(uTime*0.19 + bandN*5.5 + vW.x*0.0009), 0.0, 1.0);',
    '  float mist = band * smoothstep(0.42, 0.86, mN*0.55 + (1.0-ao2)*0.85) * 0.62;',
    '  lit = mix(lit, deck*1.03, clamp(mist,0.0,0.8)*(1.0-inSea));',
    // ── aerial perspective
    '  float f = 1.0 - exp(-fogDen*fogDen*dist*dist);',
    '  float up = smoothstep(-100.0, 1100.0, vW.y);',
    '  vec3 hz = mix(hazeCol, mix(hazeCol, skyCol, 0.55), up);',
    '  hz = mix(hz, hz*vec3(1.10,1.04,0.96), pow(max(dot(-V, L),0.0), 3.0)*0.55);',
    '  lit = mix(lit, hz, clamp(f,0.0,1.0));',
    '  lit = mix(lit, vec3(0.95,0.965,0.97), uWhite);',
    '  gl_FragColor = vec4(lit, 1.0);',
    '}'
  ].join('\n')
});
var terrain = new T.Mesh(terrainGeo, terrainMat);
terrain.frustumCulled = false;
scene.add(terrain);

/* ══════════════════════════════════════════════════════════════════════
   THE ROUTE — a climbing line drawn on the massif
   Its vertices sample the same height texture the terrain does, in the vertex
   shader, so the line hugs the real rock without ever reading the target back
   to the CPU — readback of an R32F attachment is not portable, and the height
   field only exists on the GPU.
   ════════════════════════════════════════════════════════════════════ */
/* Placed on the face the section camera actually sees. The first attempt began
   at z≈1500, barely a thousand units in front of the camera, so most of the
   line projected off the left edge — a route has to be laid out against the
   shot, not against the plan. */
var ROUTE_PTS = [
  [ -910,-1080], [ -620,-1180], [ -730,-1330], [ -430,-1400],
  [ -300,-1520], [  -40,-1490], [   90,-1360], [   40,-1230]
];
var routeUniforms = {
  hNear:{ value: rtNear.texture }, hFar:{ value: rtFar.texture },
  nearC:{ value: new T.Vector2(NEAR_CX, NEAR_CZ) }, nearS:{ value: NEAR_SIZE },
  farC:{ value: new T.Vector2(FAR_CX, FAR_CZ) },   farS:{ value: FAR_SIZE },
  uLift:{ value: 0 }, uOff:{ value: 44 }, uTime:{ value: 0 },
  uW:{ value: 5.0 }, uRes:{ value: new T.Vector2(1600, 900) },
  uReveal:{ value: 0 }, uOp:{ value: 0 },
  uCol:{ value: new T.Color(0xffc888) }, uHot:{ value: new T.Color(0xfff6e8) }
};
/* A ribbon, not three offset lines. Offsetting a path in world XZ and then
   dropping each copy onto the terrain makes the copies splay apart wherever the
   ground is steep — which is exactly where a climbing route lives, so it read as
   tangled scribble. Widening in *screen space* keeps a constant visual thickness
   however steep the face is. */
function routeRibbon(pts, samples) {
  var curve = new T.CatmullRomCurve3(pts.map(function (q) {
    return new T.Vector3(q[0], 0, q[1]);
  }), false, 'catmullrom', 0.4);
  var v = curve.getSpacedPoints(samples);
  var n = samples + 1;
  var pos = new Float32Array(n * 2 * 3), nxt = new Float32Array(n * 2 * 3);
  var side = new Float32Array(n * 2), tt = new Float32Array(n * 2);
  for (var i = 0; i < n; i++) {
    var a = v[i], b = v[Math.min(n - 1, i + 1)];
    if (i === n - 1) { a = v[n - 1]; b = v[n - 1].clone().add(v[n - 1].clone().sub(v[n - 2])); }
    for (var k = 0; k < 2; k++) {
      var j = (i * 2 + k);
      pos[j*3] = a.x; pos[j*3+1] = 0; pos[j*3+2] = a.z;
      nxt[j*3] = b.x; nxt[j*3+1] = 0; nxt[j*3+2] = b.z;
      side[j] = k ? 1 : -1;
      tt[j] = i / samples;
    }
  }
  var idx = [];
  for (var q = 0; q < n - 1; q++) {
    var o = q * 2;
    idx.push(o, o+1, o+2, o+1, o+3, o+2);
  }
  var g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(pos, 3));
  g.setAttribute('aNext', new T.BufferAttribute(nxt, 3));
  g.setAttribute('aSide', new T.BufferAttribute(side, 1));
  g.setAttribute('aT', new T.BufferAttribute(tt, 1));
  g.setIndex(idx);
  return g;
}
function routeLine(pts, samples) {
  // Catmull-Rom through the control points, so the line reads as a walked path
  var curve = new T.CatmullRomCurve3(pts.map(function (q) {
    return new T.Vector3(q[0], 0, q[1]);
  }), false, 'catmullrom', 0.4);
  var v = curve.getSpacedPoints(samples);
  var pos = new Float32Array((samples + 1) * 3), tt = new Float32Array(samples + 1);
  for (var i = 0; i <= samples; i++) {
    pos[i*3] = v[i].x; pos[i*3+1] = 0; pos[i*3+2] = v[i].z;
    tt[i] = i / samples;
  }
  var g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(pos, 3));
  g.setAttribute('aT', new T.BufferAttribute(tt, 1));
  return g;
}
var routeMat = new T.ShaderMaterial({
  uniforms: routeUniforms, transparent: true, depthWrite: false, depthTest: false,
  blending: T.AdditiveBlending, side: T.DoubleSide,
  vertexShader: [
    'precision highp float;',
    SAMPLE_H,
    'attribute float aT, aSide;',
    'attribute vec3 aNext;',
    // SAMPLE_H does not declare uLift — the terrain shader brings its own
    'uniform float uLift, uOff, uW; uniform vec2 uRes;',
    'varying float vT, vS;',
    'void main(){',
    '  vec3 p = position;   p.y = H(p.xz) + uLift + uOff;',
    '  vec3 q = aNext;      q.y = H(q.xz) + uLift + uOff;',
    '  vec4 cp = projectionMatrix * modelViewMatrix * vec4(p,1.0);',
    '  vec4 cq = projectionMatrix * modelViewMatrix * vec4(q,1.0);',
    '  vec2 sp = cp.xy / max(cp.w, 1e-4) * uRes;',
    '  vec2 sq = cq.xy / max(cq.w, 1e-4) * uRes;',
    '  vec2 dir = normalize(sq - sp + vec2(1e-5));',
    '  vec2 nrm = vec2(-dir.y, dir.x) * aSide * uW;',
    '  cp.xy += nrm / uRes * cp.w;',
    '  vT = aT; vS = aSide;',
    '  gl_Position = cp;',
    '}'
  ].join('\n'),
  fragmentShader: [
    'precision highp float;',
    'uniform float uTime, uReveal, uOp; uniform vec3 uCol, uHot;',
    'varying float vT, vS;',
    'void main(){',
    '  if (vT > uReveal) discard;',                    // the line draws itself in
    '  float edge = 1.0 - abs(vS);',                   // soften across the ribbon
    '  float body = smoothstep(0.0, 0.55, edge);',
    '  float dash = smoothstep(0.42, 0.52, fract(vT*46.0 - uTime*0.75));',
    '  float head = smoothstep(0.05, 0.0, uReveal - vT);',
    // a pulse that keeps running the finished path, so it stays alive after the
    // reveal has passed
    '  float pulse = pow(max(0.0, sin((vT - uTime*0.14) * 6.2831853 * 1.0)), 26.0);',
    '  float a = (0.30 + 0.70*dash) * body * uOp;',
    '  a = max(a, (head + pulse*0.9) * body * uOp);',
    '  if (a < 0.008) discard;',
    // against lit snow an additive ribbon has to carry real energy or it vanishes
    '  vec3 c = mix(uCol, uHot, max(head, pulse)) * (2.1 + max(head, pulse)*2.2);',
    '  gl_FragColor = vec4(c*a, a);',
    '}'
  ].join('\n')
});
/* The camera needs the route's real heights to follow it, and the height field
   only exists on the GPU. R32F is not portably readable, so H is re-rendered
   into an RGBA8 target and decoded — once, at load, not per frame. */
function probeHeights(x0, z0, x1, z1, N) {
  var rt = new T.WebGLRenderTarget(N, N, { minFilter: T.NearestFilter, magFilter: T.NearestFilter,
    depthBuffer: false, stencilBuffer: false, generateMipmaps: false });
  var m = new T.ShaderMaterial({
    uniforms: { hNear: { value: rtNear.texture }, hFar: { value: rtFar.texture },
                nearC: { value: new T.Vector2(NEAR_CX, NEAR_CZ) }, nearS: { value: NEAR_SIZE },
                farC: { value: new T.Vector2(FAR_CX, FAR_CZ) }, farS: { value: FAR_SIZE },
                uLift: { value: 0 },
                r0: { value: new T.Vector2(x0, z0) }, r1: { value: new T.Vector2(x1, z1) } },
    vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy,0.0,1.0); }',
    fragmentShader: [ 'precision highp float;', SAMPLE_H,
      'varying vec2 v; uniform vec2 r0, r1;',
      'void main(){',
      '  vec2 w = mix(r0, r1, v);',
      '  float h = clamp((H(w) + 600.0) / 4000.0, 0.0, 0.9999);',
      '  gl_FragColor = vec4(floor(h*255.0)/255.0, floor(fract(h*255.0)*255.0)/255.0, 0.0, 1.0);',
      '}' ].join('\n')
  });
  var prevMat = quadMesh.material, prev = renderer.getRenderTarget();
  quadMesh.material = m;
  renderer.setRenderTarget(rt);
  renderer.render(quadScene, quadCam);
  var buf = new Uint8Array(N * N * 4);
  renderer.readRenderTargetPixels(rt, 0, 0, N, N, buf);
  renderer.setRenderTarget(prev);
  quadMesh.material = prevMat;
  rt.dispose(); m.dispose();
  var out = new Float32Array(N * N);
  for (var i = 0; i < N * N; i++) out[i] = (buf[i*4]/255 + buf[i*4+1]/65025) * 4000 - 600;
  return out;
}

/* the route's own curve and its heights, so the camera can ride it */
var routeCurve = new T.CatmullRomCurve3(ROUTE_PTS.map(function (q) {
  return new T.Vector3(q[0], 0, q[1]);
}), false, 'catmullrom', 0.4);
var ROUTE_SAMPLES = routeCurve.getSpacedPoints(64);
var RH_N = 96, RH_X0 = -1400, RH_Z0 = -600, RH_X1 = 400, RH_Z1 = -1800;
var routeGrid = probeHeights(RH_X0, RH_Z0, RH_X1, RH_Z1, RH_N);
function gridH(x, z) {
  var fx = (x - RH_X0) / (RH_X1 - RH_X0) * (RH_N - 1);
  var fz = (z - RH_Z0) / (RH_Z1 - RH_Z0) * (RH_N - 1);
  fx = Math.max(0, Math.min(RH_N - 1.001, fx));
  fz = Math.max(0, Math.min(RH_N - 1.001, fz));
  var ix = Math.floor(fx), iz = Math.floor(fz), tx = fx - ix, tz = fz - iz;
  var a = routeGrid[iz*RH_N + ix],     b = routeGrid[iz*RH_N + ix + 1];
  var c = routeGrid[(iz+1)*RH_N + ix], d = routeGrid[(iz+1)*RH_N + ix + 1];
  return (a + (b-a)*tx) + ((c + (d-c)*tx) - (a + (b-a)*tx)) * tz;
}
var ROUTE_H = ROUTE_SAMPLES.map(function (v) { return gridH(v.x, v.z); });
function routeAt(u) {
  var f = Math.max(0, Math.min(1, u)) * (ROUTE_SAMPLES.length - 1);
  var i = Math.floor(f), t = f - i, j = Math.min(ROUTE_SAMPLES.length - 1, i + 1);
  var a = ROUTE_SAMPLES[i], b = ROUTE_SAMPLES[j];
  return new T.Vector3(a.x + (b.x-a.x)*t, ROUTE_H[i] + (ROUTE_H[j]-ROUTE_H[i])*t,
                       a.z + (b.z-a.z)*t);
}

var routeMesh = new T.Mesh(routeRibbon(ROUTE_PTS, 340), routeMat);
routeMesh.frustumCulled = false;
routeMesh.visible = false;
scene.add(routeMesh);

/* the three stages, as rings sitting on the same sampled surface */
var stageMarks = [];
[[-910, -1080], [-430, -1400], [40, -1230]].forEach(function (c, i) {
  var n = 44, pos = new Float32Array((n+1)*3), tt = new Float32Array(n+1);
  var r = 74;
  for (var k = 0; k <= n; k++) {
    var a = k/n*Math.PI*2;
    pos[k*3] = c[0] + Math.cos(a)*r; pos[k*3+1] = 0; pos[k*3+2] = c[1] + Math.sin(a)*r;
    tt[k] = 0.0;
  }
  var g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(pos,3));
  g.setAttribute('aT', new T.BufferAttribute(tt,1));
  var u = T.UniformsUtils.clone(routeUniforms);
  u.hNear = routeUniforms.hNear; u.hFar = routeUniforms.hFar;
  var m = new T.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false, depthTest: false,
    blending: T.AdditiveBlending,
    vertexShader: [
      'precision highp float;', SAMPLE_H,
      'attribute float aT;',
      'uniform float uLift, uOff;',
      'varying float vT;',
      'void main(){ vec3 p = position; p.y = H(p.xz) + uLift + uOff; vT = aT;',
      ' gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0); }'
    ].join('\n'),
    fragmentShader: [
      'precision highp float;',
      'uniform float uTime, uOp; uniform vec3 uCol, uHot;',
      'varying float vT;',
      'void main(){',
      '  float a = uOp * (0.55 + 0.45*sin(uTime*1.6));',
      '  if (a < 0.01) discard;',
      '  gl_FragColor = vec4(mix(uCol,uHot,0.4) * a * 2.4, a);',
      '}'
    ].join('\n')
  });
  var line = new T.Line(g, m);
  line.frustumCulled = false; line.visible = false;
  scene.add(line);
  stageMarks.push({ line: line, u: u, at: i / 2 });
});

/* ══════════════════════════════════════════════════════════════════════
   SKY
   ════════════════════════════════════════════════════════════════════ */
var skyMat = new T.ShaderMaterial({
  side: T.BackSide, depthWrite: false,
  uniforms: {
    zenith: { value: SKY_ZENITH.clone() },
    mid:    { value: SKY_MID.clone() },
    haze:   { value: SKY_HAZE.clone() },
    sunDir: { value: SUN_DIR.clone() },
    sunCol: { value: SUN_TINT.clone() },
    uTime:  { value: 0 },
    uWhite: { value: 0 }
  },
  vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: [
    'precision highp float;',
    NOISE,
    'varying vec3 vD;',
    'uniform vec3 zenith, mid, haze, sunDir, sunCol; uniform float uTime, uWhite;',
    'void main(){',
    '  vec3 d = normalize(vD);',
    '  float h = clamp(d.y, -0.2, 1.0);',
    '  vec3 c = mix(mix(haze, mid, smoothstep(-0.03, 0.13, h)), zenith, smoothstep(0.055, 0.52, h));',
'  float az = clamp(dot(normalize(vec3(d.x,0.0,d.z)), normalize(vec3(sunDir.x,0.0,sunDir.z))), -1.0, 1.0);',
'  c *= mix(0.80, 1.24, smoothstep(-0.85, 0.95, az));',
    '  float sd = max(dot(d, normalize(sunDir)), 0.0);',
    // broad glow around the sun
    '  c += sunCol * pow(sd, 4.0) * 0.22;',
    '  c += sunCol * pow(sd, 20.0) * 0.26;',
'  float col = exp(-pow(abs(atan(d.x, -d.z))*5.2, 2.0)) * smoothstep(-0.02, 0.42, h);',
'  c += vec3(0.72,0.78,0.86) * col * 0.085;',
    // cirrus: stretched fbm, only in the upper hemisphere
    '  vec2 sp = vec2(atan(d.z, d.x)*1.55, d.y*4.4);',
    '  float cl = fbm(sp*vec2(1.0,2.4) + vec2(uTime*0.042, 0.0), 4);',
    '  float cl2 = fbm(sp*vec2(2.2,4.6) + vec2(uTime*0.068, 3.0), 3);',
    '  float veil = smoothstep(0.02, 0.38, cl*0.66 + cl2*0.34) * smoothstep(-0.02, 0.32, h);',
    '  veil *= 0.42 + 0.58*smoothstep(0.0, 0.7, sd);',
    '  c = mix(c, mix(c, vec3(0.84,0.88,0.92), 0.80), veil*0.80);',
    // faint high wisp band
    '  float wisp = smoothstep(0.50, 0.93, fbm(sp*vec2(0.7,5.0)+vec2(2.0 + uTime*0.030,0.0), 3)*0.5+0.5);',
    '  c += vec3(0.15,0.17,0.20)*wisp*smoothstep(0.10,0.46,h);',
    '  c = mix(c, vec3(0.95,0.965,0.97), uWhite);',
    '  gl_FragColor = vec4(c, 1.0);',
    '}'
  ].join('\n')
});
var sky = new T.Mesh(new T.SphereGeometry(15000, 32, 20), skyMat);
sky.frustumCulled = false;
scene.add(sky);

/* ══════════════════════════════════════════════════════════════════════
   DISPLAY TYPE  (the word + its arc) — lives behind the massif
   ════════════════════════════════════════════════════════════════════ */
var TYPE_Z = SUMMIT_Z - 1450;
var ringTarget = null;
var ringStatic = new T.Vector3();
var typeTex, typeMesh, arcTex, arcMesh;

/* The display lockup is per-page: a page may set window.__SCENE_TYPE before
   this file loads to letter a different word. `oIndex` is the glyph the glass
   ring stands in for — it is left out of the canvas and the ring is fitted to
   its ink. Defaults are NIMBUS's own RISE ABOVE THE / CLOUD. */
var TYPE_CFG  = window.__SCENE_TYPE || {};
var TYPE_WORD = TYPE_CFG.word || 'CLOUD';
var TYPE_OI   = (TYPE_CFG.oIndex == null) ? 2 : TYPE_CFG.oIndex;
var TYPE_ARC  = TYPE_CFG.arc || 'RISE ABOVE THE';
var TYPE_RING = TYPE_WORD.charAt(TYPE_OI);
/* Two ways to hang the lockup. NIMBUS puts the ring's own glyph on the camera
   axis, which works because CLOUD's O is near the middle of the word. With
   `centreWord` the WORD is centred instead — its middle letter lands on the
   axis and the ring sits wherever its glyph actually falls, then eases onto
   the axis as the word dissolves. That also frees the fit from the widest
   half about the ring, so the word can run the full measure. */
var TYPE_CENTRE = !!TYPE_CFG.centreWord;
var TYPE_FIXED_BAND = !!TYPE_CFG.fixedTypeBand;
var TYPE_ARC_FOLLOW = !TYPE_CENTRE && !!TYPE_CFG.arcOverWord;

function drawTypeCanvas() {
  var cw = 4096, ch = 1500;
  var c = document.createElement('canvas'); c.width = cw; c.height = ch;
  var x = c.getContext('2d');
  x.clearRect(0, 0, cw, ch);
  var txt = TYPE_WORD, LS = -0.07;
  var fs = 1200;
  try { x.letterSpacing = LS + 'em'; } catch (e) {}
  x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  x.font = '600 ' + fs + 'px "Bodoni Moda", Didot, serif';
  var m = x.measureText(txt);
  fs = fs * (cw * 0.975) / m.width;
  x.font = '600 ' + fs + 'px "Bodoni Moda", Didot, serif';
  m = x.measureText(txt);
  var baseline = ch * 0.94;
  var capTop = baseline - m.actualBoundingBoxAscent;
  var g = x.createLinearGradient(0, capTop, 0, baseline);
  g.addColorStop(0.00, 'rgba(255,255,255,0.66)');
  g.addColorStop(0.40, 'rgba(255,255,255,0.97)');
  g.addColorStop(1.00, 'rgba(255,255,255,0.82)');
  x.fillStyle = g;
  // draw every letter but the O — the glass ring is the O
  var penX = cw / 2 - m.width / 2;
  x.textAlign = 'left';
  for (var gi = 0; gi < txt.length; gi++) {
    var adv = x.measureText(txt[gi]).width;
    if (gi !== TYPE_OI) x.fillText(txt[gi], penX, baseline);
    penX += adv;
  }
  x.textAlign = 'center';
  typeTex = new T.CanvasTexture(c);
  typeTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  typeTex.minFilter = T.LinearMipmapLinearFilter;
  typeTex.encoding = T.sRGBEncoding;
  typeTex.needsUpdate = true;
  // where the O sits, so the glass ring can stand in for it
  var lsPx = fs * LS;
  var wCL  = x.measureText(txt.slice(0, TYPE_OI + 1)).width - x.measureText(TYPE_RING).width;
  var oAdv = x.measureText(TYPE_RING).width + lsPx;                    // O advance, spacing removed
  var om   = x.measureText(TYPE_RING);
  var oInk = (om.actualBoundingBoxLeft || 0) + (om.actualBoundingBoxRight || 0);
  var left = cw / 2 - m.width / 2;
  var oCx  = left + wCL + oAdv / 2;
  var inkW = (m.actualBoundingBoxLeft || 0) + (m.actualBoundingBoxRight || 0);
  return { w: cw, h: ch, capTop: capTop, baseline: baseline,
           inkW: inkW || m.width, oCx: oCx, oInk: oInk || oAdv };
}

function drawArcCanvas() {
  var cw = 2560, ch = 640;
  var c = document.createElement('canvas'); c.width = cw; c.height = ch;
  var x = c.getContext('2d');
  var txt = TYPE_ARC;
  // a flatter arc than the reference: the ends dive 48 design px instead of 73,
  // which is what lets the lockup close up without RISE ABOVE THE touching the caps
  var fsz = 112, track = 0.0459, R = 3800;
  var cx = cw / 2, cy = 118 + R;
  x.font = '400 ' + fsz + 'px "Bodoni Moda", Didot, serif';
  x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  x.fillStyle = 'rgba(255,255,255,0.92)';
  var n = txt.length, total = (n - 1) * track;
  var minX = 1e9, maxX = -1e9;
  for (var i = 0; i < n; i++) {
    var ch2 = txt[i];
    var a = -Math.PI / 2 - total / 2 + i * track;
    var px = cx + Math.cos(a) * R, py = cy + Math.sin(a) * R;
    if (ch2 !== ' ') {
      x.save(); x.translate(px, py); x.rotate(a + Math.PI / 2);
      x.fillText(ch2, 0, 0); x.restore();
      minX = Math.min(minX, px); maxX = Math.max(maxX, px);
    }
  }
  arcTex = new T.CanvasTexture(c);
  arcTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  arcTex.encoding = T.sRGBEncoding;
  arcTex.needsUpdate = true;
  return { w: cw, h: ch, chord: maxX - minX };
}

function typeMaterial(tex, op) {
  return new T.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: {
      map: { value: tex || null }, uOp: { value: op },
      hazeCol: { value: SKY_HAZE.clone() }, uFog: { value: 0.20 },
      uWhite: { value: 0.0 }
    },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: [
      'precision highp float;',
      'varying vec2 vUv; uniform sampler2D map; uniform float uOp, uFog, uWhite; uniform vec3 hazeCol;',
      'void main(){',
      '  vec4 t = texture2D(map, vUv);',
      '  float a = t.a * uOp;',
      '  if (a < 0.002) discard;',
      '  vec3 c = mix(t.rgb, hazeCol*1.28, uFog);',
      '  c = mix(c, vec3(0.95,0.965,0.97), uWhite);',
      '  gl_FragColor = vec4(c, a);',
      '}'
    ].join('\n')
  });
}

/* The glass ring stands in for the O of CLOUD: it sits on the camera ray through
   the O's centre and is 1.33x the glyph's ink width, matching the reference. */
function layoutRing() {
  if (!ringGroup) return;
  var camZ = SUMMIT_Z + fitDist, camY = fitY;
  var z = SUMMIT_Z + fitDist * 0.45;
  if (ringTarget) {
    var t = (z - camZ) / (TYPE_Z - camZ);
    var yaw = Math.cos(T.MathUtils.degToRad(17));
    ringGroup.position.set(ringTarget.x * t, camY + (ringTarget.y - camY) * t, z);
    ringStatic.copy(ringGroup.position);
    ring.scale.setScalar(ringTarget.d * t * 0.5 * 1.26 / yaw);
  } else {
    var dist = camZ - z;
    var frameH = 2 * dist * Math.tan(T.MathUtils.degToRad(fitFov) / 2);
    ringGroup.position.set(-8, HTOP * 0.520, z);
    ringStatic.copy(ringGroup.position);
    ring.scale.setScalar(frameH * (452 / 900) * 0.5);
  }
  var o = ringGroup.children[1];
  if (o) { o.scale.setScalar(ring.scale.x / ringGroup.userData.baseR); }
}

/* While CLOUD is legible the ring is a letter: keep it mostly locked onto the O
   as the pointer orbits — fully pinned would kill the depth cue, fully free
   breaks the word. As the word dissolves it becomes the frame instead, and eases
   onto the camera axis to sit dead centre for the rest of the scroll. */
var _ringDir = new T.Vector3();
function trackRing(p) {
  if (!ringGroup || !ringTarget) return;
  var cp = camera.position, zR = ringStatic.z;
  var tt = (zR - cp.z) / (TYPE_Z - cp.z);
  var lockX = cp.x + (ringTarget.x - cp.x) * tt;
  var lockY = cp.y + (ringTarget.y - cp.y) * tt;
  var k = 0.80;
  var x = ringStatic.x + (lockX - ringStatic.x) * k;
  var y = ringStatic.y + (lockY - ringStatic.y) * k;
  // Once the word begins to dissolve the ring stops being a letter and becomes
  // the frame. Easing it onto the camera axis puts it at the exact centre of
  // the viewport whatever the camera and the pointer orbit are doing.
  var c = smoothstep(0.30, 0.72, p || 0);   // in step with the type's own fade
  if (c > 0) {
    camera.getWorldDirection(_ringDir);
    var t2 = (zR - cp.z) / _ringDir.z;
    x += (cp.x + _ringDir.x * t2 - x) * c;
    y += (cp.y + _ringDir.y * t2 - y) * c;
  }
  ringGroup.position.x = x;
  ringGroup.position.y = y;
}

/* world y of the settled view axis at a given z */
function axisYAt(z) {
  var cam = new T.Vector3(0, fitY, SUMMIT_Z + fitDist);
  var look = new T.Vector3(0, fitY + 130, SUMMIT_Z);
  var dir = look.clone().sub(cam).normalize();
  var t = (z - cam.z) / dir.z;
  return cam.y + dir.y * t;
}

function buildType() {
  typeMesh = new T.Mesh(new T.PlaneGeometry(1, 1), typeMaterial(null, 0.30));
  typeMesh.renderOrder = -1; scene.add(typeMesh);
  arcMesh = new T.Mesh(new T.PlaneGeometry(1, 1), typeMaterial(null, 0.62));
  arcMesh.renderOrder = -1; scene.add(arcMesh);
  layoutType();
}

/* (re)draw both canvases and re-fit the planes — must run again once the
   webfont lands, or the planes keep the fallback font's metrics. */
function layoutType() {
  var td = drawTypeCanvas();
  var ad = drawArcCanvas();
  var dist = (SUMMIT_Z + fitDist) - TYPE_Z;
  var frameH = 2 * dist * Math.tan(T.MathUtils.degToRad(fitFov) / 2);
  var frameW = frameH * (W / H);
  // on a narrow frame the display type is sized by width, not height
  var upx = Math.min(frameH / 900, frameW / 1560);
  var upy = frameH / 900;
  var axisY = axisYAt(TYPE_Z);

  // CLOUD — cap band from design y 385 to 700
  var CAP_TOP = 385, CAP_BOT = 702;
  // fit by cap height, but never let a wide word (CLOUD) run past the margins
  var capScale = ((CAP_BOT - CAP_TOP) * upx) / (td.baseline - td.capTop);
  // The O is the optical centre of the lockup, so it — not the middle of the
  // word — is what sits on the camera axis. That leaves CLOUD longer on one
  // side, so fit it by its widest half about the O instead of by its full width.
  var oOffC  = td.oCx - td.w / 2;
  var halfMax = TYPE_CENTRE ? td.inkW / 2 : td.inkW / 2 + Math.abs(oOffC);
  var wScale = (720 * upx) / halfMax;
  var scale = Math.min(capScale, wScale);
  var wWorld = td.w * scale, hWorld = td.h * scale;
  // On a wide frame the lockup sits on the view axis, which puts the O at the
  // exact centre of the viewport from the very first frame. A portrait frame
  // cannot: centred, CLOUD lands on the massif and goes dark-on-dark, so it
  // stays up in the sky and the ring travels down to the centre as it fades.
  // Workshop Codex keeps the same title band across desktop aspect ratios;
  // Nimbus can retain its raised narrow-frame composition by default.
  var narrow = (W / H) < 1.25 && !TYPE_FIXED_BAND;
  var capMidY = axisY + (narrow ? (450 - 268) * upy : 0);
  var capMidCanvas = (td.capTop + td.baseline) * 0.5;
  var centerY = capMidY + (capMidCanvas - td.h / 2) * scale;
  typeMesh.geometry.dispose();
  typeMesh.geometry = new T.PlaneGeometry(wWorld, hWorld);
  typeMesh.material.uniforms.map.value = typeTex;
  typeMesh.position.set(TYPE_CENTRE ? 0 : -oOffC * scale, centerY, TYPE_Z);
  ringTarget = { x: TYPE_CENTRE ? oOffC * scale : 0, y: capMidY, d: td.oInk * scale };
  layoutRing();

  // CALL FOR THE — chord spans design x 470→1150, letters around design y 100
  var aScale = (640 * upx) / ad.chord;
  var aw = ad.w * aScale, ah = ad.h * aScale;
  var arcTopY = axisY + (450 - (narrow ? 155 : 185)) * upy;   // top edge of the arc canvas
  arcMesh.geometry.dispose();
  arcMesh.geometry = new T.PlaneGeometry(aw, ah);
  arcMesh.material.uniforms.map.value = arcTex;
  arcMesh.position.set(TYPE_ARC_FOLLOW ? -oOffC * scale : 0, arcTopY - ah / 2, TYPE_Z + 30);
}

/* ══════════════════════════════════════════════════════════════════════
   GLASS RING
   ════════════════════════════════════════════════════════════════════ */
var ring, ringGroup;
function buildRing() {
  var R = 1.0, ri = 0.822, th = 0.072, cr = 0.034, seg = 6;
  var pts = [];
  function arc(cx, cy, r, a0, a1) {
    for (var i = 0; i <= seg; i++) {
      var a = a0 + (a1 - a0) * i / seg;
      pts.push(new T.Vector2(cx + Math.cos(a) * r, cy + Math.sin(a) * r));
    }
  }
  // profile: inner wall up, top face out, outer wall down, bottom face in
  pts.push(new T.Vector2(ri, -th + cr));
  arc(ri + cr, th - cr, cr, Math.PI, Math.PI / 2);
  arc(R - cr, th - cr, cr, Math.PI / 2, 0);
  arc(R - cr, -th + cr, cr, 0, -Math.PI / 2);
  arc(ri + cr, -th + cr, cr, -Math.PI / 2, -Math.PI);
  var geo = new T.LatheGeometry(pts, 96);
  geo.computeVertexNormals();

  var env = makeEnv();
  var mat = new T.MeshPhysicalMaterial({
    color: 0xffffff, metalness: 0.0, roughness: 0.035,
    transmission: 1.0, thickness: 0.24, ior: 1.36,
    clearcoat: 1.0, clearcoatRoughness: 0.04,
    envMap: env, envMapIntensity: 1.45,
    transparent: true, opacity: 1.0, side: T.DoubleSide,
    attenuationColor: new T.Color(0xe6f2fa), attenuationDistance: 40.0
  });
  ring = new T.Mesh(geo, mat);
  var Rw = 430;
  ring.scale.setScalar(Rw);
  ring.rotation.set(Math.PI / 2, 0, 0);        // lathe axis Y → face the camera
  ringGroup = new T.Group();
  ringGroup.add(ring);
  ringGroup.position.set(-8, HTOP * 0.520, SUMMIT_Z + 2000);
  ringGroup.userData.baseR = Rw;
  ringGroup.rotation.set(T.MathUtils.degToRad(-4.5), T.MathUtils.degToRad(-17), T.MathUtils.degToRad(1.5));
  scene.add(ringGroup);

  // hairline outline circle a touch outside, like the reference
  var oGeo = new T.RingGeometry(Rw * 1.038, Rw * 1.0425, 112);
  var oMat = new T.MeshBasicMaterial({ color: 0xd8e6f2, transparent: true, opacity: 0.32, side: T.DoubleSide, depthWrite: false });
  var outline = new T.Mesh(oGeo, oMat);
  outline.position.z = 0;          // concentric with the glass; any z offset shears it sideways under the group's yaw
  ringGroup.add(outline);
  ringGroup.userData.outline = oMat;
}

/* small painted studio environment for the glass */
function makeEnv() {
  var c = document.createElement('canvas'); c.width = 1024; c.height = 512;
  var x = c.getContext('2d');
  var g = x.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0.00, '#1a2536');
  g.addColorStop(0.42, '#5f7690');
  g.addColorStop(0.52, '#b9c9d6');
  g.addColorStop(0.72, '#e8eef3');
  g.addColorStop(1.00, '#f7fbfd');
  x.fillStyle = g; x.fillRect(0, 0, 1024, 512);
  // sun bloom on the right
  var rg = x.createRadialGradient(720, 190, 8, 720, 190, 260);
  rg.addColorStop(0, 'rgba(255,255,252,1)'); rg.addColorStop(1, 'rgba(255,255,250,0)');
  x.fillStyle = rg; x.fillRect(440, 0, 580, 460);
  // a couple of soft panels for edge highlights
  x.globalAlpha = 0.55;
  x.fillStyle = '#ffffff';
  x.fillRect(60, 120, 150, 210);
  x.fillRect(320, 60, 90, 300);
  x.globalAlpha = 1;
  var t = new T.CanvasTexture(c);
  t.mapping = T.EquirectangularReflectionMapping;
  t.encoding = T.sRGBEncoding;
  var pmrem = new T.PMREMGenerator(renderer);
  var env = pmrem.fromEquirectangular(t).texture;
  pmrem.dispose(); t.dispose();
  return env;
}

/* ══════════════════════════════════════════════════════════════════════
   ICE CRYSTALS — the five hero buttons, as real 3-D objects parented to
   the camera so they stay pinned to the DOM row that handles hit-testing.

   Habit, not a blob: every solid is the intersection of a set of half
   spaces — six prism faces, alternating major/minor rhombohedral
   terminations top and bottom, and a narrow bevel on every edge. The
   bevels matter more than the facets: a mathematically sharp edge catches
   no light at all, and a 3% flat is what draws the bright wire along the
   silhouette.
   ════════════════════════════════════════════════════════════════════ */
var crystalGroup = null, crystals = [], shadows = [], slots = [], hoverIdx = -1, hoverAmt = [];
var CRYSTAL_D = 60;
var SLOT_SEL = ['.thumb.t0', '.thumb.t1', '.explore', '.thumb.t2', '.thumb.t3'];
/* transmitted colour at unit depth — quartz varieties, kept pale so the
   scene's own light does the colouring */
var CRYSTAL_TINT = [0x7fc8e4, 0xecd39a, 0x8fa8de, 0xaee0d4, 0xcdb6e2];

/* ── convex solid from half-spaces ─────────────────────────────────────
   Clip a large cube by each plane, keeping the cut ring as the new face.
   Returns faces as ordered polygons so the mesh can be flat-shaded and
   every facet can carry its own seed. */
function halfSpaceSolid(planes) {
  var EPS = 1e-6, B = 4;
  var faces = [];
  var cube = [
    { n: new T.Vector3( 1, 0, 0), d: B }, { n: new T.Vector3(-1, 0, 0), d: B },
    { n: new T.Vector3( 0, 1, 0), d: B }, { n: new T.Vector3( 0,-1, 0), d: B },
    { n: new T.Vector3( 0, 0, 1), d: B }, { n: new T.Vector3( 0, 0,-1), d: B }
  ];
  cube.forEach(function (p) {
    var u = new T.Vector3(), v = new T.Vector3();
    basis(p.n, u, v);
    var c = p.n.clone().multiplyScalar(p.d);
    faces.push({ n: p.n.clone(), pts: [
      c.clone().addScaledVector(u, -B * 2).addScaledVector(v, -B * 2),
      c.clone().addScaledVector(u,  B * 2).addScaledVector(v, -B * 2),
      c.clone().addScaledVector(u,  B * 2).addScaledVector(v,  B * 2),
      c.clone().addScaledVector(u, -B * 2).addScaledVector(v,  B * 2)
    ] });
  });

  function basis(n, u, v) {
    var a = Math.abs(n.y) < 0.9 ? new T.Vector3(0, 1, 0) : new T.Vector3(1, 0, 0);
    u.crossVectors(a, n).normalize();
    v.crossVectors(n, u).normalize();
  }

  for (var pi = 0; pi < planes.length; pi++) {
    var P = planes[pi], cut = [], kept = [];
    for (var fi = 0; fi < faces.length; fi++) {
      var poly = faces[fi].pts, out = [], m = poly.length;
      for (var i = 0; i < m; i++) {
        var A = poly[i], Bv = poly[(i + 1) % m];
        var da = P.n.dot(A) - P.d, db = P.n.dot(Bv) - P.d;
        if (da <= EPS) out.push(A);
        if (Math.abs(da) <= EPS) cut.push(A);
        else if ((da < 0) !== (db < 0) && Math.abs(db) > EPS) {
          var t = da / (da - db);
          var X = A.clone().lerp(Bv, t);
          out.push(X); cut.push(X);
        }
      }
      if (out.length >= 3) kept.push({ n: faces[fi].n, pts: out });
    }
    faces = kept;
    // dedupe the cut ring and close it into the new face
    var ring = [];
    for (var ci = 0; ci < cut.length; ci++) {
      var dup = false;
      for (var cj = 0; cj < ring.length; cj++) if (ring[cj].distanceToSquared(cut[ci]) < 1e-9) { dup = true; break; }
      if (!dup) ring.push(cut[ci]);
    }
    if (ring.length >= 3) faces.push({ n: P.n.clone(), pts: orderRing(ring, P.n) });
  }

  function orderRing(pts, n) {
    var c = new T.Vector3();
    pts.forEach(function (p) { c.add(p); });
    c.multiplyScalar(1 / pts.length);
    var u = new T.Vector3(), v = new T.Vector3();
    basis(n, u, v);
    return pts.slice().sort(function (a, b) {
      var ax = u.dot(a) - u.dot(c), ay = v.dot(a) - v.dot(c);
      var bx = u.dot(b) - u.dot(c), by = v.dot(b) - v.dot(c);
      return Math.atan2(ay, ax) - Math.atan2(by, bx);
    });
  }
  return faces;
}

/* ── one crystal's half-space set ──────────────────────────────────── */
function crystalPlanes(seed) {
  function h(k) { var x = Math.sin(k * 127.1 + seed * 311.7) * 43758.5453; return x - Math.floor(x); }
  var P = [], MAIN = [];
  function pl(nx, ny, nz, d, main) {
    var n = new T.Vector3(nx, ny, nz); var L = n.length();
    var e = { n: n.divideScalar(L), d: d };
    P.push(e); if (main) MAIN.push(e);
  }
  var phi  = h(3) * Math.PI * 2;
  var slim = 0.60 + h(7) * 0.85;                 // stubby ↔ elongated
  var r    = 0.40 / Math.sqrt(slim);
  var top  = 0.52 * slim, bot = -0.60 * slim;
  var aU   = 0.80 + h(21) * 0.22;                // termination half-angle, top
  var aL   = 0.74 + h(23) * 0.26;                // …and bottom
  var rr = [], ang = [];
  var i, a, ri;

  for (i = 0; i < 6; i++) {
    a = phi + i * Math.PI / 3;
    ri = r * (0.90 + h(10 + i) * 0.20);
    rr.push(ri); ang.push(a);
    pl(Math.cos(a), 0, Math.sin(a), ri, 1);
  }
  // rhombohedral terminations: r and z faces alternate, so the point is
  // lopsided the way a real quartz point is
  var upD = [], loD = [];
  for (i = 0; i < 6; i++) {
    a = ang[i]; ri = rr[i];
    var su = Math.sin(aU), cu = Math.cos(aU);
    var d = su * ri + cu * top;
    d *= (i % 2 === 0 ? 1.0 : 1.045 + h(30 + i) * 0.03);
    upD.push(d);
    pl(su * Math.cos(a), cu, su * Math.sin(a), d, 1);
    var sl = Math.sin(aL), cl = Math.cos(aL);
    var dl = sl * ri - cl * bot;
    dl *= (i % 2 === 1 ? 1.0 : 1.05 + h(40 + i) * 0.04);
    loD.push(dl);
    pl(sl * Math.cos(a), -cl, sl * Math.sin(a), dl, 1);
  }
  // an occasional cleaved base — a crystal snapped off its matrix
  if (h(51) > 0.55) pl(0, -1, 0, (0.52 + h(52) * 0.16) * -bot, 1);
  // and a hair off the tip; a perfect point never survives in nature
  var apexY = Math.max.apply(null, upD.map(function (d, k) { return d / Math.cos(aU); }));
  pl(0, 1, 0, apexY * (0.955 + h(55) * 0.035), 1);

  // ── bevels. Small flats along every edge; these are what the sun catches.
  var bev = 0.030 + h(60) * 0.022;
  for (i = 0; i < 6; i++) {
    var a0 = ang[i], a1 = ang[(i + 1) % 6];
    var am = a0 + Math.PI / 6;
    var rm = (rr[i] + rr[(i + 1) % 6]) * 0.5 / Math.cos(Math.PI / 6);
    pl(Math.cos(am), 0, Math.sin(am), rm * (1 - bev));
    // prism → termination, top and bottom
    var pn = new T.Vector3(Math.cos(a0), 0, Math.sin(a0));
    var un = new T.Vector3(Math.sin(aU) * Math.cos(a0), Math.cos(aU), Math.sin(aU) * Math.sin(a0));
    var bn = un.clone().add(pn).normalize();
    var ep = new T.Vector3(Math.cos(a0) * rr[i], top, Math.sin(a0) * rr[i]);
    pl(bn.x, bn.y, bn.z, bn.dot(ep) * (1 - bev * 0.85));
    var ln = new T.Vector3(Math.sin(aL) * Math.cos(a0), -Math.cos(aL), Math.sin(aL) * Math.sin(a0));
    var bl = ln.clone().add(pn).normalize();
    var lp = new T.Vector3(Math.cos(a0) * rr[i], bot, Math.sin(a0) * rr[i]);
    pl(bl.x, bl.y, bl.z, bl.dot(lp) * (1 - bev * 0.85));
  }
  return { all: P, main: MAIN };
}

/* Flat-shaded mesh + the two attributes the material needs: a per-facet
   seed, and the exact distance from each vertex to the far wall along the
   inward normal, which is what drives absorption and the veils. */
function crystalGeo(planes, seed) {
  var faces = halfSpaceSolid(planes);
  var pos = [], nor = [], thk = [], fsd = [];
  function thickness(p, n) {
    var t = 1e9;
    for (var j = 0; j < planes.length; j++) {
      var den = -planes[j].n.dot(n);
      if (den <= 1e-6) continue;
      var tt = (planes[j].d - planes[j].n.dot(p)) / den;
      if (tt > 1e-5 && tt < t) t = tt;
    }
    return t < 1e8 ? t : 0.2;
  }
  for (var f = 0; f < faces.length; f++) {
    var F = faces[f], pts = F.pts, n = F.n;
    var fs = Math.abs(Math.sin(f * 78.233 + seed * 12.9898) * 43758.5453 % 1);
    for (var k = 1; k < pts.length - 1; k++) {
      var tri = [pts[0], pts[k], pts[k + 1]];
      for (var v = 0; v < 3; v++) {
        pos.push(tri[v].x, tri[v].y, tri[v].z);
        nor.push(n.x, n.y, n.z);
        thk.push(thickness(tri[v], n));
        fsd.push(fs);
      }
    }
  }
  var g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal',   new T.Float32BufferAttribute(nor, 3));
  g.setAttribute('aThick',   new T.Float32BufferAttribute(thk, 1));
  g.setAttribute('aFace',    new T.Float32BufferAttribute(fsd, 1));
  g.computeBoundingSphere();
  var R = g.boundingSphere.radius || 1;
  g.scale(1 / R, 1 / R, 1 / R);
  var ta = g.attributes.aThick.array;
  for (var q = 0; q < ta.length; q++) ta[q] /= R;
  g.computeBoundingSphere();
  g.userData.R = R;
  return g;
}

/* ── the scene's own reflections ───────────────────────────────────────
   A hand-painted studio probe reads as a studio; these are alpine crystals
   sitting on a cloud deck, so bake the real sky, massif and deck into a
   cube once and let them reflect that. */
var sceneEnv = null;
function bakeSceneEnv() {
  var rt = new T.WebGLCubeRenderTarget(MOBILE ? 128 : 256, {
    format: T.RGBAFormat, type: T.UnsignedByteType, generateMipmaps: true,
    minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter
  });
  var cc = new T.CubeCamera(20, 40000, rt);
  var at = new T.Vector3(0, fitY - 40, SUMMIT_Z + fitDist - 120);
  cc.position.copy(at);
  scene.add(cc);
  var hid = [];
  [typeMesh, arcMesh, ringGroup, snow].forEach(function (o) {
    if (o && o.visible) { hid.push(o); o.visible = false; }
  });
  var savT = terrainUniforms.camPos.value.clone();
  var savC = cloudMat.uniforms.camPos.value.clone();
  var savB = cloudMat.uniforms.uBase.value;
  terrainUniforms.camPos.value.copy(at);
  cloudMat.uniforms.camPos.value.copy(at);
  cloudMat.uniforms.uBase.value = -40;
  cc.update(renderer, scene);
  terrainUniforms.camPos.value.copy(savT);
  cloudMat.uniforms.camPos.value.copy(savC);
  cloudMat.uniforms.uBase.value = savB;
  hid.forEach(function (o) { o.visible = true; });
  scene.remove(cc);
  sceneEnv = rt.texture;
  return sceneEnv;
}

var CRYSTAL_NOISE = [
  'float h31(vec3 p){ return fract(sin(dot(p, vec3(127.1,311.7,74.7)))*43758.5453); }',
  'float vn3(vec3 p){',
  '  vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);',
  '  return mix(mix(mix(h31(i), h31(i+vec3(1,0,0)), f.x),',
  '                 mix(h31(i+vec3(0,1,0)), h31(i+vec3(1,1,0)), f.x), f.y),',
  '             mix(mix(h31(i+vec3(0,0,1)), h31(i+vec3(1,0,1)), f.x),',
  '                 mix(h31(i+vec3(0,1,1)), h31(i+vec3(1,1,1)), f.x), f.y), f.z);',
  '}',
  'float fb3(vec3 p){ float a=0.5, s=0.0; for(int i=0;i<4;i++){ s+=a*vn3(p); p=p*2.07+1.3; a*=0.5; } return s; }'
].join('\n');

var NPL = 20;
function crystalMaterial(tintHex, seed, mainPlanes, R) {
  var pl = [];
  for (var i = 0; i < NPL; i++) {
    var e = mainPlanes[i];
    pl.push(e ? new T.Vector4(e.n.x, e.n.y, e.n.z, e.d / R) : new T.Vector4(0, 0, 0, 0));
  }
  return new T.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: false,
    side: T.FrontSide, blending: T.NormalBlending,
    uniforms: {
      envMap:   { value: sceneEnv },
      uCamL:    { value: new T.Vector3() },     // camera in this crystal's local space
      uNM:      { value: new T.Matrix3() },     // local dir → world dir
      uTint:    { value: new T.Color(tintHex) },
      sunDir:   { value: SUN_DIR.clone() },
      uOp:      { value: 1 },
      uTime:    { value: 0 },
      uSeed:    { value: seed },
      uHover:   { value: 0 },
      uPl:      { value: pl },
      uDbg:     { value: 0 }
    },
    vertexShader: [
      'precision highp float;',
      'attribute float aThick; attribute float aFace;',
      'varying vec3 vL, vLN, vP; varying float vThick, vFace, vScl;',
      'void main(){',
      '  vL = position; vLN = normalize(normal); vThick = aThick; vFace = aFace;',
      '  vec4 wp = modelMatrix * vec4(position, 1.0);',
      '  vP = wp.xyz;',
      '  vScl = length(modelMatrix[0].xyz);',
      '  gl_Position = projectionMatrix * viewMatrix * wp;',
      '}'
    ].join('\n'),
    fragmentShader: [
      'precision highp float;',
      CRYSTAL_NOISE,
      'varying vec3 vL, vLN, vP; varying float vThick, vFace, vScl;',
      'uniform samplerCube envMap; uniform vec3 uCamL, uTint, sunDir;',
      'uniform mat3 uNM; uniform float uOp, uTime, uSeed, uHover, uDbg;',
      'uniform vec4 uPl[20];',
      // Exact exit through the habit itself. A spherical stand-in for the far
      // wall blurs every internal reflection into mush; tracing the real
      // planes is what puts the back facets' edges inside the stone.
      'float exitT(vec3 o, vec3 d, out vec3 nOut){',
      '  float best = 4.0; nOut = normalize(o + d + vec3(1e-5));',
      '  for (int i = 0; i < 20; i++) {',
      '    vec3 pn = uPl[i].xyz;',
      '    float den = dot(pn, d);',
      '    if (den <= 1e-4) continue;',
      '    float t = (uPl[i].w - dot(pn, o)) / den;',
      '    if (t > 2e-4 && t < best) { best = t; nOut = pn; }',
      '  }',
      '  return best;',
      '}',
      'vec3 toW(vec3 d){ return normalize(uNM * d); }',
      'vec3 envAt(vec3 dW, float lod){',
      '  vec3 c = textureCube(envMap, dW, lod).rgb;',
      // the cube is only 256px, so put the sharp sun back analytically
      '  float sd = max(dot(dW, sunDir), 0.0);',
      '  c += vec3(1.0,0.965,0.90) * (pow(sd, 2400.0)*5.0 + pow(sd, 90.0)*0.22);',
      '  return c;',
      '}',
      'void main(){',
      '  vec3 Vl = normalize(uCamL - vL);',
      '  vec3 N  = normalize(vLN);',
      // prism faces carry the horizontal striations quartz always has; the
      // terminations are glassy-smooth, which is the tell that says quartz
      '  float prismK = smoothstep(0.62, 0.16, abs(N.y));',
      '  vec3 tang = normalize(vec3(0.0,1.0,0.0) - N*N.y + vec3(1e-5));',
      '  float sPh = vL.y*44.0 + vFace*17.0 + vn3(vec3(vL.y*9.0, vFace*5.0, 0.0))*2.4;',
      '  float stri = sin(sPh)*0.5 + 0.5;',
      '  stri = stri*stri*(0.55 + 0.45*sin(sPh*0.31 + vFace*9.0));',
      '  N = normalize(N + tang * (stri - 0.36) * 0.042 * prismK);',
      // every facet is a fraction off true — no two catch the light the same
      '  N = normalize(N + (vec3(vn3(vec3(vFace*31.0)), vn3(vec3(vFace*17.0+5.0)), vn3(vec3(vFace*43.0+11.0))) - 0.5) * 0.020);',
      '  float ndv = clamp(dot(N, Vl), 0.0, 1.0);',
      '  float fres = 0.048 + 0.952*pow(1.0 - ndv, 5.0);',
      '  float th = max(vThick, 0.04);',
      // ── reflection off the front facet
      '  vec3 refl = envAt(toW(reflect(-Vl, N)), 0.0);',
      // ── refraction: one traced pass per wavelength, which is the dispersion
      '  vec3 t1 = refract(-Vl, N, 1.0/1.545);',
      '  if (dot(t1,t1) < 1e-8) t1 = reflect(-Vl, N);',
      '  vec3 refr; float pathT = th;',
      '  for (int c = 0; c < 3; c++) {',
      '    float ior = 1.512 + float(c)*0.030;',
      '    vec3 o = vL, d = refract(-Vl, N, 1.0/ior);',
      '    if (dot(d,d) < 1e-8) d = reflect(-Vl, N);',
      '    vec3 outDir = d; float walked = 0.0;',
      // up to three internal legs: TIR is the rule inside quartz, not the exception
      '    for (int b = 0; b < 3; b++) {',
      '      vec3 nx; float t = exitT(o, d, nx);',
      '      walked += t;',
      '      o = o + d * t;',
      '      vec3 rf = refract(d, nx, ior);',
      '      if (dot(rf,rf) > 1e-8) { outDir = rf; break; }',
      '      d = reflect(d, nx); outDir = d;',
      '    }',
      '    if (c == 1) pathT = walked;',
      '    vec3 sm = envAt(toW(outDir), 0.55);',
      '    if (c == 0) refr.r = sm.r; else if (c == 1) refr.g = sm.g; else refr.b = sm.b;',
      '  }',
      // ── Beer-Lambert through the body, in the variety's own colour
      '  refr *= pow(clamp(uTint, 0.02, 1.0), vec3(pathT*0.44));',
      // every internal bounce leaks a little light back in; without it the
      // TIR legs land on the zenith and the stones read as onyx
      '  vec3 milk = textureCube(envMap, toW(vec3(0.0,-1.0,0.0)), 4.0).rgb;',
      '  refr = mix(refr, milk * uTint * 1.25, clamp(pathT*0.17, 0.0, 0.42));',
      // ── inclusions: veils, phantoms and a fracture sheet or two, walked
      //    along the refracted ray so they sit *inside* the stone
      '  float veil = 0.0, w = 1.0;',
      '  vec3 rp = vL;',
      '  for (int i = 0; i < 5; i++) {',
      '    rp += t1 * (pathT * 0.22);',
      '    float d = fb3(rp*4.4 + uSeed*7.0);',
      '    veil += smoothstep(0.50, 0.70, d) * w;',
      '    float fp = dot(rp, normalize(vec3(0.42,1.0,0.28)))*5.0 + uSeed*3.0 + fb3(rp*1.8)*3.4;',
      '    veil += smoothstep(0.94, 1.0, 1.0 - abs(sin(fp))) * w * 1.25;',
      '    w *= 0.84;',
      '  }',
      '  veil = clamp(veil * 0.62, 0.0, 1.0);',
      '  vec3 sunW = normalize(sunDir);',
      '  float inLight = 0.55 + 0.45*max(dot(toW(N), sunW), 0.0);',
      '  vec3 veilC = mix(vec3(0.90,0.94,0.99), vec3(1.0,0.99,0.96), inLight) * inLight;',
      // ── specular: the hard glint off a bevel, plus a softer sheen
      '  vec3 Nw = toW(N), Vw = normalize(cameraPosition - vP);',
      '  vec3 H = normalize(sunW + Vw);',
      '  float nh = max(dot(Nw, H), 0.0);',
      '  float glint = pow(nh, 1400.0)*3.4 + pow(nh, 120.0)*0.42 + pow(nh, 18.0)*0.06;',
      '  float rim = pow(1.0 - ndv, 3.4);',
      '  vec3 col = mix(refr, refl, fres);',
      '  col += veilC * veil * 0.50;',
      '  col += vec3(1.0,0.98,0.94) * glint;',
      '  col += vec3(0.86,0.93,1.03) * rim * 0.46;',
      '  col *= 1.07 * (1.0 + uHover*0.16);',
      '  float a = clamp(0.34 + (1.0-ndv)*0.24 + fres*0.60 + veil*0.50 + glint*0.9 + rim*0.30, 0.0, 1.0);',
      '  if (uDbg > 0.5) {',
      '    if (uDbg < 1.5) col = N*0.5+0.5;',
      '    else if (uDbg < 2.5) col = refr;',
      '    else if (uDbg < 3.5) col = refl;',
      '    else if (uDbg < 4.5) col = vec3(veil);',
      '    else if (uDbg < 5.5) col = vec3(th);',
      '    else if (uDbg < 6.5) col = vec3(a);',
      '    else col = vec3(fres);',
      '    gl_FragColor = vec4(col, 1.0); return;',
      '  }',
      '  gl_FragColor = vec4(col, a * uOp);',
      '}'
    ].join('\n')
  });
}

/* The cast shadow: a soft penumbra thrown away from the sun, a tight
   contact darkening under the base, and the caustic the stone focuses
   into the cloud just past its own shadow. Premultiplied, so one quad can
   both darken and brighten. */
function shadowMaterial(tintHex) {
  var t = new T.Color(tintHex);
  return new T.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: false,
    blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor,
    uniforms: {
      uSun:    { value: new T.Vector2(1, -0.4) },       // screen-space sun direction
      uShadow: { value: new T.Color(0x47566a) },
      uCaust:  { value: new T.Color().setRGB(0.5 + t.r * 0.5, 0.5 + t.g * 0.5, 0.5 + t.b * 0.5) },
      uOp:     { value: 1 }
    },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: [
      'precision highp float;',
      'varying vec2 vUv; uniform vec2 uSun; uniform vec3 uShadow, uCaust; uniform float uOp;',
      'float blob(vec2 p, float r){ return exp(-dot(p,p)/(r*r)*2.3); }',
      'void main(){',
      '  vec2 p = (vUv - 0.5) * 2.0;',
      // the deck recedes, so a round shadow reads as a flattened ellipse
      '  vec2 q = vec2(p.x, p.y * 2.2);',
      // …thrown along the deck away from the sun
      '  vec2 d = normalize(vec2(-uSun.x, -uSun.y * 0.40) + vec2(1e-4));',
      '  float sh = blob(q - d*0.34, 0.58);',
      '  float ct = blob(q, 0.17);',
      '  float ca = blob(q - d*0.60, 0.15);',
      '  float aS = sh*0.40 + ct*0.60;',
      '  float aC = ca*0.42;',
      '  float a  = clamp(aS + aC, 0.0, 0.90);',
      '  if (a < 0.002) discard;',
      '  vec3 col = (uShadow*aS + uCaust*aC) / max(a, 1e-4);',
      '  gl_FragColor = vec4(col * a, a) * uOp;',
      '}'
    ].join('\n')
  });
}

function buildCrystals() {
  crystalGroup = new T.Group();
  crystalGroup.renderOrder = 20;
  camera.add(crystalGroup);
  scene.add(camera);                 // children of the camera only render if it is in the graph
  var quad = new T.PlaneGeometry(1, 1);
  for (var i = 0; i < 5; i++) {
    var sd = new T.Mesh(quad, shadowMaterial(CRYSTAL_TINT[i]));
    sd.renderOrder = 19;
    crystalGroup.add(sd);
    shadows.push(sd);
  }
  for (i = 0; i < 5; i++) {
    var sd2 = i * 3.7 + 1.3;
    var pls = crystalPlanes(sd2);
    var geo = crystalGeo(pls.all, sd2);
    var m = new T.Mesh(geo, crystalMaterial(CRYSTAL_TINT[i], sd2, pls.main, geo.userData.R));
    m.rotation.set(-0.18 + (i % 3) * 0.08, i * 1.27, (i - 2) * 0.13);
    m.renderOrder = 20;
    crystalGroup.add(m);
    crystals.push(m);
    hoverAmt.push(0);
  }
  var row = document.getElementById('exploreRow');
  if (row) {
    SLOT_SEL.forEach(function (sel, i) {
      var el = row.querySelector(sel);
      if (!el) return;
      el.addEventListener('pointerenter', function () { hoverIdx = i; });
      el.addEventListener('pointerleave', function () { if (hoverIdx === i) hoverIdx = -1; });
      el.addEventListener('focus', function () { hoverIdx = i; });
      el.addEventListener('blur', function () { if (hoverIdx === i) hoverIdx = -1; });
    });
  }
  measureSlots();
}

/* Read the row's geometry once per layout, with its entrance transform
   neutralised, so the per-frame placement never forces a reflow. */
function measureSlots() {
  var row = document.getElementById('exploreRow');
  if (!row) return;
  var prev = row.style.transform;
  row.style.transform = 'translateX(-50%)';
  slots = SLOT_SEL.map(function (sel) {
    var el = row.querySelector(sel);
    if (!el) return null;
    var r = el.getBoundingClientRect();
    return { cx: r.left + r.width / 2, cy: r.top + r.height / 2, rad: r.width / 2 };
  });
  row.style.transform = prev;
}

var _cw = new T.Vector3(), _sunNDC = new T.Vector3(), _oNDC = new T.Vector3();
var _nm = new T.Matrix3(), _sunScreen = new T.Vector2(1, -0.4);

/* Where the sun lands in screen space decides which way every shadow
   falls; solve it once a frame from the camera rather than hard-coding it,
   or the shadows swing the wrong way as the view orbits. */
function sunScreenDir() {
  _oNDC.set(0, 0, -CRYSTAL_D).applyMatrix4(camera.projectionMatrix);
  _sunNDC.copy(camera.position).addScaledVector(SUN_DIR, 8000).project(camera);
  var dx = _sunNDC.x - _oNDC.x, dy = _sunNDC.y - _oNDC.y;
  var L = Math.hypot(dx, dy) || 1;
  _sunScreen.set(dx / L, dy / L);
  return _sunScreen;
}

function placeCrystals(t, uiOp, dyPx) {
  if (!crystalGroup) return;
  var vis = uiOp > 0.012;
  crystalGroup.visible = vis;
  if (!vis) return;
  var hh = Math.tan(T.MathUtils.degToRad(camera.fov / 2)) * CRYSTAL_D;
  var hw = hh * camera.aspect;
  var pxToWorld = hh / (H / 2);
  var sun = sunScreenDir();
  camera.getWorldPosition(_cw);
  for (var i = 0; i < crystals.length; i++) {
    var s = slots[i];
    if (!s) { crystals[i].visible = false; shadows[i].visible = false; continue; }
    var want = (hoverIdx === i) ? 1 : 0;
    hoverAmt[i] += (want - hoverAmt[i]) * 0.14;
    var m = crystals[i];
    var cx = s.cx, cy = s.cy + dyPx - hoverAmt[i] * 7;
    var R = s.rad * pxToWorld * (1.30 + hoverAmt[i] * 0.20);
    m.position.set(((cx / W) * 2 - 1) * hw, (1 - (cy / H) * 2) * hh, -CRYSTAL_D);
    m.scale.setScalar(R);
    m.rotation.y = i * 1.27 + t * (0.16 + i * 0.028) + hoverAmt[i] * 0.9;
    m.rotation.x = -0.18 + (i % 3) * 0.08 + Math.sin(t * 0.23 + i) * 0.07;
    m.rotation.z = (i - 2) * 0.13 + Math.cos(t * 0.19 + i * 1.7) * 0.05;
    m.updateMatrixWorld();
    var u = m.material.uniforms;
    u.uOp.value = uiOp;
    u.uTime.value = t;
    u.uHover.value = hoverAmt[i];
    u.uCamL.value.copy(_cw); m.worldToLocal(u.uCamL.value);
    u.uNM.value.setFromMatrix4(m.matrixWorld);
    // strip the uniform scale so the matrix only rotates directions
    var e = u.uNM.value.elements, sc = 1 / (Math.hypot(e[0], e[1], e[2]) || 1);
    for (var q = 0; q < 9; q++) e[q] *= sc;

    var sd = shadows[i];
    sd.visible = true;
    sd.position.set(m.position.x, m.position.y - R * (0.98 + hoverAmt[i] * 0.16), -CRYSTAL_D - 0.9);
    sd.scale.setScalar(R * 3.6);
    sd.material.uniforms.uSun.value.copy(sun);
    sd.material.uniforms.uOp.value = uiOp * (1 - hoverAmt[i] * 0.22);
    m.visible = true;
  }
}

/* ══════════════════════════════════════════════════════════════════════
   CLOUD BANK
   ════════════════════════════════════════════════════════════════════ */
var clouds, cloudMat;
function puffTexture() {
  var s = 256;
  var c = document.createElement('canvas'); c.width = c.height = s;
  var x = c.getContext('2d');
  var img = x.createImageData(s, s);
  for (var j = 0; j < s; j++) for (var i = 0; i < s; i++) {
    var u = (i / s - 0.5) * 2, v = (j / s - 0.5) * 2;
    var r = Math.sqrt(u * u + v * v);
    var a = Math.max(0, 1 - r);
    a = Math.pow(a, 1.55);
    var o = (j * s + i) * 4;
    img.data[o] = 255; img.data[o + 1] = 255; img.data[o + 2] = 255;
    img.data[o + 3] = Math.round(a * 255);
  }
  x.putImageData(img, 0, 0);
  var t = new T.CanvasTexture(c); t.needsUpdate = true;
  return t;
}

function buildClouds() {
  var N = MOBILE ? 180 : 280;
  var geo = new T.PlaneGeometry(1, 1);
  var inst = new T.InstancedBufferGeometry();
  inst.index = geo.index; inst.attributes.position = geo.attributes.position;
  inst.attributes.uv = geo.attributes.uv;
  var off = new Float32Array(N * 3), sc = new Float32Array(N), seed = new Float32Array(N);
  function fr(n) { var v = Math.sin(n) * 43758.5453; return v - Math.floor(v); }
  var list = [];
  var CL = Math.ceil(N / 9);
  for (var i = 0; i < N; i++) {
    var cluster = Math.floor(i / 9);
    var ca = fr(cluster * 1.7 + 0.3) * Math.PI * 2;
    var crad = 800 + fr(cluster * 3.1 + 5.0) * 4000;
    var cxp = Math.cos(ca) * crad * 1.45;
    var czp = SUMMIT_Z + 1250 + Math.sin(ca) * crad * 0.62 + fr(cluster * 7.7) * 700;
    czp = Math.min(czp, SUMMIT_Z + fitDist - 1750);
    var cyp = SEA_TOP - 120 + fr(cluster * 2.2 + 9.0) * 210;
    var jx = fr(i * 12.9898) * 2 - 1, jz = fr(i * 78.233) * 2 - 1, jy = fr(i * 39.425);
    var x = cxp + jx * 330, z = czp + jz * 240;
    var y = cyp + jy * 150 + (1 - Math.abs(jx)) * 90;
    var s = 300 + Math.abs(jz) * 300 + jy * 250;
    list.push({ x: x, y: y, z: z, s: s, seed: fr(i * 5.11) });
  }
  list.sort(function (a, b) { return a.z - b.z; });
  for (var k = 0; k < N; k++) {
    off[k * 3] = list[k].x; off[k * 3 + 1] = list[k].y; off[k * 3 + 2] = list[k].z;
    sc[k] = list[k].s; seed[k] = list[k].seed;
  }
  inst.setAttribute('iOff',  new T.InstancedBufferAttribute(off, 3));
  inst.setAttribute('iScl',  new T.InstancedBufferAttribute(sc, 1));
  inst.setAttribute('iSeed', new T.InstancedBufferAttribute(seed, 1));

  cloudMat = new T.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: true,
    blending: T.NormalBlending,
    uniforms: {
      map: { value: puffTexture() },
      uTime: { value: 0 }, uRise: { value: 0 }, uBase: { value: 0 }, uSpin: { value: 0 }, uOp: { value: 1.0 },
      sunDir: { value: SUN_DIR.clone() },
      hazeCol: { value: SKY_HAZE.clone() },
      camPos: { value: new T.Vector3() },
      uWhite: { value: 0 }
    },
    vertexShader: [
      'precision highp float;',
      'attribute vec3 iOff; attribute float iScl; attribute float iSeed;',
      'uniform float uTime, uRise, uBase, uSpin; uniform vec3 camPos;',
      'varying vec2 vUv; varying float vSeed; varying float vDep; varying vec3 vW; varying vec2 vSun;',
      'uniform vec3 sunDir;',
      'void main(){',
      '  vUv = uv; vSeed = iSeed;',
      '  vec3 c = iOff;',
      // the whole deck turns very slowly — seamless, never repeats visibly
      '  float ca = cos(uSpin), sa = sin(uSpin);',
      '  c.xz = mat2(ca, -sa, sa, ca) * c.xz;',
      '  c.y += uBase + uRise * (' + DECK_RISE.toFixed(1) + ' + iSeed*820.0);',
      '  c.x += sin(uTime*0.075 + iSeed*6.28) * 105.0;',
      '  c.z += cos(uTime*0.058 + iSeed*5.11) * 74.0;',
      '  c.y += sin(uTime*0.041 + iSeed*9.42) * 26.0;',
      '  vec3 toCam = normalize(camPos - c);',
      '  vec3 up = vec3(0.0,1.0,0.0);',
      '  vec3 rt = normalize(cross(up, toCam));',
      '  vec3 uu = cross(toCam, rt);',
      '  vSun = vec2(dot(rt, normalize(sunDir)), dot(uu, normalize(sunDir)));',
      '  float s = iScl * (1.0 + uRise*0.85);',
      '  vec3 p = c + (rt*position.x + uu*position.y*0.66) * s;',
      '  vW = p; vDep = -(modelViewMatrix*vec4(p,1.0)).z;',
      '  gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0);',
      '}'
    ].join('\n'),
    fragmentShader: [
      'precision highp float;',
      NOISE,
      'varying vec2 vUv; varying float vSeed; varying float vDep; varying vec3 vW; varying vec2 vSun;',
      'uniform sampler2D map; uniform vec3 sunDir, hazeCol, camPos; uniform float uOp, uTime, uWhite;',
      'void main(){',
      '  vec2 uv = vUv - 0.5;',
      '  float r = length(uv)*2.0;',
      '  float n = fbm(uv*4.6 + vec2(vSeed*40.0, uTime*0.02), 3);',
      '  float a = smoothstep(1.0, 0.16, r + n*0.46);',
      '  a *= uOp;',
      '  if (a < 0.022) discard;',
      '  float lift = dot(uv, normalize(vSun + vec2(0.0, 0.55))) * 1.35 + n*0.50;',
      '  vec3 lightC = vec3(0.610, 0.720, 0.910);',
      '  vec3 shadeC = vec3(0.075, 0.125, 0.245);',
      '  vec3 c = mix(shadeC, lightC, smoothstep(-0.42, 0.46, lift));',
      '  c += vec3(1.0,0.96,0.88) * pow(max(dot(uv, normalize(vSun)),0.0), 2.0) * 0.16;',
      '  float f = 1.0 - exp(-pow(vDep*0.00009, 2.0));',
      '  c = mix(c, hazeCol*1.06, clamp(f,0.0,0.72));',
      '  c = mix(c, vec3(0.95,0.965,0.97), uWhite);',
      '  gl_FragColor = vec4(c, a*0.86);',
      '}'
    ].join('\n')
  });
  clouds = new T.Mesh(inst, cloudMat);
  inst.instanceCount = N;
  clouds.frustumCulled = false;
  clouds.renderOrder = 5;
  scene.add(clouds);
}

/* ══════════════════════════════════════════════════════════════════════
   SNOWFALL
   ════════════════════════════════════════════════════════════════════ */
var snow, snowMat;
function buildSnow() {
  var N = MOBILE ? 800 : 1800;
  var g = new T.BufferGeometry();
  var p = new Float32Array(N * 3), s = new Float32Array(N), ph = new Float32Array(N);
  for (var i = 0; i < N; i++) {
    p[i * 3] = (Math.random() - 0.5) * 3600;
    p[i * 3 + 1] = Math.random() * 2200;
    p[i * 3 + 2] = SUMMIT_Z + 900 + Math.random() * 3100;
    s[i] = 1.4 + Math.random() * 3.6;
    ph[i] = Math.random() * 100;
  }
  g.setAttribute('position', new T.BufferAttribute(p, 3));
  g.setAttribute('aSize', new T.BufferAttribute(s, 1));
  g.setAttribute('aPh', new T.BufferAttribute(ph, 1));
  snowMat = new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.NormalBlending,
    uniforms: { uTime: { value: 0 }, uPR: { value: pr }, uOp: { value: 0.0 },
                uBoost: { value: 0 }, mO: { value: new T.Vector3() }, mD: { value: new T.Vector3(0,0,-1) } },
    vertexShader: [
      'precision highp float;',
      'attribute float aSize; attribute float aPh;',
      'uniform float uTime, uPR, uBoost; uniform vec3 mO, mD;',
      'varying float vA;',
      'void main(){',
      '  vec3 p = position;',
      '  float t = uTime;',
      '  p.y = mod(p.y - t*46.0 - aPh*11.0, 2200.0);',
      '  p.x += sin(t*0.30 + aPh)*46.0;',
      '  p.z += cos(t*0.24 + aPh*1.3)*30.0;',
      // distance to the cursor ray: flakes near it swirl and brighten
      '  vec3 rel = p - mO;',
      '  float along = dot(rel, mD);',
      '  float dRay = length(rel - mD*max(along, 0.0));',
      '  float near = smoothstep(1750.0, 150.0, dRay) * step(60.0, along) * uBoost;',
      '  float sw = t*1.7 + aPh*6.28;',
      '  p.xy += vec2(cos(sw), sin(sw)) * near * 46.0;',
      '  p.y -= near * 60.0 * fract(aPh*0.37);',
      '  vec4 mv = modelViewMatrix * vec4(p,1.0);',
      '  float d = -mv.z;',
      '  vA = smoothstep(4200.0, 900.0, d) * smoothstep(60.0, 320.0, d);',
      '  vA *= 0.22 + 0.78*uBoost;',
      '  vA += near * 1.15;',
      '  gl_PointSize = aSize * uPR * 330.0 / max(d,1.0) * (1.0 + near*1.5);',
      '  gl_Position = projectionMatrix * mv;',
      '}'
    ].join('\n'),
    fragmentShader: [
      'precision highp float;',
      'varying float vA; uniform float uOp;',
      'void main(){',
      '  vec2 c = gl_PointCoord - 0.5;',
      '  float a = smoothstep(0.5, 0.06, length(c));',
      '  gl_FragColor = vec4(1.0,1.0,1.0, a*vA*0.95*uOp);',
      '}'
    ].join('\n')
  });
  snow = new T.Points(g, snowMat);
  snow.frustumCulled = false;
  snow.renderOrder = 6;
  scene.add(snow);
}

/* ══════════════════════════════════════════════════════════════════════
   SNOW SPECKS over the descent section (2D canvas, drawn once)
   ════════════════════════════════════════════════════════════════════ */
(function flakes() {
  var host = document.getElementById('flakes');
  if (!host) return;
  var S = 900;
  var c = document.createElement('canvas'); c.width = 1600; c.height = S;
  var x = c.getContext('2d');
  function fr(n) { var v = Math.sin(n) * 43758.5453; return v - Math.floor(v); }
  for (var i = 0; i < 620; i++) {
    var px = fr(i * 1.7) * 1600, py = fr(i * 3.3 + 2.0) * S;
    var r = 0.5 + fr(i * 5.9) * 2.2;
    var a = 0.10 + fr(i * 7.1) * 0.55;
    x.globalAlpha = a;
    x.fillStyle = '#ffffff';
    x.beginPath(); x.arc(px, py, r, 0, 6.2832); x.fill();
  }
  x.globalAlpha = 1;
  host.style.backgroundImage = 'url(' + c.toDataURL('image/png') + ')';
  host.style.backgroundSize = 'cover';
})();

/* ══════════════════════════════════════════════════════════════════════
   FILM GRAIN overlay (2D canvas)
   ════════════════════════════════════════════════════════════════════ */
(function grain() {
  var g = document.getElementById('grain');
  var gx = g.getContext('2d');
  var S = 220;
  g.width = S; g.height = S;
  var id = gx.createImageData(S, S);
  for (var i = 0; i < S * S; i++) {
    var v = 128 + (Math.random() - 0.5) * 130;
    id.data[i * 4] = id.data[i * 4 + 1] = id.data[i * 4 + 2] = v;
    id.data[i * 4 + 3] = 255;
  }
  gx.putImageData(id, 0, 0);
  var url = g.toDataURL('image/png');
  g.style.display = 'none';
  var d = document.createElement('div');
  d.style.cssText = 'position:absolute;inset:0;pointer-events:none;opacity:.05;mix-blend-mode:overlay;' +
    'background-image:url(' + url + ');background-repeat:repeat;background-size:' + S + 'px ' + S + 'px';
  g.parentNode.appendChild(d);
})();

/* ══════════════════════════════════════════════════════════════════════
   BUILD + SCROLL + LOOP
   ════════════════════════════════════════════════════════════════════ */
if (ENABLE_RING) {
  buildRing();
  layoutRing();
}
buildClouds();
buildSnow();
if (ENABLE_TYPE) buildType();
if (ENABLE_CRYSTALS) {
  bakeSceneEnv();
  buildCrystals();
}

if (ENABLE_TYPE && document.fonts && document.fonts.load) {
  Promise.all([
    document.fonts.load('500 200px "Bodoni Moda"', TYPE_WORD + TYPE_ARC),
    document.fonts.load('400 120px "Bodoni Moda"', TYPE_WORD + TYPE_ARC)
  ]).then(function () { setTimeout(layoutType, 40); })
    .catch(function () {});
  document.fonts.ready.then(function () { setTimeout(layoutType, 80); });
}

var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var scrollP = 0, scrollTargetP = 0, introT = 0, t0 = null, lastTick = 0;
var tmpV = new T.Vector3();

function heroProgress() {
  var hero = document.querySelector('.hero');
  if (!hero) return 0;
  var span = hero.offsetHeight - vh();
  if (span <= 0) return 0;
  return Math.max(0, Math.min(1, window.scrollY / span));
}

function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
function smoothstep(a, b, x) { var t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }

function updateCamera(p, intro) {
  // intro 0→1: a slow push-in from a wider, higher framing
  var i = 1 - Math.pow(1 - Math.min(intro, 1), 3);
  var settleZ = SUMMIT_Z + fitDist, settleY = fitY, settleFov = fitFov;
  var startZ = settleZ + 1900, startY = settleY + 190, startFov = settleFov - 6;

  // scroll: rise and drift forward while the cloud deck comes up
  var s = p;
  var z = T.MathUtils.lerp(startZ, settleZ, i) - s * 900;
  var y = T.MathUtils.lerp(startY, settleY, i) + s * 460;
  var fov = T.MathUtils.lerp(startFov, settleFov, i);

  camera.position.set(Math.sin(s * 0.9) * 26, y, z);
  var look = new T.Vector3(0, T.MathUtils.lerp(fitY + 70, fitY + 130, i) + s * 300, SUMMIT_Z);

  // orbit the camera around the massif with the pointer — the ring, the type
  // and the ridges all sit at different depths, so parallax comes for free
  var yaw = -ptr.x * 0.045 * ORBIT_STRENGTH * (1 - s * 0.6);
  var pit =  ptr.y * 0.030 * ORBIT_STRENGTH * (1 - s * 0.6);
  if (yaw !== 0 || pit !== 0) {
    var off = camera.position.clone().sub(look);
    var cy = Math.cos(yaw), sy = Math.sin(yaw);
    var nx = off.x * cy + off.z * sy, nz = -off.x * sy + off.z * cy;
    off.x = nx; off.z = nz;
    var hz = Math.sqrt(off.x * off.x + off.z * off.z);
    var ang = Math.atan2(off.y, hz) + pit;
    ang = Math.max(-0.5, Math.min(0.7, ang));
    var len = off.length();
    var ch = Math.cos(ang) * len, sh = Math.sin(ang) * len;
    var s2 = hz > 1e-4 ? ch / hz : 1;
    off.x *= s2; off.z *= s2; off.y = sh;
    camera.position.copy(look).add(off);
  }
  camera.lookAt(look);
  if (Math.abs(camera.fov - fov) > 0.001) { camera.fov = fov; camera.updateProjectionMatrix(); }
}

/* ── pointer: a gentle orbit of the whole scene, plus snowfall that follows
   the cursor. Everything is eased so it never snaps. ──────────────────── */
var ptr = { x: 0, y: 0, tx: 0, ty: 0, over: 0, tOver: 0, has: false };
var mouseOrigin = new T.Vector3(), mouseDir = new T.Vector3(0, 0, -1);
var _ndc = new T.Vector3();

function pointerFromEvent(e) {
  var w = Math.max(1, vw()), h = Math.max(1, vh());
  ptr.tx = (e.clientX / w) * 2 - 1;
  ptr.ty = (e.clientY / h) * 2 - 1;
  ptr.has = true;
  ptr.tOver = (e.clientY < h && scrollP < 0.9) ? 1 : 0;
}
window.addEventListener('pointermove', pointerFromEvent, { passive: true });
window.addEventListener('pointerdown', pointerFromEvent, { passive: true });
window.addEventListener('pointerleave', function () { ptr.tOver = 0; ptr.tx = 0; ptr.ty = 0; }, { passive: true });
document.addEventListener('mouseleave', function () { ptr.tOver = 0; ptr.tx = 0; ptr.ty = 0; }, { passive: true });

function updatePointer(dt) {
  var k = REDUCED ? 1 : Math.min(1, dt * 3.2);
  ptr.x += (ptr.tx - ptr.x) * k;
  ptr.y += (ptr.ty - ptr.y) * k;
  ptr.over += (ptr.tOver - ptr.over) * Math.min(1, dt * 2.4);
  if (REDUCED) { ptr.x = 0; ptr.y = 0; ptr.over = 0; }
  // world ray through the cursor, for the flurry
  _ndc.set(ptr.has ? ptr.tx : 0, ptr.has ? -ptr.ty : 0, 0.5).unproject(camera);
  mouseOrigin.copy(camera.position);
  mouseDir.copy(_ndc).sub(camera.position).normalize();
}

var uiRow = document.getElementById('exploreRow');
var exploreLabel = document.getElementById('exploreLabel');
var hint  = document.getElementById('scrollHint');

var frozen = false;
var TARGET_FRAME_MS = 1000 / 30, lastFrameAt = 0;
var prevNow = 0, dtAvg = 16.7, prMin = 1.0, prCur = pr, prCheck = 0;
function governor(now) {
  if (prevNow) {
    var dt = Math.min(now - prevNow, 60);
    dtAvg += (dt - dtAvg) * 0.08;
  }
  prevNow = now;
  if (now - prCheck < 900) return;
  prCheck = now;
  var want = prCur;
  /* This background intentionally renders at 30fps. Judge the governor against
     that cadence so the frame cap itself is not mistaken for a slow device. */
  if (dtAvg > 42 && prCur > prMin) want = Math.max(prMin, prCur - 0.25);
  else if (dtAvg < 35 && prCur < PR_MAX) want = Math.min(PR_MAX, prCur + 0.25);
  if (Math.abs(want - prCur) > 0.01) {
    prCur = want;
    renderer.setPixelRatio(prCur);
    renderer.setSize(W, H, false);
    snowMat.uniforms.uPR.value = prCur;
  }
}
var ascentSec = null, ascDirty = true, ascCache = { live: false, p: 0 };
function ascentState() {
  if (!ascDirty) return ascCache;
  ascDirty = false;
  if (ascentSec === null) ascentSec = document.querySelector('.descent') || false;
  if (!ascentSec) return (ascCache = { live: false, p: 0 });
  var r = ascentSec.getBoundingClientRect(), span = r.height - vh();
  // the rect only moves on scroll or resize; reading it every frame at 120Hz
  // forces a layout of the whole document for nothing
  ascCache = { live: r.top < vh() && r.bottom > 0,
               p: span > 0 ? Math.max(0, Math.min(1, -r.top / span)) : 0 };
  return ascCache;
}
addEventListener('scroll', function () { ascDirty = true; }, { passive: true });
addEventListener('resize', function () { ascDirty = true; });
var ascP = 0;
function frame(now) {
  requestAnimationFrame(frame);
  if (frozen) return;
  if (lastFrameAt && now - lastFrameAt < TARGET_FRAME_MS) return;
  lastFrameAt = now;
  if (t0 === null) t0 = now;
  governor(now);
  var t = (now - t0) / 1000;
  lastTick = now;
  var asc = ascentState();
  if (asc.live) {
    ascP += (asc.p - ascP) * (REDUCED ? 1 : 0.16);
    renderAscent(ascP, t);
    return;
  }
  // Off both scenes there is nothing to draw: the hero canvas is hidden and the
  // stations own their own context.
  if (stage.style.visibility === 'hidden') return;
  setPalette(WORKSHOP_CFG.palette === 'night' ? 'night' : 'day');
  hideRoute();
  render(t);
}

var _prevT = 0;
function render(t) {
  var dt = Math.max(0.001, Math.min(0.1, t - _prevT));
  _prevT = t;
  /* Parent-page scroll arrives as discrete postMessages. Ease toward that
     target inside this scene's own clock so the cloud deck and camera never
     jump between host scroll samples or reset their animation time. */
  var scrollEase = REDUCED ? 1 : 1 - Math.exp(-dt / 0.12);
  scrollP += (scrollTargetP - scrollP) * scrollEase;
  var p = scrollP;
  introT = REDUCED ? 1 : Math.min(1, t / 3.4);
  if (REDUCED) t = 0;
  updatePointer(dt);
  updateCamera(p, introT);
  trackRing(p);

  var revealed = smoothstep(0.10, 0.55, introT);

  skyMat.uniforms.uTime.value = t;
  cloudMat.uniforms.uTime.value = t;
  snowMat.uniforms.uTime.value = t;
  cloudMat.uniforms.camPos.value.copy(camera.position);
  terrainUniforms.camPos.value.copy(camera.position);
  terrainUniforms.uTime.value = t;
  snowMat.uniforms.uOp.value = revealed;
  snowMat.uniforms.uBoost.value = ptr.over * (1 - smoothstep(0.55, 0.9, p));
  snowMat.uniforms.mO.value.copy(mouseOrigin);
  snowMat.uniforms.mD.value.copy(mouseDir);
  cloudMat.uniforms.uSpin.value = REDUCED ? 0 : t * 0.0055;

  // clouds rise and swallow the frame in the last third of the hero scroll
  // The deck's climb finishes before the end of the hero, so the last stretch
  // is a settled frame — the O resting on the cloud — rather than a rise still
  // in motion when the next section arrives.
  var rise = smoothstep(0.42, 0.86, p);
  cloudMat.uniforms.uRise.value = rise;
  // The massif rides up with the deck rather than sinking away under the
  // camera's own climb. Taking the lift as a fixed fraction of the deck's means
  // the cloud always gains on the rock however the curve is retimed: the summit
  // still gets swallowed, and the drowned plain at its foot never clears the
  // cloud tops to show itself as a dead-flat shelf. The small lead-in covers
  // the stretch before the deck starts moving at all.
  terrainUniforms.uLift.value = MTN_LEAD * smoothstep(0.0, 0.42, p)
                              + rise * DECK_RISE * MTN_FOLLOW;
  // the deck has its own, much faster entrance than the camera push-in, and it
  // starts already well up into the frame rather than off the bottom edge
  var deckIn = REDUCED ? 1 : Math.min(1, t / 1.35);
  deckIn = 1 - Math.pow(1 - deckIn, 3);
  cloudMat.uniforms.uBase.value = -40 - (1 - deckIn) * 330;
  var whiteAmt = smoothstep(0.80, 0.995, p);
  skyMat.uniforms.uWhite.value = whiteAmt;
  terrainUniforms.uWhite.value = whiteAmt;
  cloudMat.uniforms.uWhite.value = whiteAmt * 0.6;
  if (typeMesh) typeMesh.material.uniforms.uWhite.value = whiteAmt;
  if (arcMesh)  arcMesh.material.uniforms.uWhite.value = whiteAmt;
  whiteout.style.opacity = smoothstep(0.93, 1.0, p);

  // type fades in with the intro, drifts up slightly and dissolves on scroll
  var typeOp = revealed * (1 - smoothstep(0.30, 0.72, p));
  if (typeMesh) typeMesh.material.uniforms.uOp.value = 0.58 * typeOp;
  if (arcMesh)  arcMesh.material.uniforms.uOp.value = 0.86 * typeOp;

  if (ringGroup) {
    ringGroup.rotation.y = T.MathUtils.degToRad(-17) + Math.sin(t * 0.15) * 0.035;
    ringGroup.rotation.z = T.MathUtils.degToRad(1.5) + Math.cos(t * 0.11) * 0.02;
    // the ring dissolves as the page rises past it rather than being clipped
    // by the paper edge or snapping off
    var ringOp = revealed * (1 - smoothstep(0.86, 0.965, p));
    ring.material.opacity = ringOp;
    ringGroup.visible = ringOp > 0.02;
    ringGroup.userData.outline.opacity = 0.30 * ringOp * (1 - smoothstep(0.5, 0.9, p));
  }

  // hero UI fade
  var uiOp = revealed * (1 - smoothstep(0.06, 0.34, p));
  var uiDy = (1 - uiOp) * 26;
  if (uiRow) { uiRow.style.opacity = uiOp; uiRow.style.transform = 'translateX(-50%) translateY(' + uiDy + 'px)'; }
  if (exploreLabel) exploreLabel.style.opacity = uiOp;
  placeCrystals(t, uiOp, uiDy);
  if (hint)  hint.style.opacity = uiOp * (1 - smoothstep(0.0, 0.10, p)) * 0.9;

  renderer.render(scene, camera);
}

/* ══════════════════════════════════════════════════════════════════════
   THE LONG ASCENT — the same massif, at sunset
   A second camera pass over the scene the hero already built, so the section
   gets the hero's own rock rather than a second, softer model of it.
   ════════════════════════════════════════════════════════════════════ */
var DUSK = {
  zenith: new T.Color(0x141d3a), mid: new T.Color(0x53456a),
  haze:   new T.Color(0xd6906a), sun: new T.Color(0xffc389),
  terrSky: new T.Color(0x46406b)
};
var DAY = {
  zenith: SKY_ZENITH.clone(), mid: SKY_MID.clone(),
  haze:   SKY_HAZE.clone(),   sun: SUN_TINT.clone(),
  terrSky: SKY_MID.clone()
};
var NIGHT = {
  zenith: new T.Color(0x01040d), mid: new T.Color(0x0a1730),
  haze:   new T.Color(0x294466), sun: new T.Color(0x9dc5ff),
  terrSky: new T.Color(0x101f3a)
};
var palette = null;
function setPalette(which) {
  if (palette === which) return;
  palette = which;
  var d = which === 'dusk' ? DUSK : which === 'night' ? NIGHT : DAY;
  var dir = which === 'dusk' ? SUNSET_DIR : SUN_DIR;
  skyMat.uniforms.zenith.value.copy(d.zenith);
  skyMat.uniforms.mid.value.copy(d.mid);
  skyMat.uniforms.haze.value.copy(d.haze);
  skyMat.uniforms.sunCol.value.copy(d.sun);
  skyMat.uniforms.sunDir.value.copy(dir);
  terrainUniforms.hazeCol.value.copy(d.haze);
  terrainUniforms.skyCol.value.copy(d.terrSky);
  terrainUniforms.sunCol.value.copy(d.sun);
  terrainUniforms.sunDir.value.copy(dir);
  terrainUniforms.shNear.value = which === 'dusk' ? sNearDusk.texture : sNear.texture;
  terrainUniforms.shFar.value  = which === 'dusk' ? sFarDusk.texture  : sFar.texture;
  terrainUniforms.seaCol.value.set(which === 'dusk' ? 0xe6c3ad : which === 'night' ? 0x152946 : 0xdfe8ef);
  cloudMat.uniforms.hazeCol.value.copy(d.haze);
  cloudMat.uniforms.sunDir.value.copy(dir);
  if (typeMesh) typeMesh.material.uniforms.hazeCol.value.copy(d.haze);
  if (arcMesh)  arcMesh.material.uniforms.hazeCol.value.copy(d.haze);
  renderer.toneMappingExposure = which === 'dusk' ? 1.05 : which === 'night' ? 0.84 : 1.14;
}

/* The section camera runs along the ridge and swings toward the sun, so the
   massif is raked from the side rather than lit flat from behind the lens. */
function ascentCamera(p) {
  var e = p < 0.5 ? 4*p*p*p : 1 - Math.pow(-2*p+2,3)/2;
  // above the deck, or the pass simply flies through fog: cloud tops sit near
  // 1000 once the sea has settled, and the summit at about 1320
  /* An establishing shot that commits to the route: the look target leaves the
     summit and rides the climbing front up the path, and the camera closes on
     *that* rather than on the massif as a whole. */
  var z = smoothstep(0.0, 0.62, p);
  var rev = smoothstep(0.04, 0.90, p);              // the same front the line reveals
  var commit = smoothstep(0.06, 0.34, p);           // how far we have left the wide shot
  var tgt = routeAt(rev * 0.94);
  var look = new T.Vector3(0, 1040, SUMMIT_Z).lerp(tgt, commit);
  var ang = -0.72 + e * 0.95;                       // swing round toward the sun
  // close enough that the path is the subject, not so close that the frame is
  // only rock: at 1850 the composition was gone
  var dist = 6300 - z * 2850 - e * 620;
  var hgt  = look.y + 660 - z * 300;
  camera.position.set(look.x + Math.sin(ang) * dist, hgt, look.z + Math.cos(ang) * dist);
  camera.lookAt(look);
  var fov = 34 - z * 7;
  if (Math.abs(camera.fov - fov) > 0.001) { camera.fov = fov; camera.updateProjectionMatrix(); }
}

function renderAscent(p, t) {
  setPalette('dusk');
  ascentCamera(p);
  // the section owns the whole scene state; nothing here inherits the hero's
  var rise = 0.04 + p * 0.13;
  cloudMat.uniforms.uRise.value = rise;
  cloudMat.uniforms.uBase.value = -40;
  cloudMat.uniforms.uTime.value = t;
  cloudMat.uniforms.uSpin.value = REDUCED ? 0 : t * 0.0055;
  cloudMat.uniforms.camPos.value.copy(camera.position);
  cloudMat.uniforms.uWhite.value = 0;
  cloudMat.uniforms.uOp.value = 1;
  terrainUniforms.camPos.value.copy(camera.position);
  terrainUniforms.uTime.value = t;
  terrainUniforms.uWhite.value = 0;
  terrainUniforms.uLift.value = MTN_LEAD + rise * DECK_RISE * MTN_FOLLOW;
  skyMat.uniforms.uTime.value = t;
  skyMat.uniforms.uWhite.value = 0;
  snowMat.uniforms.uTime.value = t;
  snowMat.uniforms.uOp.value = 1.0;
  snowMat.uniforms.uBoost.value = 0.55 + 0.35 * Math.sin(t * 0.21);
  snowMat.uniforms.uPR.value = renderer.getPixelRatio();
  if (typeMesh) typeMesh.material.uniforms.uOp.value = 0;
  if (arcMesh)  arcMesh.material.uniforms.uOp.value = 0;
  if (ringGroup) ringGroup.visible = false;
  if (crystalGroup) crystalGroup.visible = false;
  whiteout.style.opacity = 0;
  buildAscentCrystals();
  if (ascentCrystals) {
    ascentCrystals.visible = true;
    for (var ci = 0; ci < ascentCrystals.children.length; ci++) {
      var cm = ascentCrystals.children[ci];
      cm.rotation.y = t * cm.userData.spin + ci;
      cm.rotation.x = Math.sin(t * 0.17 + cm.userData.bob) * 0.20;
      cm.position.y += Math.sin(t * 0.33 + cm.userData.bob) * 0.35;
      var u = cm.material.uniforms;
      if (u) {
        if (u.uOp) u.uOp.value = 0.85;
        if (u.uTime) u.uTime.value = t;
        if (u.uCamL) { u.uCamL.value.copy(camera.position); cm.worldToLocal(u.uCamL.value); }
        if (u.uNM) u.uNM.value.setFromMatrix4(cm.matrixWorld);
      }
    }
  }
  // the route draws itself up the face as the section is scrolled
  routeUniforms.uLift.value = terrainUniforms.uLift.value;
  routeUniforms.uRes.value.set(W, H);
  routeUniforms.uTime.value = t;
  routeUniforms.uReveal.value = smoothstep(0.04, 0.90, p);
  routeUniforms.uOp.value = smoothstep(0.02, 0.16, p) * (1 - smoothstep(0.94, 1.0, p));
  routeMesh.visible = routeUniforms.uOp.value > 0.01;
  for (var mi = 0; mi < stageMarks.length; mi++) {
    var sm = stageMarks[mi];
    sm.u.uLift.value = routeUniforms.uLift.value;
    sm.u.uTime.value = t;
    sm.u.uReveal.value = 1;
    sm.u.uOp.value = routeUniforms.uOp.value * 0.9 *
      smoothstep(sm.at - 0.06, sm.at + 0.10, routeUniforms.uReveal.value);
    sm.line.visible = sm.u.uOp.value > 0.01;
  }
  renderer.render(scene, camera);
}
/* the route belongs to the section pass only */
function hideRoute() {
  if (ascentCrystals) ascentCrystals.visible = false;
  if (!routeMesh.visible) return;
  routeMesh.visible = false;
  for (var i = 0; i < stageMarks.length; i++) stageMarks[i].line.visible = false;
}
/* The hero's crystals, out in the world instead of pinned to the camera: the
   same geometry and material, drifting over the ridge at altitude. */
var ascentCrystals = null;
function buildAscentCrystals() {
  if (ascentCrystals || !crystals.length) return;
  ascentCrystals = new T.Group();
  var spots = [[-2050, 1880, -300, 62], [980, 2120, -2350, 54], [-420, 1700, 380, 40],
               [2100, 1960, -1550, 58], [-1250, 2260, -2600, 46]];
  for (var i = 0; i < spots.length; i++) {
    var src = crystals[i % crystals.length];
    var m = new T.Mesh(src.geometry, src.material);
    m.position.set(spots[i][0], spots[i][1], spots[i][2]);
    m.scale.setScalar(spots[i][3]);
    m.renderOrder = 18;
    m.userData.spin = 0.05 + i * 0.021;
    m.userData.bob = i * 1.7;
    ascentCrystals.add(m);
  }
  ascentCrystals.visible = false;
  scene.add(ascentCrystals);
}
window.__ascent = { render: renderAscent, palette: setPalette };

/* scroll */
function onScroll() {
  scrollTargetP = heroProgress();
  // The nav flips to ink the moment the deck clears the top of the frame: from
  // there on everything behind it is pale cloud or paper, and white type on it
  // measured barely 3:1. It lives here rather than in the render loop, because
  // that loop now stops once the hero is off screen.
  navEl.classList.toggle('dark', scrollP > 0.64 && !document.body.classList.contains('onink'));
  var hero = document.querySelector('.hero');
  var inHero = window.scrollY < hero.offsetHeight + vh() * 0.2;
  stage.style.visibility = (inHero || ascentState().live) ? 'visible' : 'hidden';
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* resize */
var rTo = null;
function relayout() {
  var nw = vw(), nh = vh();
  if (nw === W && nh === H) return;
  W = nw; H = nh;
  fitCamera();
  camera.aspect = W / H; camera.updateProjectionMatrix();
  renderer.setPixelRatio(prCur);
  renderer.setSize(W, H, false);
  snowMat.uniforms.uPR.value = renderer.getPixelRatio();
  if (typeMesh) layoutType();
  if (ringGroup) layoutRing();
  measureSlots();
}
window.addEventListener('resize', function () { clearTimeout(rTo); rTo = setTimeout(relayout, 90); });
if (window.ResizeObserver) new ResizeObserver(function () { clearTimeout(rTo); rTo = setTimeout(relayout, 90); }).observe(document.documentElement);
document.addEventListener('visibilitychange', function () { t0 = null; });

/* first paint synchronously, so a hidden tab is never blank */
render(3.4);
requestAnimationFrame(frame);

/* Watchdog. A hidden tab (and the in-app preview pane, which reports
   document.hidden === true even when fronted) throttles rAF to roughly nothing,
   so the intro clock stalls a second in and the hero never settles. Drive the
   clock from wall time whenever that happens. */
setInterval(function () {
  if (frozen) return;
  if (document.hidden || performance.now() - lastTick > 900) {
    if (t0 === null) t0 = performance.now();
    render((performance.now() - t0) / 1000);
  }
}, 700);

setTimeout(function () { boot.classList.add('gone'); }, 220);
setTimeout(function () { boot.style.display = 'none'; }, 1100);

/* debug hooks for the verification harness */
window.__g = {
  freeze: function (v) { frozen = (v === undefined ? true : v); },
  showMap: function (which, zx, zy, zs) {
    frozen = true;
    var tex = which === 'nn' ? nNear.texture : which === 'nf' ? nFar.texture
            : which === 'sn' ? sNear.texture : which === 'sf' ? sFar.texture
            : which === 'hn' ? rtNear.texture : rtFar.texture;
    var m = new T.ShaderMaterial({
      uniforms: { t: { value: tex }, c: { value: new T.Vector2(zx || 0.5, zy || 0.5) }, s: { value: zs || 1 },
                  isH: { value: which[0] === 'h' ? 1 : 0 } },
      vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy,0.0,1.0); }',
      fragmentShader: 'precision highp float; varying vec2 v; uniform sampler2D t; uniform vec2 c; uniform float s, isH;' +
        'void main(){ vec2 uv = c + (v-0.5)*s; vec4 x = texture2D(t, uv);' +
        ' vec3 o = isH > 0.5 ? vec3(fract(x.r/40.0)) : x.rgb; gl_FragColor = vec4(o,1.0); }'
    });
    var prevMat = quadMesh.material; quadMesh.material = m;
    renderer.setRenderTarget(null);
    renderer.render(quadScene, quadCam);
    quadMesh.material = prevMat;
  },
  setProgress: function (p) { scrollTargetP = Math.max(0, Math.min(1, Number(p) || 0)); },
  jump: function (p) { scrollP = scrollTargetP = Math.max(0, Math.min(1, Number(p) || 0)); render(6.0); },
  at: function (tt, p) { frozen = true; scrollP = scrollTargetP = p || 0; _prevT = tt - 0.016; render(tt); },
  dbg: function (n) { crystals.forEach(function (c) { c.material.uniforms.uDbg.value = n; }); frozen = true; render(6.0); },
  envSky: function (yaw, pitch) {
    frozen = true;
    var m = { clouds: clouds, snow: snow, ring: ringGroup, type: typeMesh, arc: arcMesh,
              terrain: terrain, sky: sky, cry: crystalGroup };
    for (var k in m) if (m[k]) m[k].visible = false;
    scene.background = sceneEnv;
    var c = camera.clone(); c.position.set(0, 0, 0);
    c.rotation.set(pitch || 0, yaw || 0, 0, 'YXZ'); c.fov = 90; c.updateProjectionMatrix();
    renderer.render(scene, c);
    scene.background = null;
  },
  probe: function () {
    if (!ringTarget) return null;
    var v = new T.Vector3();
    function sx(x, y, z) { v.set(x, y, z).project(camera); return { x: (v.x*0.5+0.5)*W, y: (0.5-v.y*0.5)*H }; }
    var oL = sx(ringTarget.x - ringTarget.d/2, ringTarget.y, TYPE_Z);
    var oR = sx(ringTarget.x + ringTarget.d/2, ringTarget.y, TYPE_Z);
    var rp = ringGroup.position;
    var r  = ring.scale.x;
    var rL = sx(rp.x - r, rp.y, rp.z), rR = sx(rp.x + r, rp.y, rp.z);
    return { oW: +(oR.x-oL.x).toFixed(1), oCx: +((oR.x+oL.x)/2).toFixed(1),
             rW: +(rR.x-rL.x).toFixed(1), rCx: +((rR.x+rL.x)/2).toFixed(1),
             ratio: +((rR.x-rL.x)/(oR.x-oL.x)).toFixed(3), fitDist: +fitDist.toFixed(0), W: W, H: H };
  },
  ringBox: function () {
    if (!ringGroup) return null;
    var v = new T.Vector3();
    function sx(x, y, z) { v.set(x, y, z).project(camera); return { x: (v.x*0.5+0.5)*W, y: (0.5-v.y*0.5)*H }; }
    var rp = ringGroup.position, r = ring.scale.x;
    var c = sx(rp.x, rp.y, rp.z), t = sx(rp.x, rp.y + r, rp.z), b = sx(rp.x, rp.y - r, rp.z);
    var l = sx(rp.x - r, rp.y, rp.z), rr = sx(rp.x + r, rp.y, rp.z);
    return { cx: +c.x.toFixed(1), cy: +c.y.toFixed(1), top: +t.y.toFixed(1), bot: +b.y.toFixed(1),
             l: +l.x.toFixed(1), r: +rr.x.toFixed(1), W: W, H: H, vis: ringGroup.visible };
  },
  hide: function (n, v) {
    var m = { clouds: clouds, snow: snow, ring: ringGroup, type: typeMesh, arc: arcMesh, terrain: terrain, sky: sky };
    if (m[n]) m[n].visible = (v === undefined ? false : v);
    frozen = true; render(6.0);
  },
  camSet: function (o) { window.__camOverride = o; render(6.0); },
  /* Height readback for authoring: an R32F attachment is not portably
     readable, so H is re-rendered into an RGBA8 target and decoded here. */
  heights: function (x0, z0, x1, z1, N) {
    var rt = new T.WebGLRenderTarget(N, N, { minFilter: T.NearestFilter, magFilter: T.NearestFilter,
      depthBuffer: false, stencilBuffer: false, generateMipmaps: false });
    var m = new T.ShaderMaterial({
      uniforms: { hNear: { value: rtNear.texture }, hFar: { value: rtFar.texture },
                  nearC: { value: new T.Vector2(NEAR_CX, NEAR_CZ) }, nearS: { value: NEAR_SIZE },
                  farC: { value: new T.Vector2(FAR_CX, FAR_CZ) }, farS: { value: FAR_SIZE },
                  r0: { value: new T.Vector2(x0, z0) }, r1: { value: new T.Vector2(x1, z1) } },
      vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy,0.0,1.0); }',
      fragmentShader: [ 'precision highp float;', SAMPLE_H,
        'varying vec2 v; uniform vec2 r0, r1;',
        'void main(){',
        '  vec2 w = mix(r0, r1, v);',
        '  float h = clamp((H(w) + 600.0) / 4000.0, 0.0, 0.9999);',
        '  float a = floor(h*255.0), b = floor(fract(h*255.0)*255.0);',
        '  gl_FragColor = vec4(a/255.0, b/255.0, 0.0, 1.0);',
        '}' ].join('\n')
    });
    var prevMat = quadMesh.material, prev = renderer.getRenderTarget();
    quadMesh.material = m;
    renderer.setRenderTarget(rt);
    renderer.render(quadScene, quadCam);
    var buf = new Uint8Array(N * N * 4);
    renderer.readRenderTargetPixels(rt, 0, 0, N, N, buf);
    renderer.setRenderTarget(prev);
    quadMesh.material = prevMat;
    rt.dispose(); m.dispose();
    var out = [];
    for (var i = 0; i < N * N; i++) out.push((buf[i*4]/255 + buf[i*4+1]/65025) * 4000 - 600);
    return out;
  },
  cam: camera, scene: scene, renderer: renderer, rg: ringGroup,
  redraw: function () { renderer.render(scene, camera); },
  set: function (o) { Object.assign(window.__g.o = window.__g.o || {}, o); }
};

})();
