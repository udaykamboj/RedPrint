import{r as i,j as s}from"./runtime.js";import{t as d}from"./tidecrestVariants-L4VwfaIA.js";const u="/landing-pages/tidecrest-hero.html",l='<script>document.documentElement.dataset.threeuiPresentation="background";<\/script>',m=[["antialias:false, alpha:false","antialias:true, alpha:false"],["var STEP = lowPower ? 5.6 : 4.6;","var STEP = lowPower ? 4.4 : 3.4;"],["nx: Math.max(60, Math.min(300, Math.round(w / STEP)))","nx: Math.max(60, Math.min(340, Math.round(w / STEP)))"],["nzT: Math.max(50, Math.min(130, Math.round(h / (STEP*1.44))))","nzT: Math.max(50, Math.min(150, Math.round(h / (STEP*1.44))))"],["nzS: Math.max(55, Math.min(150, Math.round(h / (STEP*1.30))))","nzS: Math.max(55, Math.min(175, Math.round(h / (STEP*1.30))))"],["return n < (0.10 + 0.78*high);","return n < (0.18 + 0.76*high);"],["return n < 0.32;","return n < 0.42;"],["smoothstep(0.85, 3.2, aRuf)","smoothstep(1.10, 4.2, aRuf)"],["}, seaGrid, seaData, 3, keepSwellLine)","}, seaGrid, seaData, 2, keepSwellLine)"],["dotUniforms(1.05, 62.0","dotUniforms(0.62, 72.0"],["dotUniforms(0.86, 17.0","dotUniforms(0.58, 11.5"],["dotUniforms(1.0, 5.5","dotUniforms(1.0, 19.5"],["dotUniforms(1.0, 4.2","dotUniforms(1.0, 15.5"],["dotUniforms(1.05, 20.0","dotUniforms(0.62, 8.0"],["terrainMat.uniforms.uAirIn.value = 1.15;","terrainMat.uniforms.uAirIn.value = 0.78;"],["terrainLineMat.uniforms.uAirIn.value = 0.10;",`terrainLineMat.uniforms.uAirIn.value = 0.10;
terrainLineMat.uniforms.uFog.value = 0.0054;`],["seaLineMat.uniforms.uAirIn.value = 0.035;",`seaLineMat.uniforms.uAirIn.value = 0.035;
seaLineMat.uniforms.uFog.value = 0.0145;`],["var mist = dustLayer(lowPower?3200:6500","var mist = dustLayer(lowPower?1400:2800"],["sizeMin:0.55, sizeVar:1.35","sizeMin:0.20, sizeVar:0.42"],["  1.30, 1.70, 0.055, 0.0130,","  0.48, 0.52, 0.030, 0.0100,"],["var motes = dustLayer(lowPower?1600:3200","var motes = dustLayer(lowPower?700:1400"],["sizeMin:0.45, sizeVar:0.95","sizeMin:0.18, sizeVar:0.34"],["  0.90, 1.70, 0.030, 0.0075,","  0.42, 0.46, 0.018, 0.0065,"],["haze.material.uniforms.uOpacity.value  = dustFade * settle;","haze.material.uniforms.uOpacity.value  = dustFade * settle * 0.28;"],["var dpr = Math.min(window.devicePixelRatio || 1, lowPower ? 1.35 : 1.75);","var dpr = Math.min(window.devicePixelRatio || 1, lowPower ? 1.6 : 2.0);"],["bloom.setSize(w*dpr*0.5, h*dpr*0.5);","bloom.setSize(w*dpr*0.75, h*dpr*0.75);"],["c += (g - 0.5) * 0.016;","c += (g - 0.5) * 0.010;"],["bloom.strength = 0.82 + (1-e) * 0.45;","bloom.strength = 0.54 + (1-e) * 0.20;"]];function h(r){return m.reduce((a,[t,n])=>{if(!a.includes(t))throw new Error(`Events harbour source drifted at: ${t.slice(0,64)}`);return a.replace(t,n)},r)}function c(r){const a="</head>",t="</body>";if(r.split(a).length!==2||r.split(t).length!==2)throw new Error("Tidecrest source document no longer has a single head and body anchor.");return r.replace(a,`${l}
${a}`).replace(t,`<style id="threeui-background-presentation">
html, body {
  width: 100% !important;
  height: 100% !important;
  min-height: 100% !important;
  overflow: hidden !important;
}
body * {
  visibility: hidden !important;
  pointer-events: none !important;
}
#gl,
#gl * {
  visibility: visible !important;
}
#gl {
  position: fixed !important;
  inset: 0 !important;
  width: 100vw !important;
  height: 100vh !important;
  max-width: none !important;
  max-height: none !important;
  margin: 0 !important;
  transform: none !important;
}
</style>
<script>requestAnimationFrame(function(){window.dispatchEvent(new Event("resize"));});<\/script>
${t}`)}function w(){const[r,a]=i.useState(""),[t,n]=i.useState("loading");return i.useEffect(()=>{const o=new AbortController;return fetch(u,{signal:o.signal}).then(e=>{if(!e.ok)throw new Error(`Tidecrest source request failed with ${e.status}.`);return e.text()}).then(e=>d(e,"harbour-nights")).then(h).then(c).then(e=>{a(e)}).catch(e=>{e.name!=="AbortError"&&n("failed")}),()=>o.abort()},[]),s.jsx("div",{className:"tidecrest-harbour-background","data-state":t,"aria-hidden":"true",children:r?s.jsx("iframe",{className:"tidecrest-harbour-frame",title:"Tidecrest harbour nights background",srcDoc:r,sandbox:"allow-downloads allow-forms allow-modals allow-popups allow-scripts",loading:"eager",tabIndex:-1,onLoad:()=>n("ready"),onError:()=>n("failed")}):null})}export{w as default};
