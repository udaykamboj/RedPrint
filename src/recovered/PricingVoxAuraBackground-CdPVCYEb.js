import{r as M,j as C}from"./runtime.js";import{WebGLRenderer as ne,SRGBColorSpace as se,Scene as re,OrthographicCamera as le,BufferGeometry as ue,BufferAttribute as fe,Vector4 as q,Vector3 as z,ShaderMaterial as ce,AdditiveBlending as de,GLSL3 as me,Mesh as pe,Clock as ve}from"./three.module-DK_4hUQZ.js";const _e=`
  precision highp float;
  void main(){
    gl_Position = vec4(position, 1.0);
  }
`,he=`
  precision highp float;
  precision mediump int;

  uniform float iTime;
  uniform vec3 iResolution;
  uniform vec4 iMouse;
  uniform float uWispDensity;
  uniform float uTiltScale;
  uniform float uFlowTime;
  uniform float uFogTime;
  uniform float uBeamXFrac;
  uniform float uBeamYFrac;
  uniform float uFlowSpeed;
  uniform float uVLenFactor;
  uniform float uHLenFactor;
  uniform float uFogIntensity;
  uniform float uFogScale;
  uniform float uWSpeed;
  uniform float uWIntensity;
  uniform float uFlowStrength;
  uniform float uDecay;
  uniform float uFalloffStart;
  uniform float uFogFallSpeed;
  uniform vec3 uColor;
  uniform float uFade;

  // Featured-card wrap: xy = card centre, zw = half extents (drawing-buffer px)
  uniform vec4 uCardRect;
  uniform float uCardRadius;
  uniform float uCardOn;
  uniform float uRimCore;
  uniform float uRimHalo;
  uniform float uRimBase;
  uniform float uRunGain;
  uniform float uRunHead;
  uniform float uRunTail;
  uniform float uRimGamma;
  // Beam width multiplier at the focus. Split out from FLARE_AMOUNT so the entry
  // splash can be tightened without straightening the wisp fan above it.
  uniform float uFlareAmount;
  // Beam thickness relative to the card. uv space is normalised to the mount,
  // which is 100vw, so without this the beam grows with the window while the
  // card does not, and a wide viewport buries the card's top edge in splash.
  uniform float uBeamWidth;

  #define PI 3.14159265359
  #define TWO_PI 6.28318530718
  #define EPS 1e-6
  #define EDGE_SOFT (DT_LOCAL*4.0)
  #define DT_LOCAL 0.0038
  #define TAP_RADIUS 6
  #define R_H 150.0
  #define R_V 150.0
  #define FLARE_HEIGHT 16.0
  #define FLARE_AMOUNT 8.0
  #define FLARE_EXP 2.0
  #define TOP_FADE_START 0.1
  #define TOP_FADE_EXP 1.0
  #define FLOW_PERIOD 0.5
  #define FLOW_SHARPNESS 1.5

  #define W_BASE_X 1.5
  #define W_LAYER_GAP 0.25
  #define W_LANES 10
  #define W_SIDE_DECAY 0.5
  #define W_HALF 0.01
  #define W_AA 0.15
  #define W_CELL 20.0
  #define W_SEG_MIN 0.01
  #define W_SEG_MAX 0.55
  #define W_CURVE_AMOUNT 15.0
  #define W_CURVE_RANGE (FLARE_HEIGHT - 3.0)
  #define W_BOTTOM_EXP 10.0

  #define FOG_ON 1
  #define FOG_CONTRAST 1.2
  #define FOG_SPEED_U 0.1
  #define FOG_SPEED_V -0.1
  #define FOG_OCTAVES 5
  #define FOG_BOTTOM_BIAS 0.8
  #define FOG_TILT_TO_MOUSE 0.05
  #define FOG_TILT_DEADZONE 0.01
  #define FOG_TILT_MAX_X 0.35
  #define FOG_TILT_SHAPE 1.5
  #define FOG_BEAM_MIN 0.0
  #define FOG_BEAM_MAX 0.75
  #define FOG_MASK_GAMMA 0.5
  #define FOG_EXPAND_SHAPE 12.2
  #define FOG_EDGE_MIX 0.5

  #define HFOG_EDGE_START 0.20
  #define HFOG_EDGE_END 0.98
  #define HFOG_EDGE_GAMMA 1.4
  #define HFOG_Y_RADIUS 25.0
  #define HFOG_Y_SOFT 60.0

  #define EDGE_X0 0.22
  #define EDGE_X1 0.995
  #define EDGE_X_GAMMA 1.25
  #define EDGE_LUMA_T0 0.0
  #define EDGE_LUMA_T1 2.0
  #define DITHER_STRENGTH 1.0

  out vec4 fragColor;

  float g(float x){return x<=0.00031308?12.92*x:1.055*pow(x,1.0/2.4)-0.055;}
  float bs(vec2 p,vec2 q,float powr){
    float d=distance(p,q),f=powr*uFalloffStart,r=(f*f)/(d*d+EPS);
    return powr*min(1.0,r);
  }
  float bsa(vec2 p,vec2 q,float powr,vec2 s){
    vec2 d=p-q; float dd=(d.x*d.x)/(s.x*s.x)+(d.y*d.y)/(s.y*s.y),f=powr*uFalloffStart,r=(f*f)/(dd+EPS);
    return powr*min(1.0,r);
  }
  float tri01(float x){float f=fract(x);return 1.0-abs(f*2.0-1.0);}
  float tauWf(float t,float tmin,float tmax){float a=smoothstep(tmin,tmin+EDGE_SOFT,t),b=1.0-smoothstep(tmax-EDGE_SOFT,tmax,t);return max(0.0,a*b);}
  float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+34.123);return fract(p.x*p.y);}
  float vnoise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    float a=h21(i),b=h21(i+vec2(1,0)),c=h21(i+vec2(0,1)),d=h21(i+vec2(1,1));
    vec2 u=f*f*(3.0-2.0*f);
    return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);
  }
  float fbm2(vec2 p){
    float v=0.0,amp=0.6; mat2 m=mat2(0.86,0.5,-0.5,0.86);
    for(int i=0;i<FOG_OCTAVES;++i){v+=amp*vnoise(p); p=m*p*2.03+17.1; amp*=0.52;}
    return v;
  }
  float rGate(float x,float l){float a=smoothstep(0.0,W_AA,x),b=1.0-smoothstep(l,l+W_AA,x);return max(0.0,a*b);}
  float sdRoundBox(vec2 p,vec2 b,float r){
    vec2 q=abs(p)-b+r;
    return min(max(q.x,q.y),0.0)+length(max(q,0.0))-r;
  }
  /* Rim light tracing the featured card. Two heads leave the top-centre together,
     run down opposite sides and meet at the bottom, trailing a decaying comet. */
  float cardRim(vec2 frag){
    if(uCardOn<0.5) return 0.0;
    vec2 hb=max(uCardRect.zw,vec2(1.0));
    vec2 pc=frag-uCardRect.xy;
    float r=min(uCardRadius,min(hb.x,hb.y));
    float ad=abs(sdRoundBox(pc,hb,r));
    float core=exp(-ad/max(uRimCore,0.5));
    float halo=exp(-ad/max(uRimHalo,0.5));
    vec2 n=pc/hb;
    float s=abs(atan(n.x,n.y))/PI;              /* 0 at top centre → 1 at bottom */
    float dl=uRunHead-s;
    float seg=dl>=0.0?exp(-dl*uRunTail):0.0;
    seg*=smoothstep(0.0,0.05,uRunHead);
    float lead=uRimBase+uRunGain*seg;
    return core*lead+halo*(uRimBase*0.42+uRunGain*seg*0.3);
  }
  float flareY(float y){float t=clamp(1.0-(clamp(y,0.0,FLARE_HEIGHT)/max(FLARE_HEIGHT,EPS)),0.0,1.0);return pow(t,FLARE_EXP);}

  float vWisps(vec2 uv,float topF){
    float y=uv.y,yf=(y+uFlowTime*uWSpeed)/W_CELL;
    float dRaw=clamp(uWispDensity,0.0,2.0),d=dRaw<=0.0?1.0:dRaw;
    float lanesF=floor(float(W_LANES)*min(d,1.0)+0.5);
    int lanes=int(max(1.0,lanesF));
    float sp=min(d,1.0),ep=max(d-1.0,0.0);
    float fm=flareY(max(y,0.0)),rm=clamp(1.0-(y/max(W_CURVE_RANGE,EPS)),0.0,1.0),cm=fm*rm;
    const float G=0.05; float xS=1.0+(FLARE_AMOUNT*W_CURVE_AMOUNT*G)*cm;
    float sPix=clamp(y/R_V,0.0,1.0),bGain=pow(1.0-sPix,W_BOTTOM_EXP),sum=0.0;
    for(int s=0;s<2;++s){
      float sgn=s==0?-1.0:1.0;
      for(int i=0;i<W_LANES;++i){
        if(i>=lanes) break;
        float off=W_BASE_X+float(i)*W_LAYER_GAP,xc=sgn*(off*xS);
        float dx=abs(uv.x-xc),lat=1.0-smoothstep(W_HALF,W_HALF+W_AA,dx),amp=exp(-off*W_SIDE_DECAY);
        float seed=h21(vec2(off,sgn*17.0)),yf2=yf+seed*7.0,ci=floor(yf2),fy=fract(yf2);
        float seg=mix(W_SEG_MIN,W_SEG_MAX,h21(vec2(ci,off*2.3)));
        float spR=h21(vec2(ci,off+sgn*31.0)),seg1=rGate(fy,seg)*step(spR,sp);
        if(ep>0.0){float spR2=h21(vec2(ci*3.1+7.0,off*5.3+sgn*13.0)); float f2=fract(fy+0.5); seg1+=rGate(f2,seg*0.9)*step(spR2,ep);}
        sum+=amp*lat*seg1;
      }
    }
    float span=smoothstep(-3.0,0.0,y)*(1.0-smoothstep(R_V-6.0,R_V,y));
    return uWIntensity*sum*topF*bGain*span;
  }

  void mainImage(out vec4 fc,in vec2 frag){
    vec2 C=iResolution.xy*.5; float invW=1.0/max(C.x,1.0);
    vec2 sc=(512.0/iResolution.xy)*.4;
    vec2 uv=(frag-C)*sc,off=vec2(uBeamXFrac*iResolution.x*sc.x,uBeamYFrac*iResolution.y*sc.y);
    vec2 uvc = uv - off;
    float a=0.0,b=0.0;
    float basePhase=1.5*PI+uDecay*.5; float tauMin=basePhase-uDecay; float tauMax=basePhase;
    float cx=clamp(uvc.x/(R_H*uHLenFactor),-1.0,1.0),tH=clamp(TWO_PI-acos(cx),tauMin,tauMax);
    for(int k=-TAP_RADIUS;k<=TAP_RADIUS;++k){
      float tu=tH+float(k)*DT_LOCAL,wt=tauWf(tu,tauMin,tauMax); if(wt<=0.0) continue;
      float spd=max(abs(sin(tu)),0.02),u=clamp((basePhase-tu)/max(uDecay,EPS),0.0,1.0),env=pow(1.0-abs(u*2.0-1.0),0.8);
      vec2 p=vec2((R_H*uHLenFactor)*cos(tu),0.0);
      a+=wt*bs(uvc,p,env*spd);
    }
    float yPix=uvc.y,cy=clamp(-yPix/(R_V*uVLenFactor),-1.0,1.0),tV=clamp(TWO_PI-acos(cy),tauMin,tauMax);
    for(int k=-TAP_RADIUS;k<=TAP_RADIUS;++k){
      float tu=tV+float(k)*DT_LOCAL,wt=tauWf(tu,tauMin,tauMax); if(wt<=0.0) continue;
      float yb=(-R_V)*cos(tu),s=clamp(yb/R_V,0.0,1.0),spd=max(abs(sin(tu)),0.02);
      float env=pow(1.0-s,0.6)*spd;
      float cap=1.0-smoothstep(TOP_FADE_START,1.0,s); cap=pow(cap,TOP_FADE_EXP); env*=cap;
      float ph=s/max(FLOW_PERIOD,EPS)+uFlowTime*uFlowSpeed;
      float fl=pow(tri01(ph),FLOW_SHARPNESS);
      env*=mix(1.0-uFlowStrength,1.0,fl);
      float yp=(-R_V*uVLenFactor)*cos(tu),m=pow(smoothstep(FLARE_HEIGHT,0.0,yp),FLARE_EXP),wx=1.0+uFlareAmount*m;
      vec2 sig=vec2(wx*uBeamWidth,1.0),p=vec2(0.0,yp);
      float mask=step(0.0,yp);
      b+=wt*bsa(uvc,p,mask*env,sig);
    }
    float sPix=clamp(yPix/R_V,0.0,1.0),topA=pow(1.0-smoothstep(TOP_FADE_START,1.0,sPix),TOP_FADE_EXP);
    float L=a+b*topA;
    float w=vWisps(vec2(uvc.x,yPix),topA);
    float fog=0.0;
  #if FOG_ON
    vec2 fuv=uvc*uFogScale;
    float mAct=step(1.0,length(iMouse.xy)),nx=((iMouse.x-C.x)*invW)*mAct;
    float ax = abs(nx);
    float stMag = mix(ax, pow(ax, FOG_TILT_SHAPE), 0.35);
    float st = sign(nx) * stMag * uTiltScale;
    st = clamp(st, -FOG_TILT_MAX_X, FOG_TILT_MAX_X);
    vec2 dir=normalize(vec2(st,1.0));
    fuv+=uFogTime*uFogFallSpeed*dir;
    vec2 prp=vec2(-dir.y,dir.x);
    fuv+=prp*(0.08*sin(dot(uvc,prp)*0.08+uFogTime*0.9));
    float n=fbm2(fuv+vec2(fbm2(fuv+vec2(7.3,2.1)),fbm2(fuv+vec2(-3.7,5.9)))*0.6);
    n=pow(clamp(n,0.0,1.0),FOG_CONTRAST);
    float pixW = 1.0 / max(iResolution.y, 1.0);
    float wL = max(fwidth(L), pixW);
    float m0=pow(smoothstep(FOG_BEAM_MIN - wL, FOG_BEAM_MAX + wL, L),FOG_MASK_GAMMA);
    float bm=1.0-pow(1.0-m0,FOG_EXPAND_SHAPE); bm=mix(bm*m0,bm,FOG_EDGE_MIX);
    float yP=1.0-smoothstep(HFOG_Y_RADIUS,HFOG_Y_RADIUS+HFOG_Y_SOFT,abs(yPix));
    float nxF=abs((frag.x-C.x)*invW),hE=1.0-smoothstep(HFOG_EDGE_START,HFOG_EDGE_END,nxF); hE=pow(clamp(hE,0.0,1.0),HFOG_EDGE_GAMMA);
    float hW=mix(1.0,hE,clamp(yP,0.0,1.0));
    float bBias=mix(1.0,1.0-sPix,FOG_BOTTOM_BIAS);
    float browserFogIntensity = uFogIntensity;
    browserFogIntensity *= 1.8;
    float radialFade = 1.0 - smoothstep(0.0, 0.7, length(uvc) / 120.0);
    float safariFog = n * browserFogIntensity * bBias * bm * hW * radialFade;
    fog = safariFog;
  #endif
    float rim=cardRim(frag);
    float LF=L+fog;
    float dith=(h21(frag)-0.5)*(DITHER_STRENGTH/255.0);
    float nxE=abs((frag.x-C.x)*invW),xF=pow(clamp(1.0-smoothstep(EDGE_X0,EDGE_X1,nxE),0.0,1.0),EDGE_X_GAMMA);
    float scene=LF+max(0.0,w)*0.5,hi=smoothstep(EDGE_LUMA_T0,EDGE_LUMA_T1,scene);
    float eM=mix(xF,1.0,hi);

    /* The rim is anchored to the card, not the screen, so it has to skip the
       horizontal edge vignette — on a narrow viewport the card's sides sit right
       where that vignette bites, and it dims the wrap almost away. Take the rim's
       share of the tone curve rather than tone-mapping it alone: g() goes negative
       for small inputs, so an isolated g(rim) would subtract light in the halo. */
    float toneBase=g(LF+w);
    float rimTone=max(0.0,g(LF+w+rim)-toneBase)*uRimGamma;
    float alphaBase=g(L+w*0.6);
    float rimAlpha=max(0.0,g(L+w*0.6+rim)-alphaBase)*uRimGamma;

    vec3 col=(toneBase*eM+rimTone)*uColor+dith;
    float alpha=clamp(alphaBase*eM+rimAlpha+dith*0.6,0.0,1.0);
    col*=uFade; alpha*=uFade;
    fc=vec4(col,alpha);
  }

  void main(){
    vec4 fc;
    mainImage(fc, gl_FragCoord.xy);
    fragColor = fc;
  }
`,L=(h,E,c)=>Math.min(c,Math.max(E,h)),j=".pricing-card.is-featured",Ee=450,Fe=.8,K=512*.4,Z=150,Ae=.58,Re=27.4,J=2.3,we=1.3,xe=1.1,ge=7.4;function Le(){const h=M.useRef(null),E=M.useRef(null);return M.useEffect(()=>{const c=h.current,r=E.current;if(!c||!r||typeof window>"u")return;let i=null;try{i=new ne({antialias:!1,alpha:!0,depth:!1,stencil:!1,powerPreference:"low-power",premultipliedAlpha:!1})}catch{c.dataset.webglState="unavailable";return}const Q=window.matchMedia("(pointer: coarse)").matches,n=Math.min(window.devicePixelRatio||1,Q?1:1.5);i.setPixelRatio(n),i.outputColorSpace=se,i.setClearColor(0,0);const s=i.domElement;s.className="pricing-voxaura-canvas",s.dataset.animationActive="false",r.appendChild(s);const u=new re,d=new le(-1,1,1,-1,0,1),G=new ue;G.setAttribute("position",new fe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));const e={iTime:{value:0},iResolution:{value:new z(1,1,1)},iMouse:{value:new q(0,0,0,0)},uWispDensity:{value:1.05},uTiltScale:{value:.008},uFlowTime:{value:0},uFogTime:{value:0},uBeamXFrac:{value:0},uBeamYFrac:{value:-.34},uFlowSpeed:{value:.28},uVLenFactor:{value:1.8},uHLenFactor:{value:.72},uFogIntensity:{value:.38},uFogScale:{value:.26},uWSpeed:{value:14},uWIntensity:{value:3.6},uFlowStrength:{value:.24},uDecay:{value:1.45},uFalloffStart:{value:1.15},uFogFallSpeed:{value:.45},uColor:{value:new z(.62,.62,.62)},uFade:{value:0},uCardRect:{value:new q(0,0,0,0)},uCardRadius:{value:20},uCardOn:{value:0},uRimCore:{value:1.3},uRimHalo:{value:12},uRimBase:{value:.66},uRunGain:{value:2.8},uRunHead:{value:0},uRunTail:{value:4.4},uRimGamma:{value:1},uFlareAmount:{value:4.2},uBeamWidth:{value:1}},P=new ce({glslVersion:me,vertexShader:_e,fragmentShader:he,uniforms:e,transparent:!0,depthTest:!1,depthWrite:!1,blending:de});c.dataset.webglState="ready";const D=new pe(G,P);D.frustumCulled=!1,u.add(D);const $=new ve;let W=0,l=0,F=0,A=!1,I=0,R=0,_=0,O=!0,w=!1,H=!1;const m=window.matchMedia("(prefers-reduced-motion: reduce)"),qCard=()=>c.parentElement?.querySelector(j)||document.querySelector(j),f=qCard(),y=()=>{const a=qCard(),t=r.getBoundingClientRect();if(!a||t.width<=0||t.height<=0){e.uCardOn.value=0;return}const o=a.getBoundingClientRect();if(o.width<=0||o.height<=0){e.uCardOn.value=0;return}const b=t.left+t.width/2,T=o.left+o.width/2,S=o.top-t.top;e.uBeamXFrac.value=(T-b)/t.width,e.uBeamYFrac.value=L(.5-S/t.height,-.46,.46);const Y=o.width*.5*K/t.width;e.uHLenFactor.value=L(Y*Ae/Z,.04,.62),e.uBeamWidth.value=L(Y/Re,.42,1.5);const te=(S+t.height*.12)*K/t.height;e.uVLenFactor.value=L(te/Z,1.05,3.4);const ae=(T-t.left)*n,oe=(t.height-(o.top+o.height/2-t.top))*n;e.uCardRect.value.set(ae,oe,o.width/2*n,o.height/2*n);const ie=Number.parseFloat(window.getComputedStyle(a).borderTopLeftRadius)||20;e.uCardRadius.value=ie*n,e.uRimCore.value=1.3*n,e.uRimHalo.value=12*n,e.uCardOn.value=1},B=()=>{const a=r.clientWidth||1,t=r.clientHeight||1;i.setSize(a,t,!1),e.iResolution.value.set(a*n,t*n,n),y()},N=()=>{w=!1,s.dataset.animationActive="false",R&&(window.cancelAnimationFrame(R),R=0)},X=()=>{if(!w)return;R=window.requestAnimationFrame(X);const a=$.getElapsedTime(),t=Math.max(0,a-W);W=a;const o=Math.min(.033,Math.max(.001,t));if(e.iTime.value=a,e.uFlowTime.value+=o,e.uFogTime.value+=o,A){m.matches?l=1:l<1&&(l=Math.min(1,l+o/Fe)),e.uFade.value=l,F=(F+o)%ge;const b=Math.min(1,F/J),T=1-Math.pow(1-b,2.2),S=Math.min(1,Math.max(0,F-J)/we);e.uRunHead.value=T+S*xe}i.render(u,d)},ee=()=>{if(y(),A=!0,m.matches){l=1,e.uFade.value=1,i.render(u,d);return}p()};I=window.setTimeout(ee,Ee);const p=()=>{const a=O&&!document.hidden&&(!m.matches||A&&l<1);if(A?m.matches?e.uFade.value=1:e.uFade.value=l:e.uFade.value=0,a!==w){if(!a){N(),i.render(u,d);return}w=!0,s.dataset.animationActive="true",X()}},x=new ResizeObserver(()=>{B(),i.render(u,d),p()});x.observe(r),x.observe(document.body);const V=new IntersectionObserver(a=>{O=a.some(t=>t.isIntersecting),p()},{threshold:.02});V.observe(c);const U=()=>p(),k=()=>p(),v=()=>{_||!O||(_=window.requestAnimationFrame(()=>{_=0,y(),i.render(u,d)}))},g=a=>{a.target!==f||a.propertyName!=="transform"||v()};return document.addEventListener("visibilitychange",U),m.addEventListener?.("change",k),window.addEventListener("resize",v),window.addEventListener("scroll",v,{passive:!0}),f?.addEventListener("transitionend",g),f?.addEventListener("transitioncancel",g),f&&x.observe(f),document.fonts?.ready.then(()=>{H||v()}),B(),i.render(u,d),p(),()=>{H=!0,N(),_&&window.cancelAnimationFrame(_),window.clearTimeout(I),document.removeEventListener("visibilitychange",U),m.removeEventListener?.("change",k),window.removeEventListener("resize",v),window.removeEventListener("scroll",v),f?.removeEventListener("transitionend",g),f?.removeEventListener("transitioncancel",g),x.disconnect(),V.disconnect(),G.dispose(),P.dispose(),i.dispose(),s.dataset.animationActive="false",delete s.dataset.animationActive,s.parentNode===r&&r.removeChild(s)}},[]),C.jsxs("div",{ref:h,className:"pricing-voxaura-background","aria-hidden":"true",children:[C.jsx("div",{ref:E,className:"pricing-voxaura-laser-mount"}),C.jsx("div",{className:"pricing-voxaura-glass"})]})}export{Le as default};
