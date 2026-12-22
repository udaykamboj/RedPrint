const n=`var TERRAIN_PEAK = 72.0;
function terrainH(x,z){
  var d = -z;
  var rise = smooth01(50, 92, d);          // the sea keeps the near ground clear
  if(rise <= 0) return 0;
  var wx = x + 22.0*(n2(x*0.0060+3.1, z*0.0060-1.7) - 0.5);
  var wz = z + 22.0*(n2(x*0.0060-2.3, z*0.0060+5.9) - 0.5);
  var r  = ridged(wx*0.0062, wz*0.0062, 5);
  var h  = Math.pow(r, 1.50) * TERRAIN_PEAK;
  h *= 0.22 + 1.25*n2(x*0.0029+11, z*0.0029-4);   // cluster peaks into ranges
  h *= 0.72 + 0.55*smooth01(60, 210, d);          // far ranges stand taller
  return h * rise;
}`,u="function buildTerrain(grid){",y=`  return {position:pos, normal:nrm, rand:rnd, ruf:ruf, count:c};
}`,T=`'attribute vec3 aNrm;',
'attribute float aRnd;',
'uniform float uTime, uDpr, uSize, uPixK, uRimPow, uFog, uLift;',`,b="'  float tw  = 0.80 + 0.35 * fract(aRnd * 37.0);',",c="  position:{a:terrainData.position,n:3}, aNrm:{a:terrainData.normal,n:3}, aRnd:{a:terrainData.rand,n:1}",v=`  position: terrainPts.geometry.attributes.position,
  aNrm:     terrainPts.geometry.attributes.aNrm,
  aRnd:     terrainPts.geometry.attributes.aRnd,
  aRuf:     new THREE.BufferAttribute(terrainData.ruf, 1)`,w=`    position: terrainPts.geometry.attributes.position,
    aNrm:     terrainPts.geometry.attributes.aNrm,
    aRnd:     terrainPts.geometry.attributes.aRnd,
    aRuf:     new THREE.BufferAttribute(terrainData.ruf, 1)`,f="    o.geometry.setAttribute('aRnd',     new THREE.BufferAttribute(terrainData.rand,1));",_="rowGrid(GC.nx, GC.nzT, 46, 235, SPREAD)",m="rowGrid(GC.nx, GC.nzS, 3.2,  95, SPREAD)",p=`  var n = fbm(x*0.085 + 11.3, 0.0, z*0.085 + 5.7);
  return n < 0.32;`,H="}, seaGrid, seaData, 3, keepSwellLine), seaLineMat);",M=`var COL_DEEP = new THREE.Color(0.014, 0.062, 0.180);
var COL_MID  = new THREE.Color(0.040, 0.300, 0.590);
var COL_HOT  = new THREE.Color(0.260, 0.880, 1.000);
/* the colour the air itself glows: everything fades toward this with depth */
var HAZE     = new THREE.Color(0.085, 0.230, 0.400);`,L=`seaMat.uniforms.uColA.value.setRGB(0.020, 0.085, 0.210);
terrainMat.uniforms.uAirIn.value = 1.15;   // ranges sit deepest in the air`,S=`seaLineMat.uniforms.uColA.value.setRGB(0.020, 0.085, 0.210);
seaLineMat.uniforms.uAirIn.value = 0.035;`,G=`var mist = dustLayer(lowPower?3200:6500, 1337,
  {dNear:5, dFar:78, dBias:1.5, yMin:0.05, yMax:5.0, yFall:1.35, clump:0.10, briPow:1.6, sizeMin:0.55, sizeVar:1.35},
  1.30, 1.70, 0.055, 0.0130,
  new THREE.Color(0.030,0.090,0.150), new THREE.Color(0.330,0.720,0.900));

var motes = dustLayer(lowPower?1600:3200, 4711,
  {dNear:6, dFar:110, dBias:1.25, yMin:0.6, yMax:26.0, yFall:11.0, clump:0.055, briPow:3.0, sizeMin:0.45, sizeVar:0.95},
  0.90, 1.70, 0.030, 0.0075,
  new THREE.Color(0.070,0.110,0.185), new THREE.Color(0.620,0.900,1.000));`,I="      '  vec3 col = mix(vec3(0.012,0.048,0.105), vec3(0.090,0.360,0.560), smoothstep(0.02,0.55,a));',",C=`      '  float band = exp(-p.y*p.y*3.4);',
      '  float lift = exp(-max(p.y,0.0)*1.1);',
      '  float side = exp(-p.x*p.x*0.55);',`,k="      '  gl_FragColor = vec4(col * a * uOpacity * 2.10, 1.0);',",P=`  var mesh = new THREE.Mesh(new THREE.PlaneGeometry(700, 320), m);
  mesh.position.set(0, 26, -330);`,x=`var seaMat = new THREE.ShaderMaterial({
  uniforms: dotUniforms(0.86, 17.0, {`,B="      'void main(){ gl_FragColor = vec4(vec3(0.34,0.76,1.0) * vA * uOpacity, 1.0); }'",N=`    '  vec3 c = vec3(0.0008,0.0020,0.0042) * (1.0 - haze) + uHaze * uAirIn * haze;',
    '  c += vec3(0.0015,0.0045,0.0080) * smoothstep(0.0, 42.0, vY) * (1.0 - haze*0.7);',`,i=`  addWave(h,g,p,t, normalize(vec2( 1.00, 0.10)), 0.26, 0.270,       0.52);',
'  addWave(h,g,p,t, normalize(vec2( 0.82,-0.57)), 0.45, 0.155,       0.70);',
'  addWave(h,g,p,t, normalize(vec2(-0.35, 0.94)), 0.86, 0.082*damp,  0.96);',
'  addWave(h,g,p,t, normalize(vec2( 0.96, 0.28)), 1.62, 0.034*damp,  1.38);',
'  addWave(h,g,p,t, normalize(vec2( 0.20,-0.98)), 2.95, 0.015*damp,  1.92);',`,D=`var GLSL_WAVES = [
'void addWave(inout float h, inout vec2 g, vec2 p, float t, vec2 dir, float k, float a, float sp){',`,g=`'  float crest  = smoothstep(0.03, 0.26, p.y);',
'  float fog    = exp(-dist * uFog);',
'  vT = fog;',
'  float tw     = 0.75 + 0.45 * fract(aRnd * 53.0);',
'  vI = (0.045 + 0.34*facing + uGlitter*spec + 0.50*crest) * fog * tw;',`,O="'  p.y = seaHeight(vec2(p.x, p.z + uOriginZ), uTime, damp, g);',",z="    uOriginZ:{value:0}, uFog:{value:0.0180}, uGlitter:{value:1.05}",A="    uOriginZ:{value:0}, uFog:{value:0.0180}, uGlitter:{value:0.45}",F=`  .replace('vI = (0.20*lit + 0.90*rim) * hgt * fog * tw * uLift * (1.0 + 1.7*snow);',
           'vI = (0.20*lit + 0.90*rim) * hgt * fog * tw * uLift * (1.0 + 1.7*snow) * smoothstep(0.0, -1.6, p.y);');`,W=`var reflectMat = new THREE.ShaderMaterial({
  uniforms: dotUniforms(1.05, 20.0, {`,s="<title>Tidecrest — From Ridgeline to Shoreline</title>",$=a=>`/* one collector for every extra vertex a re-dressing adds */
function extraSink(seed){
  var s = seed;
  var out = {
    pos:[], nrm:[], rnd:[], glow:[],
    rand:function(){ s = (s*1664525 + 1013904223) & 0x7fffffff; return s/0x7fffffff; },
    add:function(x,y,z,nx,ny,nz,g){
      var L = Math.sqrt(nx*nx + ny*ny + nz*nz) || 1;
      out.pos.push(x,y,z);
      out.nrm.push(nx/L, ny/L, nz/L);
      out.rnd.push(out.rand());
      out.glow.push(g);
    }
  };
  return out;
}

/* Appended after the row grid, so rowLineIndex never reaches them: they are
   points, not rows, and a contour link strung between two of them would jump
   across the whole scene. */
function withExtras(base, grid){
  var extra = buildExtras(grid);
  var n = base.count, m = extra.rnd.length, i, j, k;
  var pos  = new Float32Array((n+m)*3), nrm = new Float32Array((n+m)*3);
  var rnd  = new Float32Array(n+m), ruf = new Float32Array(n+m), glow = new Float32Array(n+m);
  pos.set(base.position); nrm.set(base.normal);
  rnd.set(base.rand);     ruf.set(base.ruf);
  for(i=0;i<n;i++){
    var bx = base.position[i*3], by = base.position[i*3+1], bz = base.position[i*3+2];
    glow[i] = ${a};
  }
  for(j=0;j<m;j++){
    k = n + j;
    pos[k*3]=extra.pos[j*3]; pos[k*3+1]=extra.pos[j*3+1]; pos[k*3+2]=extra.pos[j*3+2];
    nrm[k*3]=extra.nrm[j*3]; nrm[k*3+1]=extra.nrm[j*3+1]; nrm[k*3+2]=extra.nrm[j*3+2];
    rnd[k]  = extra.rnd[j];
    ruf[k]  = 9.0;
    glow[k] = extra.glow[j];
  }
  return {position:pos, normal:nrm, rand:rnd, ruf:ruf, glow:glow, count:n+m};
}`;function d(a,t,e="1.0"){return[[T,`'attribute vec3 aNrm;',
'attribute float aRnd;',
'attribute float aGlow;',
'uniform float uTime, uDpr, uSize, uPixK, uRimPow, uFog, uLift;',${a?`
${a}`:""}`],[b,"'  float tw  = (0.80 + 0.35 * fract(aRnd * 37.0)) * aGlow;',"],[u,`${$(e)}

${t}

${u}`],[y,`  return withExtras({position:pos, normal:nrm, rand:rnd, ruf:ruf, count:c}, grid);
}`],[c,`${c}, aGlow:{a:terrainData.glow,n:1}`,"all"],[v,`${v},
  aGlow:    terrainPts.geometry.attributes.aGlow`],[w,`${w},
    aGlow:    terrainPts.geometry.attributes.aGlow`],[f,`${f}
    o.geometry.setAttribute('aGlow',    new THREE.BufferAttribute(terrainData.glow,1));`]]}function l(a){return[[M,`var COL_DEEP = new THREE.Color(${a.deep});
var COL_MID  = new THREE.Color(${a.mid});
var COL_HOT  = new THREE.Color(${a.hot});
/* the colour the air itself glows: everything fades toward this with depth */
var HAZE     = new THREE.Color(${a.haze});`],[L,`seaMat.uniforms.uColA.value.setRGB(${a.water});
terrainMat.uniforms.uAirIn.value = ${a.airIn};   // ranges sit deepest in the air`],[S,`seaLineMat.uniforms.uColA.value.setRGB(${a.water});
seaLineMat.uniforms.uAirIn.value = 0.035;`],[G,`var mist = dustLayer(lowPower?3200:6500, 1337,
  {dNear:5, dFar:78, dBias:1.5, yMin:0.05, yMax:5.0, yFall:1.35, clump:0.10, briPow:1.6, sizeMin:0.55, sizeVar:1.35},
  1.30, ${a.mistGain}, 0.055, 0.0130,
  new THREE.Color(${a.mistA}), new THREE.Color(${a.mistB}));

var motes = dustLayer(lowPower?1600:3200, 4711,
  {dNear:6, dFar:110, dBias:1.25, yMin:0.6, yMax:26.0, yFall:11.0, clump:0.055, briPow:3.0, sizeMin:0.45, sizeVar:0.95},
  0.90, ${a.moteGain}, 0.030, 0.0075,
  new THREE.Color(${a.moteA}), new THREE.Color(${a.moteB}));`],[I,`      '  vec3 col = mix(vec3(${a.glowLow}), vec3(${a.glowHigh}), smoothstep(0.02,0.55,a));',`],[B,`      'void main(){ gl_FragColor = vec4(vec3(${a.streak}) * vA * uOpacity, 1.0); }'`],[N,`    '  vec3 c = vec3(${a.shellLow}) * (1.0 - haze) + uHaze * uAirIn * haze;',
    '  c += vec3(${a.shellLift}) * smoothstep(0.0, 42.0, vY) * (1.0 - haze*0.7);',`]]}const Z=`var TERRAIN_PEAK = 40.0;
/* The far shore: a low bank for the city to stand on, with the land behind it
   only rising once it is well past the last block. A range the height of the
   authored one would swallow a skyline whole. */
function terrainH(x,z){
  var d = -z;
  var rise = smooth01(80, 116, d);         // the harbour keeps the near water clear
  if(rise <= 0) return 0;
  var wx = x + 18.0*(n2(x*0.0060+3.1, z*0.0060-1.7) - 0.5);
  var wz = z + 18.0*(n2(x*0.0060-2.3, z*0.0060+5.9) - 0.5);
  var r  = ridged(wx*0.0050, wz*0.0050, 4);
  var h  = Math.pow(r, 1.80) * TERRAIN_PEAK;
  h *= 0.30 + 1.05*n2(x*0.0026+11, z*0.0026-4);
  h *= 0.14 + 1.75*smooth01(150, 300, d);  // only the back range stands up
  return h * rise;
}`,X=`/* ---- one block of the city ----------------------------------------------
   Drawn in the same dotted language as the ranges: four vertical arrises for
   the silhouette, a parapet run across the roof, and lit windows on the two
   faces the camera can see. Spacings are struck off the block's depth so the
   dot pitch stays flat in screen space, exactly as the row grid does. */
function cityBlock(E, x, y0, z, w, dp, h, d){
  var st = Math.max(0.24, d*0.0032);
  var hw = w*0.5, hd = dp*0.5, i, t;
  var corners = [[-hw,-hd,-1,-1],[hw,-hd,1,-1],[hw,hd,1,1],[-hw,hd,-1,1]];
  for(i=0;i<4;i++){
    var c = corners[i];
    for(t=0;t<=h;t+=st) E.add(x+c[0], y0+t, z+c[1], c[2], 0.22, c[3], 0.92);
  }
  var per = 2*(w+dp);
  for(t=0;t<per;t+=st){
    var px, pz, nx, nz;
    if(t < w){ px = -hw+t; pz = -hd; nx = 0; nz = -1; }
    else if(t < w+dp){ px = hw; pz = -hd+(t-w); nx = 1; nz = 0; }
    else if(t < 2*w+dp){ px = hw-(t-w-dp); pz = hd; nx = 0; nz = 1; }
    else { px = -hw; pz = hd-(t-2*w-dp); nx = -1; nz = 0; }
    E.add(x+px, y0+h, z+pz, nx, 0.80, nz, 1.55);
  }
  var gx = Math.max(0.52, d*0.0058), gy = Math.max(0.70, d*0.0078);
  var sx = x < 0 ? hw : -hw, sn = x < 0 ? 1 : -1;
  for(var wy = 1.7; wy < h - 0.7; wy += gy){
    for(var ux = -hw+0.7; ux < hw-0.4; ux += gx){
      if(E.rand() > 0.74) continue;                  // a quarter of a tower is dark
      E.add(x+ux, y0+wy, z-hd, 0, 0.06, -1, 7.0 + 11.0*Math.pow(E.rand(), 2.0));
    }
    for(var uz = -hd+0.7; uz < hd-0.4; uz += gx){
      if(E.rand() > 0.22) continue;
      E.add(x+sx, y0+wy, z+uz, sn, 0.06, 0, 0.9 + 1.7*Math.pow(E.rand(), 2.0));
    }
  }
  if(h > 19) E.add(x, y0+h+1.0, z, 0, 1, 0, 12.0);   // the lamp a tall roof carries
}

/* ---- the span -----------------------------------------------------------
   Sized off the frustum at its own depth so the towers always stand inside
   the frame and the cables always run off both edges, whatever the aspect. */
function harbourBridge(E){
  var BZ = -60.0, HW = 60.0 * SPREAD;
  var TX = HW*0.62, AX = HW*1.75;
  var DECK = 3.7, TOP = 11.7, SAG = 5.5, ANCH = 4.0, st = 0.115;
  var x, t, i;
  function cableY(v){
    var a = Math.abs(v);
    if(a <= TX) return SAG + (TOP - SAG)*Math.pow(a/TX, 2.0);
    return TOP + (ANCH - TOP)*Math.pow((a - TX)/(AX - TX), 0.86);
  }
  for(x=-AX;x<=AX;x+=st){
    var e = Math.abs(x)/AX;
    var y = DECK - 1.1*e*e;                          // the approaches dip away
    E.add(x, y, BZ-1.6, 0, 0.9, -0.35, 3.10);
    E.add(x, y, BZ+1.6, 0, 0.9,  0.35, 3.10);
    var cy = cableY(x);
    E.add(x, cy, BZ-1.6, 0.15, 1, -0.30, 2.05);
    E.add(x, cy, BZ+1.6, 0.15, 1,  0.30, 2.05);
  }
  for(x=-TX;x<=TX;x+=3.6) E.add(x, DECK+1.6, BZ, 0, 1, 0, 11.0);  // roadway lamps
  for(x=-TX+2.2;x<TX;x+=2.4){
    var top = cableY(x);
    for(t=DECK;t<top;t+=0.17){
      E.add(x, t, BZ-1.6, 0.9, 0.10, -0.3, 0.85);
      E.add(x, t, BZ+1.6, 0.9, 0.10,  0.3, 0.85);
    }
  }
  for(i=-1;i<=1;i+=2){
    var tx = i*TX;
    for(var leg=0;leg<4;leg++){
      var ox = (leg & 1) ? 1.15 : -1.15, oz = (leg & 2) ? 2.1 : -2.1;
      for(t=-1.0;t<=TOP+2.3;t+=0.135)
        E.add(tx+ox, t, BZ+oz, ox, 0.15, oz, t > DECK ? 1.85 : 1.20);
    }
    for(var bar=0;bar<3;bar++){
      var by = DECK + 1.5 + bar*(TOP - DECK)*0.42;
      for(x=-1.15;x<=1.15;x+=0.12){
        E.add(tx+x, by, BZ-2.1, 0, 0.9, -0.4, 1.55);
        E.add(tx+x, by, BZ+2.1, 0, 0.9,  0.4, 1.55);
      }
    }
    E.add(tx, TOP+2.9, BZ, 0, 1, 0, 14.0);
  }
}

function buildExtras(grid){
  var E = extraSink(20260823);
  var BX = 11.5, BZ = 13.5, d, cx;
  for(d = 96; d < 240; d += BZ){
    var lim = d * SPREAD * 1.14;
    for(cx = -Math.ceil(lim/BX)*BX; cx <= lim; cx += BX){
      if(E.rand() < (lowPower ? 0.48 : 0.17)) continue;   // vacant lots and cross streets
      var x0 = cx + (E.rand()-0.5)*3.2;
      var z0 = -(d + (E.rand()-0.5)*4.5);
      if(Math.abs(x0) > lim) continue;
      /* downtown stands in the middle distance; the outskirts stay low */
      var core = Math.exp(-Math.pow((x0 + 8.0)/54.0, 2) - Math.pow((d - 158.0)/50.0, 2));
      var h = (4.0 + 15.0*Math.pow(E.rand(), 2.3)) * (0.66 + 1.05*core);
      cityBlock(E, x0, terrainH(x0, z0), z0,
                5.0 + 4.4*E.rand(), 3.2 + 3.0*E.rand(), h, d);
    }
  }
  harbourBridge(E);
  return E;
}`,K=[...d("",X),[n,Z],...l({deep:"0.020, 0.052, 0.135",mid:"0.560, 0.335, 0.150",hot:"1.000, 0.865, 0.660",haze:"0.175, 0.140, 0.175",water:"0.018, 0.034, 0.082",airIn:"1.15",mistGain:"1.70",moteGain:"1.70",mistA:"0.035,0.070,0.125",mistB:"0.940,0.640,0.330",moteA:"0.050,0.085,0.160",moteB:"1.000,0.860,0.620",glowLow:"0.020,0.030,0.070",glowHigh:"0.440,0.245,0.115",streak:"1.00,0.80,0.48",shellLow:"0.0016,0.0022,0.0048",shellLift:"0.0058,0.0038,0.0026"}),[i,`  addWave(h,g,p,t, normalize(vec2( 1.00, 0.10)), 0.40, 0.150,       0.44);',
'  addWave(h,g,p,t, normalize(vec2( 0.82,-0.57)), 0.68, 0.088,       0.60);',
'  addWave(h,g,p,t, normalize(vec2(-0.35, 0.94)), 1.24, 0.050*damp,  0.82);',
'  addWave(h,g,p,t, normalize(vec2( 0.96, 0.28)), 2.30, 0.022*damp,  1.18);',
'  addWave(h,g,p,t, normalize(vec2( 0.20,-0.98)), 4.10, 0.010*damp,  1.64);',`],[s,"<title>Tidecrest — Harbour Nights</title>"]],U=`var TERRAIN_PEAK = 46.0;
/* A dune is a ridge that has been combed. The authored ridged multifractal
   still does the work and keeps the authored framing with it — it is sampled
   three times more finely across the wind than along it, and rounded off with
   a softer exponent, which is what turns a range into a dune train. */
function terrainH(x,z){
  var d = -z;
  var rise = smooth01(30, 78, d);          // the sand flats keep the near ground low
  if(rise <= 0) return 0;
  var wx = x + 30.0*(n2(x*0.0034+3.1, z*0.0080-1.7) - 0.5);
  var wz = z + 14.0*(n2(x*0.0044-2.3, z*0.0050+5.9) - 0.5);
  var r  = ridged(wx*0.0030, wz*0.0092, 4);
  var h  = Math.pow(r, 1.15) * TERRAIN_PEAK;
  h *= 0.24 + 1.20*n2(x*0.0029+11, z*0.0029-4);   // gather dunes into fields
  h *= 0.72 + 0.55*smooth01(60, 210, d);
  /* the slip face: a crest drops away on its lee side rather than rolling */
  h *= 0.86 + 0.30*n2(x*0.0088+5, z*0.0088-3);
  return h * rise;
}`,j=`/* ---- the sand a crest throws downwind -----------------------------------
   The one thing a dune field has that a range does not: a lit plume off the
   sharp edge, which is also what tells the eye which way the wind runs. */
function buildExtras(grid){
  var E = extraSink(20260825);
  var N = lowPower ? 26 : 62, i, k;
  for(i=0;i<N;i++){
    var d = 44 + Math.pow(E.rand(), 0.85)*176;
    var x = (E.rand()*2-1) * d * SPREAD, z = -d;
    var y0 = terrainH(x, z);
    if(y0 < 9.0) continue;                        // only a crest smokes
    var lee = (terrainH(x + 3.0, z) - terrainH(x - 3.0, z)) > 0 ? -1 : 1;
    var L = 11.0 + 26.0*E.rand();
    var pts = Math.round(36 + 46*E.rand());
    for(k=0;k<pts;k++){
      var u = Math.pow(E.rand(), 0.60);
      E.add(x + lee*u*L*0.92 + (E.rand()-0.5)*2.6*u,
            y0 + 0.5 + u*3.6 + (E.rand()-0.5)*1.2*u,
            z + (E.rand()-0.5)*3.2,
            0.22, 1.0, 0.12,
            (0.60 + 0.95*E.rand()) * (1.0 - 0.72*u));
    }
  }
  return E;
}`,V=[...d("",j),[n,U],...l({deep:"0.105, 0.030, 0.022",mid:"0.560, 0.205, 0.080",hot:"1.000, 0.800, 0.500",haze:"0.340, 0.160, 0.095",water:"0.185, 0.072, 0.042",airIn:"1.30",mistGain:"1.90",moteGain:"0.95",mistA:"0.130,0.055,0.036",mistB:"1.000,0.700,0.420",moteA:"0.150,0.080,0.048",moteB:"1.000,0.780,0.520",glowLow:"0.090,0.028,0.016",glowHigh:"0.640,0.300,0.110",streak:"1.00,0.72,0.40",shellLow:"0.0044,0.0016,0.0008",shellLift:"0.0092,0.0038,0.0016"}),[i,`  addWave(h,g,p,t, normalize(vec2( 1.00, 0.10)), 0.62, 0.058,       0.055);',
'  addWave(h,g,p,t, normalize(vec2( 0.82,-0.57)), 1.15, 0.030,       0.048);',
'  addWave(h,g,p,t, normalize(vec2(-0.35, 0.94)), 2.40, 0.015*damp,  0.040);',
'  addWave(h,g,p,t, normalize(vec2( 0.96, 0.28)), 4.30, 0.0075*damp, 0.032);',
'  addWave(h,g,p,t, normalize(vec2( 0.20,-0.98)), 7.80, 0.0038*damp, 0.026);',`],[g,`'  float crest  = smoothstep(0.004, 0.052, p.y);',
'  float fog    = exp(-dist * uFog);',
'  vT = fog;',
'  float tw     = 0.75 + 0.45 * fract(aRnd * 53.0);',
'  vI = (0.190 + 0.26*facing + uGlitter*spec + 0.58*crest) * fog * tw;',`],[C,`      '  float band = exp(-p.y*p.y*2.20);',
      '  float lift = exp(-max(p.y,0.0)*3.20);',
      '  float side = exp(-p.x*p.x*1.45);',`],[k,"      '  gl_FragColor = vec4(col * a * uOpacity * 1.55, 1.0);',"],[P,`  var mesh = new THREE.Mesh(new THREE.PlaneGeometry(880, 320), m);
  mesh.position.set(0, 100, -330);`],[m,"rowGrid(GC.nx, GC.nzS, 3.2, 150, SPREAD)","all"],[x,`var seaMat = new THREE.ShaderMaterial({
  uniforms: dotUniforms(0.86, 27.0, {`],[z,"    uOriginZ:{value:0}, uFog:{value:0.0180}, uGlitter:{value:0.16}"],[A,"    uOriginZ:{value:0}, uFog:{value:0.0180}, uGlitter:{value:0.08}"],[p,`  var n = fbm(x*0.145 + 11.3, 0.0, z*0.032 + 5.7);
  return n < 0.44;`],[W,`var reflectMat = new THREE.ShaderMaterial({
  uniforms: dotUniforms(1.05, 0.28, {`],[s,"<title>Tidecrest — Dune Reach</title>"]],E=`'float riverCx(float z){ float d = -z; return d*(0.115*sin(d*0.0165 - 0.9) + 0.045*sin(d*0.0348)); }',
'float riverHw(float z){ float d = -z; return 6.0 + 0.104*d + 0.030*d*sin(d*0.0610 + 1.7); }',`,Y=`var TERRAIN_PEAK = 34.0;
/* the meander, in world coordinates; the banks are cut out of the hills around
   it and the water lattice is masked to the very same channel */
function riverCx(z){ var d = -z; return d*(0.115*Math.sin(d*0.0165 - 0.9) + 0.045*Math.sin(d*0.0348)); }
function riverHw(z){ var d = -z; return 6.0 + 0.104*d + 0.030*d*Math.sin(d*0.0610 + 1.7); }
function terrainH(x,z){
  var d = -z;
  var rise = smooth01(14, 54, d);          // the banks stand back from the water
  if(rise <= 0) return 0;
  var wx = x + 18.0*(n2(x*0.0060+3.1, z*0.0060-1.7) - 0.5);
  var wz = z + 18.0*(n2(x*0.0060-2.3, z*0.0060+5.9) - 0.5);
  var r  = ridged(wx*0.0056, wz*0.0056, 5);
  var h  = Math.pow(r, 1.05) * TERRAIN_PEAK;      // rounded hills, not blades
  h += 3.4*(n2(x*0.052+7, z*0.052-2) - 0.5) * smooth01(2.0, 12.0, h);   // broken ground
  h *= 0.36 + 1.00*n2(x*0.0031+11, z*0.0031-4);
  h *= 0.62 + 0.62*smooth01(70, 235, d);
  var u = Math.abs(x - riverCx(z)) / riverHw(z);
  return h * rise * smooth01(0.88, 2.40, u);      // the hollow the water runs in
}`,q=`/* ---- one conifer, in the same dotted language as the hills --------------- */
function conifer(E, x, y0, z, H, R, d){
  var lod = d < 55 ? 1.0 : (d < 120 ? 0.72 : 0.46);
  var rings = Math.max(4, Math.round(8*lod)), r, k;
  for(r=0;r<rings;r++){
    var u = r/(rings-1);
    var y = y0 + 0.30 + H*u;
    var rad = R*(1.0-u)*(0.44+0.68*(1.0-u));
    var m = Math.max(3, Math.round((11*(1.0-u) + 4)*lod));
    for(k=0;k<m;k++){
      var a = (k/m)*6.2831853 + E.rand()*0.9;
      var rr = rad*(0.60+0.62*E.rand());
      E.add(x + Math.cos(a)*rr, y + (E.rand()-0.5)*0.30, z + Math.sin(a)*rr,
            Math.cos(a), 0.32, Math.sin(a), 3.20 + 2.10*E.rand());
    }
  }
  for(var t=0;t<H*0.42;t+=0.30) E.add(x, y0+t, z, 0.45, 0.25, 0.85, 2.20);
}

function buildExtras(grid){
  var E = extraSink(20260824), i;
  var N = lowPower ? 460 : 1150;
  for(i=0;i<N;i++){
    var d = 13.0 * Math.pow(235/13.0, Math.pow(E.rand(), 0.70));
    var x = (E.rand()*2-1) * d * SPREAD * 1.06, z = -d;
    if(Math.abs(x - riverCx(z)) / riverHw(z) < 1.05) continue;   // the channel stays clear
    var y0 = terrainH(x, z);
    if(y0 < 0.20) continue;
    /* the timber thins as the ground climbs out of the hollow */
    if(E.rand() > Math.exp(-Math.max(0, y0 - 7.0)/22.0)) continue;
    var H = 3.4 + 7.0*Math.pow(E.rand(), 0.80);
    conifer(E, x, y0, z, H, H*0.30, d);
  }
  return E;
}`,J=[...d(E,q,"0.05 + 0.95*smooth01(0.62, 1.10, Math.abs(bx - riverCx(bz)) / riverHw(bz))"),[n,Y],[_,"rowGrid(GC.nx, GC.nzT, 15, 235, SPREAD)","all"],[m,"rowGrid(GC.nx, GC.nzS, 3.2, 225, SPREAD)","all"],[z,"    uOriginZ:{value:0}, uFog:{value:0.0082}, uGlitter:{value:1.15}"],[A,"    uOriginZ:{value:0}, uFog:{value:0.0082}, uGlitter:{value:0.50}"],[p,`  var n = fbm(x*0.105 + 11.3, 0.0, z*0.046 + 5.7);
  return n < 0.56;`],[H,"}, seaGrid, seaData, 1, keepSwellLine), seaLineMat);"],[x,`var seaMat = new THREE.ShaderMaterial({
  uniforms: dotUniforms(0.86, 24.0, {`],[D,`var GLSL_WAVES = [
${E}
'void addWave(inout float h, inout vec2 g, vec2 p, float t, vec2 dir, float k, float a, float sp){',`],[O,`'  p.y = seaHeight(vec2(p.x, p.z + uOriginZ), uTime, damp, g);',
'  float wz   = p.z + uOriginZ;',
'  float chan = 1.0 - smoothstep(0.26, 1.12, abs(p.x - riverCx(wz)) / riverHw(wz));',
'  p.y = p.y*chan - (1.0 - chan)*8.0;',`],[g,`'  float crest  = smoothstep(0.02, 0.18, p.y);',
'  float fog    = exp(-dist * uFog);',
'  vT = fog;',
'  float tw     = 0.75 + 0.45 * fract(aRnd * 53.0);',
'  vI = (0.045 + 0.34*facing + uGlitter*spec + 0.50*crest) * fog * tw * chan;',`],[i,`  addWave(h,g,p,t, normalize(vec2( 1.00, 0.10)), 0.52, 0.115,       0.86);',
'  addWave(h,g,p,t, normalize(vec2( 0.82,-0.57)), 0.94, 0.062,       1.10);',
'  addWave(h,g,p,t, normalize(vec2(-0.35, 0.94)), 1.72, 0.034*damp,  1.42);',
'  addWave(h,g,p,t, normalize(vec2( 0.96, 0.28)), 3.20, 0.015*damp,  1.96);',
'  addWave(h,g,p,t, normalize(vec2( 0.20,-0.98)), 5.60, 0.007*damp,  2.60);',`],[F,`  .replace('vI = (0.20*lit + 0.90*rim) * hgt * fog * tw * uLift * (1.0 + 1.7*snow);',
           'vI = (0.20*lit + 0.90*rim) * hgt * fog * tw * uLift * (1.0 + 1.7*snow) * smoothstep(0.0, -1.6, p.y)\\n       * (1.0 - smoothstep(0.68, 1.0, abs(p.x - riverCx(p.z)) / riverHw(p.z)));');`],...l({deep:"0.016, 0.058, 0.042",mid:"0.095, 0.400, 0.235",hot:"0.480, 0.980, 0.560",haze:"0.100, 0.225, 0.150",water:"0.026, 0.108, 0.092",airIn:"1.05",mistGain:"1.05",moteGain:"0.80",mistA:"0.030,0.088,0.064",mistB:"0.520,0.900,0.650",moteA:"0.052,0.115,0.080",moteB:"0.760,1.000,0.720",glowLow:"0.014,0.050,0.036",glowHigh:"0.190,0.420,0.240",streak:"0.58,1.00,0.70",shellLow:"0.0010,0.0032,0.0022",shellLift:"0.0022,0.0060,0.0034"}),[s,"<title>Tidecrest — River Hollow</title>"]],Q={"harbour-nights":K,"dune-reach":V,"river-hollow":J};function a0(a,t){const e=Q[t];return e?e.reduce((o,[r,h,R])=>{if(!o.includes(r))throw new Error(`tidecrest "${t}": anchor missing — ${r.slice(0,72)}`);return R==="all"?o.replaceAll(r,h):o.replace(r,h)},a):a}export{a0 as t};
