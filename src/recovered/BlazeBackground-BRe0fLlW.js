import{j as g,r as h}from"./runtime.js";const J={height:.97,distortion:.6,distortionScale:.5,speed:1,sparks:.5,sparkDensity:1.5,sparkSize:1,layers:4,smoke:.5,glow:1.5,sparkColor:[.72,.42,1],smokeColor:[.52,.34,.95]},K=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main () {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,j=`
float hash1_2 (vec2 x) {
  return fract(sin(dot(x, vec2(52.127, 61.2871))) * 521.582);
}

vec2 hash2_2 (vec2 x) {
  return fract(sin(x * mat2(20.52, 24.1994, 70.291, 80.171)) * 492.194);
}

vec2 noise2_2 (vec2 uv) {
  vec2 f = smoothstep(0.0, 1.0, fract(uv));
  vec2 uv00 = floor(uv);
  vec2 v00 = hash2_2(uv00);
  vec2 v01 = hash2_2(uv00 + vec2(0.0, 1.0));
  vec2 v10 = hash2_2(uv00 + vec2(1.0, 0.0));
  vec2 v11 = hash2_2(uv00 + 1.0);
  return mix(mix(v00, v01, f.y), mix(v10, v11, f.y), f.x);
}

vec3 permute (vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }

float snoise (vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
    -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}`,Z=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform vec2 uResolution;
uniform float uTime;
uniform float uHeight;
uniform float uSparks;
uniform float uSparkDensity;
uniform float uSparkSize;
uniform int uLayers;
uniform float uSmoke;
uniform float uGlow;
uniform vec3 uSparkColor;
uniform vec3 uSmokeColor;

#define MOVE_DIR vec2(0.0, -1.0)
#define MOVE_SPEED 0.5
${j}

float fbm (vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * snoise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p + 11.7;
    a *= 0.5;
  }
  return v * 0.5 + 0.5;
}

float smokeField (vec2 p, float t) {
  vec2 rise = vec2(-t * 0.03, -t * 0.22);
  vec2 q = vec2(
    fbm(p + rise),
    fbm(p + rise * 0.85 + vec2(5.2, 1.3)));
  return fbm(p + 0.55 * q + rise);
}

vec2 rotate2 (vec2 point, float deg) {
  float s = sin(deg);
  float c = cos(deg);
  return mat2(s, c, -c, s) * point;
}

vec2 voronoiPoint (vec2 root, float deg) {
  vec2 point = hash2_2(root) - 0.5;
  float s = sin(deg);
  float c = cos(deg);
  point = mat2(s, c, -c, s) * point * 0.66;
  point += root + 0.5;
  return point;
}

vec2 randomAround (vec2 point, vec2 range, vec2 uv) {
  return point + (hash2_2(uv) - 0.5) * range;
}

vec3 fireParticles (vec2 uv, vec2 originalUV) {
  vec3 particles = vec3(0.0);
  vec2 rootUV = floor(uv);
  float deg = uTime * 0.6 * (hash1_2(rootUV) - 0.5) * 2.0;
  vec2 pointUV = voronoiPoint(rootUV, deg);
  float size = 0.002 * uSparkSize;

  vec2 tempUV = uv + vec2(
    snoise(uv * 1.8 + uTime * 0.55),
    snoise(uv * 1.8 - uTime * 0.4 + 7.3)) * 0.06;

  float dist = length(rotate2(tempUV - pointUV, 0.7)
    * randomAround(vec2(0.5, 1.6), vec2(0.25, 0.2), rootUV));
  float distBloom = length(rotate2(tempUV - pointUV, 0.7)
    * randomAround(vec2(0.5, 0.8), vec2(0.3, 0.1), rootUV));

  particles += (1.0 - smoothstep(size * 0.6, size * 3.0, dist)) * uSparkColor * 1.5;
  particles += pow(1.0 - smoothstep(0.0, size * 6.0, distBloom), 3.0) * uSparkColor * 0.8;

  float border = (hash1_2(rootUV) - 0.5) * 2.0;
  float disappear = 1.0 - smoothstep(border, border + 0.5, originalUV.y);
  border = (hash1_2(rootUV + 0.214) - 1.8) * 0.7;
  float appear = smoothstep(border, border + 0.4, originalUV.y);

  return particles * disappear * appear;
}

