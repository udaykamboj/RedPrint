import{r as _,j as P}from"./runtime.js";import{WebGLRenderer as k,Scene as L,OrthographicCamera as T,Vector2 as z,ShaderMaterial as B,PlaneGeometry as O,Mesh as W,Clock as D}from"./three.module-DK_4hUQZ.js";const I=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`,N=`
  uniform float u_time;
  uniform vec2 u_resolution;
  varying vec2 vUv;

  float hash(float n) {
    return fract(sin(n) * 10000.0);
  }

  float noise(float x) {
    float i = floor(x);
    float f = fract(x);
    float u = f * f * (3.0 - 2.0 * f);
    return mix(hash(i), hash(i + 1.0), u);
  }

  void main() {
    vec2 st = gl_FragCoord.xy / u_resolution.xy;

    float wave1 = sin(st.x * 3.0 + u_time * 0.42) * 0.1;
    float wave2 = sin(st.x * 5.0 - u_time * 0.28) * 0.05;
    float wave3 = sin(st.x * 9.0 + u_time * 0.14) * 0.025;
    float combinedWave = wave1 + wave2 + wave3;

    float baseIntensity = smoothstep(0.48, -0.1, st.y + combinedWave);
    float variation = noise(st.x * 2.2 + u_time * 0.08) * 0.52 + 0.48;
    float plume = pow(baseIntensity * variation * 1.35, 1.46);

    float centerFalloff = smoothstep(1.16, 0.34, length((st - vec2(0.5, 0.04)) * vec2(0.86, 1.0)));
    float sideFalloff = smoothstep(0.92, 0.08, abs(st.x - 0.5));
    float scan = sin((st.y * 640.0) + u_time * 12.0) * 0.015;
    float grain = noise(st.x * 70.0 + u_time * 0.18) * 0.025;

    float light = plume * centerFalloff * sideFalloff;
    vec3 color = vec3(0.0);
    color += vec3(0.78) * light * 0.52;
    color += vec3(0.18) * pow(light, 0.72) * 0.24;
    color += vec3(scan + grain) * light;

    float alpha = clamp(light * 0.72, 0.0, 0.78);
    gl_FragColor = vec4(color, alpha);
  }
`;function H(){const u=_.useRef(null);return _.useEffect(()=>{const t=u.current;if(!t||typeof window>"u")return;let e=null;try{e=new k({alpha:!0,antialias:!0,powerPreference:"low-power"})}catch{t.dataset.webglState="unavailable";return}const f=new L,R=new T(-1,1,1,-1,0,1),i={u_time:{value:0},u_resolution:{value:new z(1,1)}},v=new B({vertexShader:I,fragmentShader:N,uniforms:i,depthWrite:!1,depthTest:!1,transparent:!0}),h=new O(2,2),F=new W(h,v),a=window.matchMedia("(prefers-reduced-motion: reduce)"),M=window.matchMedia("(max-width: 720px), (pointer: coarse)").matches,w=new D,g=new ResizeObserver(()=>b()),p=t.closest(".footer")||t;let o=0,d=!1,s=!1,r=!0;const l=()=>{e.render(f,R)},b=()=>{const c=t.getBoundingClientRect(),m=Math.max(1,Math.round(c.width)),C=Math.max(1,Math.round(c.height));e.setSize(m,C,!1),e.getDrawingBufferSize(i.u_resolution.value),l()},S=()=>{s=!1,e.domElement.dataset.animationActive="false",o&&(window.cancelAnimationFrame(o),o=0),l()},x=()=>{d||!s||(i.u_time.value=w.getElapsedTime(),l(),o=window.requestAnimationFrame(x))},A=()=>{if(!(s||d||!r)){if(a.matches||document.visibilityState==="hidden"){i.u_time.value=w.getElapsedTime(),l();return}s=!0,e.domElement.dataset.animationActive="true",o=window.requestAnimationFrame(x)}},n=()=>{r&&!a.matches&&document.visibilityState==="visible"?A():S()},E=new IntersectionObserver(c=>{r=c.some(m=>m.isIntersecting),n()},{threshold:.08,rootMargin:"0px 0px -3% 0px"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,M?1:2)),e.setClearColor(0,0),e.domElement.className="footer-webgl-canvas",e.domElement.dataset.animationActive="false",f.add(F),t.appendChild(e.domElement),g.observe(t),E.observe(p),document.addEventListener("visibilitychange",n),a.addEventListener?.("change",n);const y=p.getBoundingClientRect();return r=y.bottom>0&&y.top<window.innerHeight,b(),n(),()=>{d=!0,o&&window.cancelAnimationFrame(o),document.removeEventListener("visibilitychange",n),a.removeEventListener?.("change",n),E.disconnect(),g.disconnect(),h.dispose(),v.dispose(),e.dispose(),e.forceContextLoss(),e.domElement.dataset.animationActive="false",e.domElement.parentNode===t&&t.removeChild(e.domElement),delete t.dataset.webglState}},[]),P.jsx("div",{ref:u,className:"footer-webgl-background","aria-hidden":"true"})}export{H as default};
