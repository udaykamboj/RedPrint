import{r as l,j as h}from"./runtime.js";import W from"./index-BDA7kSH2.js";const J=`
  precision highp float;
  uniform vec2 u_res;
  uniform float u_time;
  uniform float u_warp;
  uniform float u_flash;
  float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
  float noise(vec2 p){
    vec2 i=floor(p), f=fract(p);
    vec2 u=f*f*(3.0-2.0*f);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);
  }
  float fbm(vec2 p){
    float v=0.0; float a=0.5;
    for(int i=0;i<4;i++){ v+=a*noise(p); p=p*2.07+vec2(13.1,5.7); a*=0.5; }
    return v;
  }
  void main(){
    vec2 sc = gl_FragCoord.xy / u_res;
    vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
    float r = length(uv), rr = max(r, 0.08), a = atan(uv.y, uv.x), t = u_time;
    vec3 col = vec3(0.012, 0.011, 0.018);
    float hz = fbm(uv * 2.6 + vec2(t * 0.35, 1.7));
    col += vec3(0.08, 0.06, 0.18) * hz * (0.7 + 0.6 * u_warp);
    for (int i = 0; i < 3; i++) {
      float fi = float(i), ringN = 26.0 + fi * 9.0;
      vec2 sp = vec2((a / 6.28318 + 0.5) * ringN, (0.3 + fi * 0.22) / rr + t * (2.0 + fi * 1.2));
      vec2 cell = floor(sp), f = fract(sp);
      float h = hash(cell + fi * 17.31), on = step(0.68, h);
      vec2 c = vec2(0.2 + 0.6 * hash(cell + 4.7), 0.5), dlt = f - c;
      float sy = mix(130.0, 8.0, u_warp), star = on * exp(-(dlt.x * dlt.x * 150.0 + dlt.y * dlt.y * sy));
      float tw = (0.7 + 0.3 * sin(h * 81.0 + t * 9.0));
      vec3 sCol = mix(vec3(0.88, 0.9, 1.0), vec3(0.55, 0.58, 0.98), step(0.9, h));
      col += sCol * star * mix(tw, 1.0, u_warp) * smoothstep(0.02, 0.25, r) * (1.1 + 0.7 * u_warp);
    }
    col += vec3(0.55, 0.52, 0.98) * u_warp * 0.32 * exp(-r * 4.0);
    col = mix(col, vec3(0.92, 0.94, 1.0), clamp(u_flash, 0.0, 1.0));
    gl_FragColor = vec4(col, 1.0);
  }
`,Z="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";function re({href:b,type:G="button",disabled:u=!1,onClick:X,className:Y="",children:q}){const x=l.useRef(null),A=l.useRef(null),S=l.useRef(null),M=l.useRef(null),E=l.useRef({warp:0,warpTarget:0,flash:0,time:0,last:0,frameId:0,reducedMotion:!1,disposed:!1}),$=b?"a":"button",K=b?{href:u?void 0:b}:{type:G,disabled:u};return l.useEffect(()=>{const r=x.current;if(!r)return;if(E.current.reducedMotion=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,E.current.reducedMotion){r.style.opacity="1",r.style.transform="scale(1)",r.style.filter="none";return}W.to(r,{scale:1,opacity:1,duration:1.2,ease:"back.out(1.7)",onUpdate(){const n=this.progress(),f=Math.max(0,10*(1-n*1.2));r.style.filter=`blur(${f}px)`}});const c=n=>{const f=(n.clientX/window.innerWidth-.5)*15,t=(n.clientY/window.innerHeight-.5)*15;W.to(r,{x:f,y:t,duration:2,ease:"power2.out"})};return document.addEventListener("mousemove",c,{passive:!0}),()=>{document.removeEventListener("mousemove",c)}},[]),l.useLayoutEffect(()=>{const r=A.current,c=S.current,n=M.current,f=x.current;if(!r||!c||!n)return;const t=E.current;t.disposed=!1,t.warp=0,t.warpTarget=0,t.flash=0,t.time=0,t.last=performance.now();const e=n.getContext("webgl");if(!e){r.dataset.launchFallback="true";return}const T=(o,i)=>{const s=e.createShader(o);return s?(e.shaderSource(s,i),e.compileShader(s),e.getShaderParameter(s,e.COMPILE_STATUS)?s:(e.deleteShader(s),null)):null},a=e.createProgram(),R=T(e.VERTEX_SHADER,Z),y=T(e.FRAGMENT_SHADER,J);if(!R||!y||!a){r.dataset.launchFallback="true";return}if(e.attachShader(a,R),e.attachShader(a,y),e.linkProgram(a),e.deleteShader(R),e.deleteShader(y),!e.getProgramParameter(a,e.LINK_STATUS)){e.deleteProgram(a),r.dataset.launchFallback="true";return}e.useProgram(a);const F=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,F),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const C=e.getAttribLocation(a,"p");e.enableVertexAttribArray(C),e.vertexAttribPointer(C,2,e.FLOAT,!1,0,0);const v={resolution:e.getUniformLocation(a,"u_res"),time:e.getUniformLocation(a,"u_time"),warp:e.getUniformLocation(a,"u_warp"),flash:e.getUniformLocation(a,"u_flash")},p=()=>{const o=Math.min(window.devicePixelRatio||1,2),i=Math.max(1,Math.round(c.clientWidth*o)),s=Math.max(1,Math.round(c.clientHeight*o));(n.width!==i||n.height!==s)&&(n.width=i,n.height=s,e.viewport(0,0,i,s))},P=()=>{u||(t.warpTarget=1)},I=()=>{t.warpTarget=0},N=()=>{u||(t.flash=1,t.warp=0,t.time=0)},_=window.matchMedia("(prefers-reduced-motion: reduce)"),U=f||r;let w=!0,d=!1;const L=o=>{n.dataset.animationActive=o?"true":"false"},m=o=>{const i=Math.min(.05,(o-t.last)/1e3);t.last=o,t.warp+=(t.warpTarget-t.warp)*Math.min(1,i*2.6),t.flash*=Math.exp(-4.5*i),t.time+=i*(.05+t.warp*1.35),p(),e.uniform2f(v.resolution,n.width,n.height),e.uniform1f(v.time,t.reducedMotion?2.5:t.time),e.uniform1f(v.warp,t.warp),e.uniform1f(v.flash,t.flash),e.drawArrays(e.TRIANGLES,0,3)},O=()=>{d=!1,t.frameId&&(window.cancelAnimationFrame(t.frameId),t.frameId=0),L(!1)},z=o=>{t.disposed||!d||(m(o),t.frameId=window.requestAnimationFrame(z))},Q=()=>{d||t.disposed||!w||t.reducedMotion||document.visibilityState==="hidden"||(d=!0,t.last=performance.now(),L(!0),t.frameId=window.requestAnimationFrame(z))},g=()=>{if(t.reducedMotion=_.matches,w&&!t.reducedMotion&&document.visibilityState==="visible"){Q();return}O(),m(performance.now())},k=typeof ResizeObserver<"u"?new ResizeObserver(()=>{p(),d||m(performance.now())}):null,B=typeof IntersectionObserver<"u"?new IntersectionObserver(o=>{w=o.some(i=>i.isIntersecting),g()},{threshold:.08,rootMargin:"0px 0px -3% 0px"}):null,j=()=>{p(),d||m(performance.now())},H=()=>g(),V=()=>g();k?.observe(c),B?.observe(U),window.addEventListener("resize",j,{passive:!0}),document.addEventListener("visibilitychange",H),_.addEventListener?.("change",V),r.addEventListener("mouseenter",P),r.addEventListener("mouseleave",I),r.addEventListener("click",N),t.last=performance.now(),p();const D=U.getBoundingClientRect();return w=D.bottom>0&&D.top<window.innerHeight,L(!1),m(performance.now()),g(),()=>{t.disposed=!0,O(),k?.disconnect(),B?.disconnect(),window.removeEventListener("resize",j),document.removeEventListener("visibilitychange",H),_.removeEventListener?.("change",V),r.removeEventListener("mouseenter",P),r.removeEventListener("mouseleave",I),r.removeEventListener("click",N),delete n.dataset.animationActive,e.deleteBuffer(F),e.deleteProgram(a)}},[u]),h.jsx("div",{ref:x,className:`space-launch-button-wrap ${Y}`.trim(),children:h.jsx($,{ref:A,...K,onClick:X,className:"space-launch-button","aria-disabled":u||void 0,children:h.jsxs("span",{ref:S,className:"space-launch-button-inner",children:[h.jsx("canvas",{ref:M,className:"space-launch-button-canvas","aria-hidden":"true"}),h.jsx("span",{className:"space-launch-button-label",children:q})]})})})}export{re as default};