vec3 layeredParticles (vec2 uv, float sizeMod, float alphaMod, int layers, float smoke) {
  vec3 particles = vec3(0.0);
  float size = 1.0;
  float alpha = 1.0;
  vec2 offset = vec2(0.0);
  for (int i = 0; i < layers; i++) {
    vec2 noiseOffset = (noise2_2(uv * size * 2.0 + 0.5) - 0.5) * 0.15;
    vec2 bokehUV = (uv * size * uSparkDensity + uTime * MOVE_DIR * MOVE_SPEED)
      + offset + noiseOffset;
    particles += fireParticles(bokehUV, uv) * alpha
      * (1.0 - smoothstep(0.0, 1.0, smoke) * (float(i) / float(layers)));
    offset += hash2_2(vec2(alpha, alpha)) * 10.0;
    alpha *= alphaMod;
    size *= sizeMod;
  }
  return particles;
}

void main () {
  vec2 uv = vUv;

  float zone = clamp(uHeight, 0.02, 1.0);
  float fy = uv.y / zone;

  if (fy > 1.0) {
    outColor = vec4(0.0);
    return;
  }

  float aspect = uResolution.x / uResolution.y;
  vec2 fireUv = vec2((uv.x - 0.5) * aspect * 3.2, mix(-0.7, 1.6, fy));

  float smokeIntensity = 0.0;
  if (uSmoke > 0.001) {
    smokeIntensity = smokeField(fireUv * vec2(0.4, 0.55), uTime);
    smokeIntensity = smoothstep(0.42, 1.15, smokeIntensity);
    smokeIntensity *= pow(1.0 - smoothstep(-1.0, 1.6, fireUv.y), 1.5);
  }
  vec3 smoke = smokeIntensity * uSmokeColor * 0.8 * uSmoke;

  vec3 particles = vec3(0.0);
  if (uSparks > 0.001) {
    particles = layeredParticles(fireUv, 1.01, 0.9, uLayers, smokeIntensity) * uSparks;
  }

  float fade = 1.0 - smoothstep(0.55, 1.0, fy);
  vec3 glow = uSmokeColor * 0.05 * uGlow * pow(1.0 - fy, 2.0);
  vec3 fire = (particles + smoke) * fade + glow;

  outColor = vec4(fire, max(fire.r, max(fire.g, fire.b)));
}`,ee=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uContent;
uniform sampler2D uFire;
uniform float uTime;
uniform float uHeight;
uniform float uDistortion;
uniform float uDistortionScale;
uniform float uMaxX;
uniform float uHasContent;
${j}

float snoiseOctaves (vec2 uv, int octaves, float alpha, float beta, vec2 gamma, float delta) {
  vec2 pos = uv;
  float t = 1.0;
  float s = 1.0;
  vec2 q = gamma;
  float r = 0.0;
  for (int i = 0; i < octaves; i++) {
    r += s * snoise(pos + q);
    pos += t * uv;
    t *= beta;
    s *= alpha;
    q *= delta;
  }
  return r;
}

void main () {
  vec2 uv = vUv;

  float zone = clamp(uHeight, 0.02, 1.0);
  float fy = uv.y / zone;

  if (uHasContent < 0.5) {
    if (fy > 1.0) {
      outColor = vec4(0.0);
      return;
    }
    vec4 fire = texture(uFire, uv);
    outColor = vec4(fire.rgb, clamp(fire.a * 0.85, 0.0, 1.0));
    return;
  }

  if (uv.x > uMaxX) {
    outColor = vec4(0.0);
    return;
  }

  if (fy > 1.0) {
    vec4 c = texture(uContent, vec2(uv.x, 1.0 - uv.y));
    outColor = vec4(c.rgb * c.a, c.a);
    return;
  }

  float heat = uDistortion * pow(1.0 - smoothstep(0.0, 1.0, fy), 1.5);
  vec2 uv1 = uv;
  if (heat > 0.0005) {
    vec2 nUv = uv * 2.0 * uDistortionScale;
    float dx = 0.005 * snoiseOctaves(nUv + uTime * vec2(0.00323, 0.00345),
      4, 0.85, -3.0, uTime * vec2(-0.0323, -0.345), 1.203);
    float dy = 0.0035 * snoiseOctaves(nUv + 3.0 + uTime * vec2(-0.00323, 0.00345),
      4, 0.85, -3.0, uTime * vec2(-0.0323, -0.345), 1.203);
    uv1 = clamp(uv + vec2(dx, dy) * heat, vec2(0.001), vec2(uMaxX - 0.004, 0.999));
  }
  vec4 content = texture(uContent, vec2(uv1.x, 1.0 - uv1.y));

  vec4 fire = texture(uFire, uv);

  float luma = dot(content.rgb, vec3(0.299, 0.587, 0.114)) * content.a;
  vec3 col = content.rgb * content.a * (1.0 - fire.a * luma) + fire.rgb;
  float alpha = clamp(content.a + fire.a, 0.0, 1.0);
  outColor = vec4(col, alpha);
}`;function te(){if(typeof document>"u")return!1;const u=document.createElement("canvas"),d=u.getContext("2d");return!!(d&&typeof d.drawElementImage=="function"&&typeof u.requestPaint=="function")}let A=null;function oe(){if(A===null){if(typeof document>"u")return!1;try{A=!!document.createElement("canvas").getContext("webgl2")}catch{A=!1}}return A}function re(u,d={}){const o={...J,...d},{source:n,content:x,output:r}=u,e=r.getContext("webgl2",{alpha:!0,depth:!1,stencil:!1,antialias:!1,premultipliedAlpha:!0});if(!e||e.isContextLost())return null;const l=n.getContext("2d"),p=!!(x.hasChildNodes()&&l&&typeof l.drawElementImage=="function"&&typeof n.requestPaint=="function");let m=!1,R=()=>{};p&&(n.onpaint=()=>{try{l.reset(),l.drawElementImage(x,0,0),m=!0,R()}catch{}});function y(t,i){const s=e.createShader(t);return e.shaderSource(s,i),e.compileShader(s),e.getShaderParameter(s,e.COMPILE_STATUS)||console.error("Blaze shader error:",e.getShaderInfoLog(s)),s}function U(t){const i=y(e.VERTEX_SHADER,K),s=y(e.FRAGMENT_SHADER,t),f=e.createProgram();e.attachShader(f,i),e.attachShader(f,s),e.linkProgram(f);const _={},Q=e.getProgramParameter(f,e.ACTIVE_UNIFORMS);for(let L=0;L<Q;L++){const W=e.getActiveUniform(f,L);_[W.name]=e.getUniformLocation(f,W.name)}return{program:f,uniforms:_,vertexShader:i,fragmentShader:s}}const c=U(ee),a=U(Z),O=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,O),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const S=e.createTexture();e.bindTexture(e.TEXTURE_2D,S),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([0,0,0,0]));let V=1,v=null,E=null,M=0,w=0;function q(){const t=Math.max(1,Math.floor(r.width/2)),i=Math.max(1,Math.floor(r.height/2));v&&t===M&&i===w||(M=t,w=i,v&&e.deleteTexture(v),E&&e.deleteFramebuffer(E),v=e.createTexture(),e.bindTexture(e.TEXTURE_2D,v),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t,i,0,e.RGBA,e.UNSIGNED_BYTE,null),E=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,E),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,v,0),e.bindFramebuffer(e.FRAMEBUFFER,null))}function D(){const t=Math.min(window.devicePixelRatio||1,2),i=Math.max(1,Math.round(r.clientWidth*t)),s=Math.max(1,Math.round(r.clientHeight*t));if((r.width!==i||r.height!==s)&&(r.width=i,r.height=s),V=Math.min(1,Math.max(.05,x.clientWidth/Math.max(r.clientWidth,1))),p){const f=Math.max(1,Math.round(n.clientWidth)),_=Math.max(1,Math.round(n.clientHeight));(n.width!==f*t||n.height!==_*t)&&(n.width=f*t,n.height=_*t),n.requestPaint()}}D();function Y(){!p||!m||(m=!1,e.bindTexture(e.TEXTURE_2D,S),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,n))}let F=0;function $(){Y(),q(),e.useProgram(a.program),e.uniform2f(a.uniforms.uResolution,r.width,r.height),e.uniform1f(a.uniforms.uTime,F),e.uniform1f(a.uniforms.uHeight,o.height),e.uniform1f(a.uniforms.uSparks,o.sparks),e.uniform1f(a.uniforms.uSparkDensity,Math.max(o.sparkDensity,.05)),e.uniform1f(a.uniforms.uSparkSize,Math.max(o.sparkSize,.05)),e.uniform1i(a.uniforms.uLayers,Math.min(Math.max(Math.round(o.layers),1),10)),e.uniform1f(a.uniforms.uSmoke,o.smoke),e.uniform1f(a.uniforms.uGlow,o.glow),e.uniform3f(a.uniforms.uSparkColor,o.sparkColor[0],o.sparkColor[1],o.sparkColor[2]),e.uniform3f(a.uniforms.uSmokeColor,o.smokeColor[0],o.smokeColor[1],o.smokeColor[2]),e.bindFramebuffer(e.FRAMEBUFFER,E),e.viewport(0,0,M,w),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.useProgram(c.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,S),e.uniform1i(c.uniforms.uContent,0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,v),e.uniform1i(c.uniforms.uFire,1),e.activeTexture(e.TEXTURE0),e.uniform1f(c.uniforms.uTime,F),e.uniform1f(c.uniforms.uHeight,o.height),e.uniform1f(c.uniforms.uDistortion,o.distortion),e.uniform1f(c.uniforms.uDistortionScale,Math.max(o.distortionScale,.05)),e.uniform1f(c.uniforms.uMaxX,V),e.uniform1f(c.uniforms.uHasContent,p?1:0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,r.width,r.height),e.drawArrays(e.TRIANGLE_STRIP,0,4)}let P=0,I=performance.now(),z=!1,b=!1,k=!0;const C=window.matchMedia("(prefers-reduced-motion: reduce)");let X=C.matches;function G(t){if(z)return;if(!k){b=!1;return}const i=Math.min((t-I)/1e3,1/30);if(I=t,X||(F+=i*o.speed),$(),X&&!m){b=!1;return}P=requestAnimationFrame(G)}function T(){z||b||!k||(b=!0,I=performance.now(),P=requestAnimationFrame(G))}R=T,T();function N(){X=C.matches,T()}C.addEventListener("change",N);const B=new ResizeObserver(()=>{D(),T()});B.observe(r),B.observe(x);const H=new IntersectionObserver(t=>{k=t[t.length-1]?.isIntersecting??!0,k&&T()});return H.observe(r),{setOptions(t){Object.entries(t).some(([i,s])=>o[i]!==s)&&(Object.assign(o,t),T())},resize(){D(),T()},destroy(){z=!0,cancelAnimationFrame(P),B.disconnect(),H.disconnect(),C.removeEventListener("change",N),e.deleteTexture(S),v&&e.deleteTexture(v),E&&e.deleteFramebuffer(E);for(const t of[c,a])e.deleteProgram(t.program),e.deleteShader(t.vertexShader),e.deleteShader(t.fragmentShader);e.deleteBuffer(O),p&&(n.onpaint=null)}}}const ne=()=>()=>{},ie=()=>te()&&oe();function ae({children:u,className:d,style:o,...n}){const x=h.useRef(null),r=h.useRef(null),e=h.useRef(null),l=h.useRef(null),[p]=h.useState(n),m=h.useSyncExternalStore(ne,ie,()=>!1);return h.useEffect(()=>{const R=x.current,y=r.current,U=e.current;if(!(!R||!y||!U))return l.current=re({source:R,content:y,output:U},p),()=>{l.current?.destroy(),l.current=null}},[p,m]),h.useEffect(()=>{l.current?.setOptions(n)}),g.jsxs("div",{className:d,style:{position:"relative",...o},children:[g.jsx("canvas",{ref:x,layoutsubtree:"true",suppressHydrationWarning:!0,style:m?{position:"absolute",inset:0,width:"100%",height:"100%"}:{display:"none"},children:m?g.jsx("div",{ref:r,style:{position:"relative",width:"100%",height:"100%",overflow:"auto"},children:u}):null}),m?null:g.jsx("div",{ref:r,style:{position:"relative",width:"100%",height:"100%",overflow:"auto"},children:u}),g.jsx("canvas",{ref:e,"aria-hidden":!0,style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none"}})]})}class se extends h.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(d,o){console.warn("Blaze course background could not start.",d,o)}render(){return this.state.failed?null:this.props.children}}function ce(u){return g.jsx(se,{children:g.jsx(ae,{className:"home-courses-shader",height:.97,distortion:.6,distortionScale:.5,speed:1,sparks:.5,sparkDensity:1.5,sparkSize:1,layers:4,smoke:.5,glow:1.5,sparkColor:[.72,.42,1],smokeColor:[.52,.34,.95],...u})})}export{ae as Blaze,ce as default};
