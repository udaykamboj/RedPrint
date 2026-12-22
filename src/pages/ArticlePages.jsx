const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/index-BT5qUmHl.js",
      "assets/App-DfMEp0NB.js",
      "assets/index-CceBtZNV.js",
      "assets/index-j3WDZxJh.css",
      "assets/FooterEngravedTerrain-DzLRD0X5.js",
      "assets/FooterEngravedTerrain-Cf8F6sdm.css",
      "assets/App-7Xed-Anv.css",
    ]),
) => i.map((i) => d[i]);
import { r as React, _ as Ts, j as jsxRuntime } from "../recovered/runtime.js";
import { I as qe } from "../recovered/FooterEngravedTerrain-DzLRD0X5.js";
import {
  i as ks,
  d as hs,
  a as As,
  e as ms,
  u as fs,
  b as jt,
  c as wt,
  f as Cs,
  I as lt,
  S as ct,
  g as ut,
  h as gs,
  j as Ls,
  C as vs,
  k as Fs,
  l as Kt,
  A as Ps,
  m as Rs,
  n as Pt,
  T as Qt,
  r as $e,
  o as Gt,
  p as Es,
  t as Xt,
  q as Ds,
  s as ps,
  v as Is,
  w as zs,
  x as _s,
  y as bs,
  z as xs,
  B as Os,
  D as $s,
  E as Hs,
  F as Bs,
  G as qs,
  H as Ws,
  J as Ys,
  K as Us,
  L as Ks,
  M as Bt,
  N as Me,
  O as Gs,
  P as Xs,
  Q as Vs,
  R as Qs,
  U as ys,
  V as ws,
  W as es,
  X as ts,
  Y as Zs,
  Z as Js,
  _ as en,
  $ as tn,
  a0 as sn,
  a1 as nn,
  a2 as on,
  a3 as an,
  a4 as rn,
  a5 as ln,
  a6 as cn,
  a7 as ss,
  a8 as un,
  a9 as dn,
  aa as hn,
  ab as mn,
  ac as fn,
  ad as js,
  ae as gn,
  af as Rt,
  ag as vn,
  ah as pn,
  ai as bn,
  aj as xn,
  ak as yn,
  al as wn,
  am as jn,
  an as Mn,
  ao as Nn,
  ap as Sn,
  aq as Tn,
  ar as kn,
  as as An,
  at as Cn,
  au as Ln,
  av as ns,
  aw as Fn,
  ax as Pn,
  ay as Rn,
  az as En,
  aA as Dn,
  aB as In,
  aC as zn,
  aD as _n,
  aE as On,
  aF as $n,
  aG as Hn,
} from "../recovered/site.jsx";
import {
  C as Bn,
  L as qn,
  a as Wn,
} from "../recovered/CrtMonitorChrome-DL2YV6Da.js";
import { S as Yn } from "../recovered/SectionDiscussion-xRr6b4-w.js";
import { H as Un } from "../recovered/HolographicPartnerCard-DJ3obwgb.js";
const Kn = `
attribute vec2 position;
void main(){gl_Position=vec4(position,0.0,1.0);}
`,
  Gn = `
#ifdef GL_ES
precision lowp float;
#endif
uniform vec2 uResolution;
uniform float uTime;
uniform float uHueShift;
uniform float uNoise;
uniform float uScan;
uniform float uScanFreq;
uniform float uWarp;
#define iTime uTime
#define iResolution uResolution

vec4 buf[8];
float rand(vec2 c){return fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);}

mat3 rgb2yiq=mat3(0.299,0.587,0.114,0.596,-0.274,-0.322,0.211,-0.523,0.312);
mat3 yiq2rgb=mat3(1.0,0.956,0.621,1.0,-0.272,-0.647,1.0,-1.106,1.703);

vec3 hueShiftRGB(vec3 col,float deg){
    vec3 yiq=rgb2yiq*col;
    float rad=radians(deg);
    float cosh=cos(rad),sinh=sin(rad);
    vec3 yiqShift=vec3(yiq.x,yiq.y*cosh-yiq.z*sinh,yiq.y*sinh+yiq.z*cosh);
    return clamp(yiq2rgb*yiqShift,0.0,1.0);
}

vec4 sigmoid(vec4 x){return 1./(1.+exp(-x));}

vec4 cppn_fn(vec2 coordinate,float in0,float in1,float in2){
    buf[6]=vec4(coordinate.x,coordinate.y,0.3948333106474662+in0,0.36+in1);
    buf[7]=vec4(0.14+in2,sqrt(coordinate.x*coordinate.x+coordinate.y*coordinate.y),0.,0.);
    buf[0]=mat4(vec4(6.5404263,-3.6126034,0.7590882,-1.13613),vec4(2.4582713,3.1660357,1.2219609,0.06276096),vec4(-5.478085,-6.159632,1.8701609,-4.7742867),vec4(6.039214,-5.542865,-0.90925294,3.251348))*buf[6]+mat4(vec4(0.8473259,-5.722911,3.975766,1.6522468),vec4(-0.24321538,0.5839259,-1.7661959,-5.350116),vec4(0.,0.,0.,0.),vec4(0.,0.,0.,0.))*buf[7]+vec4(0.21808943,1.1243913,-1.7969975,5.0294676);
    buf[1]=mat4(vec4(-3.3522482,-6.0612736,0.55641043,-4.4719114),vec4(0.8631464,1.7432913,5.643898,1.6106541),vec4(2.4941394,-3.5012043,1.7184316,6.357333),vec4(3.310376,8.209261,1.1355612,-1.165539))*buf[6]+mat4(vec4(5.24046,-13.034365,0.009859298,15.870829),vec4(2.987511,3.129433,-0.89023495,-1.6822904),vec4(0.,0.,0.,0.),vec4(0.,0.,0.,0.))*buf[7]+vec4(-5.9457836,-6.573602,-0.8812491,1.5436668);
    buf[0]=sigmoid(buf[0]);buf[1]=sigmoid(buf[1]);
    buf[2]=mat4(vec4(-15.219568,8.095543,-2.429353,-1.9381982),vec4(-5.951362,4.3115187,2.6393783,1.274315),vec4(-7.3145227,6.7297835,5.2473326,5.9411426),vec4(5.0796127,8.979051,-1.7278991,-1.158976))*buf[6]+mat4(vec4(-11.967154,-11.608155,6.1486754,11.237008),vec4(2.124141,-6.263192,-1.7050359,-0.7021966),vec4(0.,0.,0.,0.),vec4(0.,0.,0.,0.))*buf[7]+vec4(-4.17164,-3.2281182,-4.576417,-3.6401186);
    buf[3]=mat4(vec4(3.1832156,-13.738922,1.879223,3.233465),vec4(0.64300746,12.768129,1.9141049,0.50990224),vec4(-0.049295485,4.4807224,1.4733979,1.801449),vec4(5.0039253,13.000481,3.3991797,-4.5561905))*buf[6]+mat4(vec4(-0.1285731,7.720628,-3.1425676,4.742367),vec4(0.6393625,3.714393,-0.8108378,-0.39174938),vec4(0.,0.,0.,0.),vec4(0.,0.,0.,0.))*buf[7]+vec4(-1.1811101,-21.621881,0.7851888,1.2329718);
    buf[2]=sigmoid(buf[2]);buf[3]=sigmoid(buf[3]);
    buf[4]=mat4(vec4(5.214916,-7.183024,2.7228765,2.6592617),vec4(-5.601878,-25.3591,4.067988,0.4602802),vec4(-10.57759,24.286327,21.102104,37.546658),vec4(4.3024497,-1.9625226,2.3458803,-1.372816))*buf[0]+mat4(vec4(-17.6526,-10.507558,2.2587414,12.462782),vec4(6.265566,-502.75443,-12.642513,0.9112289),vec4(-10.983244,20.741234,-9.701768,-0.7635988),vec4(5.383626,1.4819539,-4.1911616,-4.8444734))*buf[1]+mat4(vec4(12.785233,-16.345072,-0.39901125,1.7955981),vec4(-30.48365,-1.8345358,1.4542528,-1.1118771),vec4(19.872723,-7.337935,-42.941723,-98.52709),vec4(8.337645,-2.7312303,-2.2927687,-36.142323))*buf[2]+mat4(vec4(-16.298317,3.5471997,-0.44300047,-9.444417),vec4(57.5077,-35.609753,16.163465,-4.1534753),vec4(-0.07470326,-3.8656476,-7.0901804,3.1523974),vec4(-12.559385,-7.077619,1.490437,-0.8211543))*buf[3]+vec4(-7.67914,15.927437,1.3207729,-1.6686112);
    buf[5]=mat4(vec4(-1.4109162,-0.372762,-3.770383,-21.367174),vec4(-6.2103205,-9.35908,0.92529047,8.82561),vec4(11.460242,-22.348068,13.625772,-18.693201),vec4(-0.3429052,-3.9905605,-2.4626114,-0.45033523))*buf[0]+mat4(vec4(7.3481627,-4.3661838,-6.3037653,-3.868115),vec4(1.5462853,6.5488915,1.9701879,-0.58291394),vec4(6.5858274,-2.2180402,3.7127688,-1.3730392),vec4(-5.7973905,10.134961,-2.3395722,-5.965605))*buf[1]+mat4(vec4(-2.5132585,-6.6685553,-1.4029363,-0.16285264),vec4(-0.37908727,0.53738135,4.389061,-1.3024765),vec4(-0.70647055,2.0111287,-5.1659346,-3.728635),vec4(-13.562562,10.487719,-0.9173751,-2.6487076))*buf[2]+mat4(vec4(-8.645013,6.5546675,-6.3944063,-5.5933375),vec4(-0.57783127,-1.077275,36.91025,5.736769),vec4(14.283112,3.7146652,7.1452246,-4.5958776),vec4(2.7192075,3.6021907,-4.366337,-2.3653464))*buf[3]+vec4(-5.9000807,-4.329569,1.2427121,8.59503);
    buf[4]=sigmoid(buf[4]);buf[5]=sigmoid(buf[5]);
    buf[6]=mat4(vec4(-1.61102,0.7970257,1.4675229,0.20917463),vec4(-28.793737,-7.1390953,1.5025433,4.656581),vec4(-10.94861,39.66238,0.74318546,-10.095605),vec4(-0.7229728,-1.5483948,0.7301322,2.1687684))*buf[0]+mat4(vec4(3.2547753,21.489103,-1.0194173,-3.3100595),vec4(-3.7316632,-3.3792162,-7.223193,-0.23685838),vec4(13.1804495,0.7916005,5.338587,5.687114),vec4(-4.167605,-17.798311,-6.815736,-1.6451967))*buf[1]+mat4(vec4(0.604885,-7.800309,-7.213122,-2.741014),vec4(-3.522382,-0.12359311,-0.5258442,0.43852118),vec4(9.6752825,-22.853785,2.062431,0.099892326),vec4(-4.3196306,-17.730087,2.5184598,5.30267))*buf[2]+mat4(vec4(-6.545563,-15.790176,-6.0438633,-5.415399),vec4(-43.591583,28.551912,-16.00161,18.84728),vec4(4.212382,8.394307,3.0958717,8.657522),vec4(-5.0237565,-4.450633,-4.4768,-5.5010443))*buf[3]+mat4(vec4(1.6985557,-67.05806,6.897715,1.9004834),vec4(1.8680354,2.3915145,2.5231109,4.081538),vec4(11.158006,1.7294737,2.0738268,7.386411),vec4(-4.256034,-306.24686,8.258898,-17.132736))*buf[4]+mat4(vec4(1.6889864,-4.5852966,3.8534803,-6.3482175),vec4(1.3543309,-1.2640043,9.932754,2.9079645),vec4(-5.2770967,0.07150358,-0.13962056,3.3269649),vec4(28.34703,-4.918278,6.1044083,4.085355))*buf[5]+vec4(6.6818056,12.522166,-3.7075126,-4.104386);
    buf[7]=mat4(vec4(-8.265602,-4.7027016,5.098234,0.7509808),vec4(8.6507845,-17.15949,16.51939,-8.884479),vec4(-4.036479,-2.3946867,-2.6055532,-1.9866527),vec4(-2.2167742,-1.8135649,-5.9759874,4.8846445))*buf[0]+mat4(vec4(6.7790847,3.5076547,-2.8191125,-2.7028968),vec4(-5.743024,-0.27844876,1.4958696,-5.0517144),vec4(13.122226,15.735168,-2.9397483,-4.101023),vec4(-14.375265,-5.030483,-6.2599335,2.9848232))*buf[1]+mat4(vec4(4.0950394,-0.94011575,-5.674733,4.755022),vec4(4.3809423,4.8310084,1.7425908,-3.437416),vec4(2.117492,0.16342592,-104.56341,16.949184),vec4(-5.22543,-2.994248,3.8350096,-1.9364246))*buf[2]+mat4(vec4(-5.900337,1.7946124,-13.604192,-3.8060522),vec4(6.6583457,31.911177,25.164474,91.81147),vec4(11.840538,4.1503043,-0.7314397,6.768467),vec4(-6.3967767,4.034772,6.1714606,-0.32874924))*buf[3]+mat4(vec4(3.4992442,-196.91893,-8.923708,2.8142626),vec4(3.4806502,-3.1846354,5.1725626,5.1804223),vec4(-2.4009497,15.585794,1.2863957,2.0252278),vec4(-71.25271,-62.441242,-8.138444,0.50670296))*buf[4]+mat4(vec4(-12.291733,-11.176166,-7.3474145,4.390294),vec4(10.805477,5.6337385,-0.9385842,-4.7348723),vec4(-12.869276,-7.039391,5.3029537,7.5436664),vec4(1.4593618,8.91898,3.5101583,5.840625))*buf[5]+vec4(2.2415268,-6.705987,-0.98861027,-2.117676);
    buf[6]=sigmoid(buf[6]);buf[7]=sigmoid(buf[7]);
    buf[0]=mat4(vec4(1.6794263,1.3817469,2.9625452,0.),vec4(-1.8834411,-1.4806935,-3.5924516,0.),vec4(-1.3279216,-1.0918057,-2.3124623,0.),vec4(0.2662234,0.23235129,0.44178495,0.))*buf[0]+mat4(vec4(-0.6299101,-0.5945583,-0.9125601,0.),vec4(0.17828953,0.18300213,0.18182953,0.),vec4(-2.96544,-2.5819945,-4.9001055,0.),vec4(1.4195864,1.1868085,2.5176322,0.))*buf[1]+mat4(vec4(-1.2584374,-1.0552157,-2.1688404,0.),vec4(-0.7200217,-0.52666044,-1.438251,0.),vec4(0.15345335,0.15196142,0.272854,0.),vec4(0.945728,0.8861938,1.2766753,0.))*buf[2]+mat4(vec4(-2.4218085,-1.968602,-4.35166,0.),vec4(-22.683098,-18.0544,-41.954372,0.),vec4(0.63792,0.5470648,1.1078634,0.),vec4(-1.5489894,-1.3075932,-2.6444845,0.))*buf[3]+mat4(vec4(-0.49252132,-0.39877754,-0.91366625,0.),vec4(0.95609266,0.7923952,1.640221,0.),vec4(0.30616966,0.15693925,0.8639857,0.),vec4(1.1825981,0.94504964,2.176963,0.))*buf[4]+mat4(vec4(0.35446745,0.3293795,0.59547555,0.),vec4(-0.58784515,-0.48177817,-1.0614829,0.),vec4(2.5271258,1.9991658,4.6846647,0.),vec4(0.13042648,0.08864098,0.30187556,0.))*buf[5]+mat4(vec4(-1.7718065,-1.4033192,-3.3355875,0.),vec4(3.1664357,2.638297,5.378702,0.),vec4(-3.1724713,-2.6107926,-5.549295,0.),vec4(-2.851368,-2.249092,-5.3013067,0.))*buf[6]+mat4(vec4(1.5203838,1.2212278,2.8404984,0.),vec4(1.5210563,1.2651345,2.683903,0.),vec4(2.9789467,2.4364579,5.2347264,0.),vec4(2.2270417,1.8825914,3.8028636,0.))*buf[7]+vec4(-1.5468478,-3.6171484,0.24762098,0.);
    buf[0]=sigmoid(buf[0]);
    return vec4(buf[0].x,buf[0].y,buf[0].z,1.);
}

void mainImage(out vec4 fragColor,in vec2 fragCoord){
    vec2 uv=fragCoord/uResolution.xy*2.-1.;
    uv.y*=-1.;
    uv+=uWarp*vec2(sin(uv.y*6.283+uTime*0.5),cos(uv.x*6.283+uTime*0.5))*0.05;
    fragColor=cppn_fn(uv,0.1*sin(0.3*uTime),0.1*sin(0.69*uTime),0.1*sin(0.44*uTime));
}

void main(){
    vec4 col;mainImage(col,gl_FragCoord.xy);
    col.rgb=hueShiftRGB(col.rgb,uHueShift);
    float scanline_val=sin(gl_FragCoord.y*uScanFreq)*0.5+0.5;
    col.rgb*=1.-(scanline_val*scanline_val)*uScan;
    col.rgb+=(rand(gl_FragCoord.xy+uTime)-0.5)*uNoise;
    gl_FragColor=vec4(clamp(col.rgb,0.0,1.0),1.0);
}
`;
function Ms({
  hueShift: s = 0,
  noiseIntensity: n = 0,
  scanlineIntensity: c = 0,
  speed: a = 0.5,
  scanlineFrequency: o = 0,
  warpAmount: u = 0,
  resolutionScale: d = 1,
}) {
  const t = React.useRef(null);
  return (
    React.useEffect(() => {
      const f = t.current,
        m = f.parentElement;
      let l = !1,
        g = () => {};
      return (
        Ts(
          async () => {
            const {
              Renderer: b,
              Program: p,
              Mesh: v,
              Triangle: i,
              Vec2: w,
            } = await import("../recovered/index-BT5qUmHl.js");
            return {
              Renderer: b,
              Program: p,
              Mesh: v,
              Triangle: i,
              Vec2: w,
            };
          },
          __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
        ).then(({ Renderer: b, Program: p, Mesh: v, Triangle: i, Vec2: w }) => {
          if (l) return;
          let U;
          try {
            U = new b({
              dpr: Math.min(window.devicePixelRatio, 2),
              canvas: f,
            });
          } catch {
            f.dataset.webglState = "unavailable";
            return;
          }
          const I = U.gl,
            G = new i(I),
            Z = new p(I, {
              vertex: Kn,
              fragment: Gn,
              uniforms: {
                uTime: {
                  value: 0,
                },
                uResolution: {
                  value: new w(),
                },
                uHueShift: {
                  value: s,
                },
                uNoise: {
                  value: n,
                },
                uScan: {
                  value: c,
                },
                uScanFreq: {
                  value: o,
                },
                uWarp: {
                  value: u,
                },
              },
            }),
            A = new v(I, {
              geometry: G,
              program: Z,
            }),
            S = () => {
              const W = m.clientWidth,
                ne = m.clientHeight;
              (U.setSize(W * d, ne * d),
                Z.uniforms.uResolution.value.set(W, ne));
            };
          (window.addEventListener("resize", S), S());
          const C = performance.now();
          let ee = 0,
            B = !1,
            q = !1,
            z = null;
          const we = () => {
              ((Z.uniforms.uTime.value = ((performance.now() - C) / 1e3) * a),
                (Z.uniforms.uHueShift.value = s),
                (Z.uniforms.uNoise.value = n),
                (Z.uniforms.uScan.value = c),
                (Z.uniforms.uScanFreq.value = o),
                (Z.uniforms.uWarp.value = u),
                U.render({
                  scene: A,
                }));
            },
            V = () => {
              if (!B || q) {
                ee = 0;
                return;
              }
              (we(), (ee = requestAnimationFrame(V)));
            },
            oe = () => {
              ee && (cancelAnimationFrame(ee), (ee = 0));
            },
            re = () => {
              ee || !B || q || V();
            },
            X = (W) => {
              ((B = W),
                (f.dataset.animationActive = B ? "true" : "false"),
                B ? re() : oe());
            },
            le = () => {
              const W = f.getBoundingClientRect(),
                ne =
                  window.innerHeight ||
                  document.documentElement.clientHeight ||
                  0,
                ue =
                  window.innerWidth ||
                  document.documentElement.clientWidth ||
                  0;
              return W.bottom > 0 && W.right > 0 && W.top < ne && W.left < ue;
            };
          (typeof window.IntersectionObserver == "function"
            ? ((z = new IntersectionObserver(
                (W) => {
                  X(W.some((ne) => ne.isIntersecting));
                },
                {
                  threshold: 0.01,
                },
              )),
              z.observe(f),
              X(le()))
            : X(!0),
            (g = () => {
              ((q = !0),
                oe(),
                z?.disconnect(),
                window.removeEventListener("resize", S));
            }));
        }),
        () => {
          ((l = !0), g());
        }
      );
    }, [s, n, c, a, o, u, d]),
    (<canvas ref={t} className="darkveil-canvas" />)
  );
}
const Xn = !0,
  Vn = "#030304";
function Et(s, n) {
  let c = Math.imul(s | 0, 374761393) ^ Math.imul(n | 0, 668265263);
  return (
    (c = Math.imul(c ^ (c >>> 13), 1274126177)),
    ((c ^ (c >>> 16)) >>> 0) / 4294967296
  );
}
function It(s, n) {
  const c = Math.floor(s),
    a = Math.floor(n),
    o = s - c,
    u = n - a,
    d = o * o * (3 - 2 * o),
    t = u * u * (3 - 2 * u),
    f = Et(c, a),
    m = Et(c + 1, a),
    l = Et(c, a + 1),
    g = Et(c + 1, a + 1);
  return f + (m - f) * d + (l - f) * t + (f - m - l + g) * d * t;
}
function Qn(s) {
  let n = s;
  return function () {
    ((n |= 0), (n = (n + 1831565813) | 0));
    let a = Math.imul(n ^ (n >>> 15), 1 | n);
    return (
      (a = (a + Math.imul(a ^ (a >>> 7), 61 | a)) ^ a),
      ((a ^ (a >>> 14)) >>> 0) / 4294967296
    );
  };
}
const Ht = (s, n, c) => {
    let a = (c - s) / (n - s);
    return ((a = a < 0 ? 0 : a > 1 ? 1 : a), a * a * (3 - 2 * a));
  },
  os = [
    [1.15, 4.3, 1.7, 2.15, 1.1, 1],
    [-1.95, 4.7, 1.85, 2.25, 0.8, 1.1],
    [-0.3, 5.55, 1.4, 1.9, 0.71, 1.15],
    [3.45, 5.05, 1.7, 2.1, 0.78, 1.1],
    [-4.15, 5.3, 1.75, 2.15, 0.68, 1.15],
    [6.1, 6.05, 2.05, 2.35, 0.66, 1.2],
    [-6.9, 6.25, 2.1, 2.35, 0.63, 1.2],
    [2.3, 7.55, 2.25, 2.65, 0.55, 1.3],
    [-2.7, 8.05, 2.35, 2.75, 0.5, 1.3],
    [8.8, 7.85, 2.55, 2.85, 0.51, 1.3],
    [-9.4, 8.4, 2.6, 2.9, 0.46, 1.35],
    [0.9, 10.1, 2.9, 3.1, 0.4, 1.4],
    [-6.2, 10.6, 3, 3.2, 0.36, 1.4],
    [7.4, 11, 3.1, 3.2, 0.34, 1.4],
  ];
function Zn(s, n) {
  let c = 0,
    a = 1,
    o = 1,
    u = 0;
  for (let d = 0; d < 5; d += 1) {
    const t = 1 - Math.abs(It(s * 0.94 * o + 13.7, n * 0.64 * o + 4.3) * 2 - 1);
    ((c += Math.pow(t, 1.25) * a), (u += a), (a *= 0.52), (o *= 2.03));
  }
  return c / u;
}
function as(s, n) {
  let c = 0;
  for (let m = 0; m < os.length; m += 1) {
    const l = os[m],
      g = (s - l[0]) / l[2],
      b = (n - l[1]) / l[3],
      p = g * g + b * b;
    p < 1 && (c += l[4] * Math.pow(1 - p, l[5]));
  }
  const a = Zn(s, n),
    o = Math.pow(a, 1.62),
    u = Ht(1.95, 3.9, n),
    d = 0.11 + 0.89 * Ht(1.8, 4.4, n);
  let t = c * (0.34 + 0.92 * o) * u + a * a * 0.26 * d;
  const f = 1 - Ht(1.75, 4.1, n);
  if (f > 0.001) {
    const m = It(s * 7.4 + 71.3, n * 4.6 + 17.1),
      l = It(s * 17 + 5.9, n * 11 + 44.2);
    t += (m * m * 0.03 + l * l * 0.011) * f;
  }
  return t * (1 - 0.16 * Ht(7.5, 13.5, n));
}
function Jn(s, n, c, a, o, u) {
  const t = a / 5;
  (s.beginPath(), s.moveTo(n, c));
  for (let f = 0; f < 5; f += 1) {
    const m = f / 5,
      l = (f + 1) / 5,
      g = o * (1 - m) + o * 0.12,
      b = o * (1 - l) + o * 0.12,
      p = c - t * f,
      v = c - t * l;
    (s.lineTo(n + g + u * (p - c), p),
      s.lineTo(n + b * 1.42 + u * ((p + v) / 2 - c), (p + v) / 2),
      s.lineTo(n + b + u * (v - c), v));
  }
  s.lineTo(n + u * -a, c - a);
  for (let f = 4; f >= 0; f -= 1) {
    const m = f / 5,
      l = (f + 1) / 5,
      g = o * (1 - m) + o * 0.12,
      b = o * (1 - l) + o * 0.12,
      p = c - t * f,
      v = c - t * l;
    (s.lineTo(n - b + u * (v - c), v),
      s.lineTo(n - b * 1.42 + u * ((p + v) / 2 - c), (p + v) / 2),
      s.lineTo(n - g + u * (p - c), p));
  }
  s.closePath();
}
function eo({ rootRef: s }) {
  const n = React.useRef(null),
    c = React.useRef(null);
  return (
    React.useEffect(() => {
      const a = s?.current,
        o = n.current,
        u = c.current;
      if (!a || !o || !u) return;
      const d = o.getContext("2d"),
        t = u.getContext("2d");
      if (!d || !t) return;
      const f = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        m = getComputedStyle(a).getPropertyValue("--fe-bg").trim() || Vn,
        l = {
          fov: 50,
          camY: 0.74,
          horizon: 0.575,
          zNear: 1.7,
          zFar: 12.5,
          zPow: 0.92,
          rows: 150,
          samp: 300,
          spanPad: 1.26,
          treeCount: 170,
        };
      let g = 1,
        b = 0,
        p = 0,
        v = 0,
        i = 0,
        w = 0,
        U = 0,
        I = 0,
        G = l.camY,
        Z = 0,
        A = l.camY,
        S = 1e3,
        C = 0,
        ee = 0,
        B = new Float32Array(1),
        q = new Float32Array(1),
        z = 1,
        we = NaN,
        V = NaN,
        oe = new Float32Array(l.samp),
        re = new Float32Array(l.samp),
        X = [];
      function le(E, P, ae, fe, be) {
        for (let Q = 0; Q < ae - 1; Q += 1) {
          let $ = E[Q] * 0.5,
            H = P[Q],
            ie = E[Q + 1] * 0.5,
            K = P[Q + 1];
          if (ie < $) {
            let he = $;
            (($ = ie), (ie = he), (he = H), (H = K), (K = he));
          }
          let J = Math.ceil($),
            xe = Math.floor(ie);
          if (xe < 0 || J >= z || xe < J) continue;
          (J < 0 && (J = 0), xe > z - 1 && (xe = z - 1));
          const Ke = ie - $,
            ft = K - H;
          if (Ke < 1e-6) {
            const he = H < K ? H : K;
            he < fe[J] && ((fe[J] = he), (q[J] = be));
            continue;
          }
          for (let he = J; he <= xe; he += 1) {
            const Be = H + ft * ((he - $) / Ke);
            Be < fe[he] && ((fe[he] = Be), (q[he] = be));
          }
        }
      }
      const W = (E) => {
        const P = (E * 0.5) | 0;
        return P < 0 || P >= z ? 1e9 : B[P];
      };
      function ne() {
        X = [];
        const E = Qn(20260731),
          P = l.zNear + 0.03,
          ae = l.zNear + 1.05,
          fe = 26,
          be = Math.ceil(l.treeCount / fe);
        for (let Q = 0; Q < fe; Q += 1) {
          const $ = P + (ae - P) * Math.pow(E(), 0.85),
            H = ((b * 0.5) / S) * $ * 1.35,
            ie = -H + E() * H * 2;
          for (let K = 0; K < be; K += 1) {
            const J = Math.max(P, $ + (E() - 0.5) * 0.22),
              xe = ie + (E() - 0.5) * 0.34 * J;
            X.push({
              x: xe,
              z: J,
              h: 0.052 + E() * 0.062,
              w: 0.015 + E() * 0.0115,
              lean: (E() - 0.5) * 0.09,
            });
          }
        }
        X.sort((Q, $) => $.z - Q.z);
      }
      const ue = 7,
        je = 0.2,
        ce = 0.055;
      let _e = null,
        ge = 0,
        He = 0,
        ve = 7;
      function Je() {
        ((ve = Math.max(4, Math.round(ue * g))),
          (ge = Math.ceil(v / ve) + 1),
          (He = Math.ceil(i / ve) + 1),
          (_e = new Float32Array(ge * He)));
        for (let E = 0; E < He; E += 1)
          for (let P = 0; P < ge; P += 1) {
            const ae = It(P * 0.115, E * 0.115),
              fe = It(P * 0.46 + 31.5, E * 0.46 + 9.1),
              be = Et(P + 977, E + 311);
            _e[E * ge + P] = 0.42 * ae + 0.24 * fe + 0.34 * be;
          }
      }
      function Ye() {
        g = Math.min(2, window.devicePixelRatio || 1);
        const E = a.getBoundingClientRect();
        ((w = Math.max(1, Math.round(E.width))),
          (U = Math.max(1, Math.round(E.height))));
        const P = Math.max(1, Math.round(o.getBoundingClientRect().height));
        ((b = Math.round(w * g)),
          (p = Math.round(P * g)),
          (o.width = b),
          (o.height = p),
          (v = Math.round(w * g)),
          (i = Math.round(U * g)),
          (u.width = v),
          (u.height = i),
          (S = (p * 0.5) / Math.tan((l.fov * Math.PI) / 360)),
          (C = b * 0.5),
          (ee = p * l.horizon),
          (l.rows = Math.max(58, Math.min(160, Math.round(p * 0.105)))),
          (l.samp = Math.max(140, Math.min(340, Math.round(b / 9.6)))),
          (l.treeCount = Math.max(60, Math.min(220, Math.round(w * 0.13)))),
          (oe = new Float32Array(l.samp)),
          (re = new Float32Array(l.samp)),
          (z = (b >> 1) + 1),
          (B = new Float32Array(z)),
          (q = new Float32Array(z)),
          (we = NaN),
          ne(),
          Je());
      }
      function te() {
        (d.setTransform(1, 0, 0, 1, 0, 0),
          d.clearRect(0, 0, b, p),
          B.fill(1e9),
          q.fill(0),
          (d.lineCap = "round"),
          (d.lineJoin = "round"),
          (d.lineWidth = Math.max(1, g * 0.8)));
        const E = l.rows,
          P = l.samp,
          ae = b * 0.5,
          fe = 1 / l.zNear,
          be = 1 / l.zFar;
        for (let $ = 0; $ < E; $ += 1) {
          const H = $ / (E - 1),
            ie = 1 / (fe + (be - fe) * Math.pow(H, l.zPow)),
            K = S / ie,
            J = (ae / S) * ie * l.spanPad,
            xe = I - J,
            Ke = (2 * J) / (P - 1);
          let ft = !1;
          for (let Te = 0; Te < P; Te += 1) {
            const Ae = xe + Ke * Te,
              De = as(Ae, ie),
              Xe = C + (Ae - I) * K,
              Ce = ee - (De - G) * K;
            ((oe[Te] = Xe), (re[Te] = Ce), Ce < p + 4 && (ft = !0));
          }
          if (!ft) {
            le(oe, re, P, B, 0);
            continue;
          }
          const he = Math.pow(
              Math.max(0, (l.zFar - ie) / (l.zFar - l.zNear)),
              0.9,
            ),
            Be = 0.05 + 0.5 * he;
          d.beginPath();
          let Ge = !1,
            kt = !1,
            At = 0,
            gt = 0;
          for (let Te = 0; Te < P; Te += 1) {
            const Ae = oe[Te],
              De = re[Te],
              Xe = De < W(Ae) - 0.5;
            if (Xe) {
              if (Ge) d.lineTo(Ae, De);
              else {
                if (Te > 0 && !kt) {
                  let Ce = At,
                    r = gt,
                    h = Ae,
                    j = De;
                  for (let x = 0; x < 3; x += 1) {
                    const y = (Ce + h) * 0.5,
                      M = (r + j) * 0.5;
                    M < W(y) - 0.5 ? ((h = y), (j = M)) : ((Ce = y), (r = M));
                  }
                  (d.moveTo(h, j), d.lineTo(Ae, De));
                } else d.moveTo(Ae, De);
                Ge = !0;
              }
            } else if (Ge) {
              let Ce = At,
                r = gt,
                h = Ae,
                j = De;
              for (let x = 0; x < 3; x += 1) {
                const y = (Ce + h) * 0.5,
                  M = (r + j) * 0.5;
                M < W(y) - 0.5 ? ((Ce = y), (r = M)) : ((h = y), (j = M));
              }
              (d.lineTo(Ce, r), (Ge = !1));
            }
            ((kt = Xe), (At = Ae), (gt = De));
          }
          ((d.strokeStyle = `rgba(236,234,228,${Be.toFixed(3)})`),
            d.stroke(),
            le(oe, re, P, B, he));
        }
        const Q = 7;
        d.lineWidth = Math.max(1, g * 0.85);
        for (let $ = 0; $ < Q; $ += 1) {
          d.beginPath();
          let H = !1;
          for (let K = 0; K < z; K += 1) {
            const J = B[K];
            if (J > p + 2) {
              H = !1;
              continue;
            }
            if (Math.min(Q - 1, ((1 - q[K]) * Q) | 0) !== $) {
              H = !1;
              continue;
            }
            H ? d.lineTo(K * 2, J) : (d.moveTo(K * 2, J), (H = !0));
          }
          const ie = 0.045 + 0.5 * Math.pow(1 - $ / (Q - 1), 1.35);
          ((d.strokeStyle = `rgba(236,234,228,${ie.toFixed(3)})`), d.stroke());
        }
        {
          ((d.lineWidth = Math.max(1, g * 0.55)), (d.fillStyle = m));
          for (let $ = 0; $ < X.length; $ += 1) {
            const H = X[$],
              ie = S / H.z,
              K = C + (H.x - I) * ie;
            if (K < -80 || K > b + 80) continue;
            const J = ee - (as(H.x, H.z) - G) * ie;
            if (J < W(K) - 3) continue;
            const xe = H.h * ie,
              Ke = H.w * ie;
            J - xe > p + 6 ||
              (Jn(d, K, J + xe * 0.05, xe, Ke, H.lean),
              d.fill(),
              (d.strokeStyle = `rgba(236,234,228,${(0.3 + 0.22 * Math.min(1, xe / 110)).toFixed(3)})`),
              d.stroke());
          }
        }
        ((d.globalCompositeOperation = "destination-over"),
          d.beginPath(),
          d.moveTo(-2, p + 2));
        for (let $ = 0; $ < z; $ += 1) {
          const H = B[$];
          d.lineTo($ * 2, H > p + 2 ? p + 2 : H);
        }
        (d.lineTo(b + 2, p + 2),
          d.closePath(),
          (d.fillStyle = m),
          d.fill(),
          (d.globalCompositeOperation = "source-over"));
      }
      function de(E) {
        if (
          (t.setTransform(1, 0, 0, 1, 0, 0),
          (t.globalCompositeOperation = "source-over"),
          (t.globalAlpha = 1),
          (t.fillStyle = m),
          t.fillRect(0, 0, v, i),
          E <= 0)
        )
          return;
        const P = E * (1 + je + ce);
        t.globalCompositeOperation = "destination-out";
        const ae = (P - je - ce) * v;
        ae > 0 && t.fillRect(0, 0, Math.min(v, ae), i);
        const fe = Math.max(0, Math.floor(ae / ve)),
          be = Math.min(ge - 1, Math.ceil((P * v) / ve));
        for (let Q = 0; Q < He; Q += 1) {
          const $ = Q * ge;
          for (let H = fe; H <= be; H += 1) {
            const ie = (H * ve + ve * 0.5) / v;
            let K = (P - je * _e[$ + H] - ie) / ce;
            K <= 0 ||
              (K > 1 ? (K = 1) : (K = Math.ceil(K * 3) / 3),
              (t.globalAlpha = K),
              t.fillRect(H * ve, Q * ve, ve + 0.5, ve + 0.5));
          }
        }
        ((t.globalAlpha = 1), (t.globalCompositeOperation = "source-over"));
      }
      const Oe = 2050;
      let Fe = 0,
        Ne = !1,
        pe = !1,
        Mt = !0,
        dt = !1,
        tt = 0,
        st = 0,
        Ue = 0;
      const nt = (E) => 1 - Math.pow(1 - E, 2.6),
        Pe = 6e3;
      let Nt = 0,
        ot = 1,
        at = 0;
      function St(E) {
        const P = tt ? Math.min(48, E - tt) : 16;
        if (((tt = E), dt)) {
          if (E - Ue >= 15.5) {
            ((Ue = E), (Nt += P));
            const ae = Nt > Pe ? 0 : 1;
            ((ot += (ae - ot) * 0.02), ot > 0.002 && (st += P * 16e-5));
            const fe = Math.sin(st) * 0.055 * ot,
              be = Math.cos(st * 0.73) * 0.014 * ot;
            ((I += (Z + fe - I) * 0.055), (G += (A + be - G) * 0.055));
            const Q = (l.zNear + l.zFar) * 0.4;
            (Math.abs(I - we) + Math.abs(G - V)) * (S / Q) < 0.3 ||
              ((we = I), (V = G), te());
          }
          if (Ne) {
            Fe += P;
            const ae = Math.min(1, Fe / Oe);
            (de(nt(ae)),
              ae >= 1 && ((Ne = !1), (pe = !0), (u.style.display = "none")));
          }
        }
        at = requestAnimationFrame(St);
      }
      function _t() {
        Mt &&
          ((Mt = !1),
          (pe = !1),
          (Ne = !0),
          (Fe = 0),
          (u.style.display = ""),
          de(0));
      }
      const Ot = (E) => {
        const P = (E.clientX / window.innerWidth) * 2 - 1,
          ae = (E.clientY / window.innerHeight) * 2 - 1;
        ((Z = -P * 0.34), (A = l.camY + ae * 0.052), (Nt = 0));
      };
      let Tt = 0;
      const $t = () => {
        (window.clearTimeout(Tt),
          (Tt = window.setTimeout(() => {
            (Ye(), te(), pe || de(Ne ? nt(Math.min(1, Fe / Oe)) : 0));
          }, 120)));
      };
      Ye();
      let ht = null,
        mt = null;
      return (
        f
          ? (te(), (u.style.display = "none"))
          : (window.addEventListener("pointermove", Ot, {
              passive: !0,
            }),
            de(0),
            te(),
            (ht = new IntersectionObserver(
              (E) => {
                for (const P of E)
                  ((dt = P.isIntersecting),
                    !P.isIntersecting &&
                      Xn &&
                      ((Mt = !0),
                      (Ne = !1),
                      (pe = !1),
                      (Fe = 0),
                      (u.style.display = ""),
                      de(0)));
              },
              {
                threshold: 0,
              },
            )),
            ht.observe(a),
            (mt = new IntersectionObserver(
              (E) => {
                for (const P of E) P.isIntersecting && _t();
              },
              {
                threshold: 0,
                rootMargin: "0px 0px -33% 0px",
              },
            )),
            mt.observe(a),
            (at = requestAnimationFrame(St))),
        window.addEventListener("resize", $t),
        () => {
          (window.clearTimeout(Tt),
            window.removeEventListener("resize", $t),
            window.removeEventListener("pointermove", Ot),
            at && cancelAnimationFrame(at),
            ht && ht.disconnect(),
            mt && mt.disconnect());
        }
      );
    }, [s]),
    jsxRuntime.jsxs(jsxRuntime.Fragment, {
      children: [
        <canvas
          ref={n}
          className="footer-engraved-terrain"
          aria-hidden="true"
        />,
        <canvas
          ref={c}
          className="footer-engraved-reveal"
          aria-hidden="true"
        />,
        <div className="footer-engraved-grain" aria-hidden="true" />,
      ],
    })
  );
}
const to = !0,
  so = "#030304";
function Dt(s, n) {
  let c = Math.imul(s | 0, 374761393) ^ Math.imul(n | 0, 668265263);
  return (
    (c = Math.imul(c ^ (c >>> 13), 1274126177)),
    ((c ^ (c >>> 16)) >>> 0) / 4294967296
  );
}
function We(s, n) {
  const c = Math.floor(s),
    a = Math.floor(n),
    o = s - c,
    u = n - a,
    d = o * o * (3 - 2 * o),
    t = u * u * (3 - 2 * u),
    f = Dt(c, a),
    m = Dt(c + 1, a),
    l = Dt(c, a + 1),
    g = Dt(c + 1, a + 1);
  return f + (m - f) * d + (l - f) * t + (f - m - l + g) * d * t;
}
function is(s) {
  let n = s;
  return function () {
    ((n |= 0), (n = (n + 1831565813) | 0));
    let a = Math.imul(n ^ (n >>> 15), 1 | n);
    return (
      (a = (a + Math.imul(a ^ (a >>> 7), 61 | a)) ^ a),
      ((a ^ (a >>> 14)) >>> 0) / 4294967296
    );
  };
}
const Le = (s, n, c) => {
  let a = (c - s) / (n - s);
  return ((a = a < 0 ? 0 : a > 1 ? 1 : a), a * a * (3 - 2 * a));
};
function Ns(s, n) {
  let c = 0,
    a = 1,
    o = 1,
    u = 0;
  for (let d = 0; d < 5; d += 1) {
    const t = 1 - Math.abs(We(s * 0.94 * o + 13.7, n * 0.64 * o + 4.3) * 2 - 1);
    ((c += Math.pow(t, 1.25) * a), (u += a), (a *= 0.52), (o *= 2.03));
  }
  return c / u;
}
function Vt(s, n, c) {
  const a = 1 - Le(1.7, 6.4, n);
  if (a <= 0.001) return 0;
  const o = We(s * 4.4 + c * 0.35, n * 1.35 + c + 2.1) - 0.5,
    u = We(s * 9.1 + c * 0.6, n * 2.6 + c * 1.7 + 8.7) - 0.5;
  return (o * 0.0034 + u * 0.0014) * a;
}
const rs = [
  [4.5, 5.4, 2, 2.2, 1.26, 1.05],
  [-4.6, 5.9, 2.1, 2.3, 1.12, 1.05],
  [8.6, 7, 2.5, 2.6, 0.96, 1.15],
  [-9.2, 7.4, 2.6, 2.7, 0.9, 1.15],
  [1.5, 9, 3, 3, 0.74, 1.25],
  [-2.4, 10.6, 3.2, 3.2, 0.64, 1.3],
  [12.6, 9.8, 3.2, 3.1, 0.68, 1.25],
  [-13.6, 10.2, 3.2, 3.1, 0.64, 1.25],
];
function zt(s) {
  const n = s - 1.7;
  return (
    0.9 * Math.sin(n * 0.62) +
    1.3 * (Math.sin(n * 0.26 + 0.35) - Math.sin(0.35))
  );
}
function Wt(s) {
  return 0.55 + 0.08 * (s - 1.7);
}
function Ss(s, n) {
  const c = Wt(n);
  return Le(c, c + 0.6, Math.abs(s - zt(n)));
}
function no(s, n, c) {
  const a = Ss(s, n);
  if (a <= 0.002) return Vt(s, n, c);
  let o = 0;
  for (let l = 0; l < rs.length; l += 1) {
    const g = rs[l],
      b = (s - g[0]) / g[2],
      p = (n - g[1]) / g[3],
      v = b * b + p * p;
    v < 1 && (o += g[4] * Math.pow(1 - v, g[5]));
  }
  const u = Ns(s, n),
    d = Le(2.5, 4.6, n),
    t = 0.1 + 0.9 * Le(2.2, 5.2, n);
  let f = o * (0.32 + 0.86 * Math.pow(u, 1.35)) * d + u * u * 0.22 * t;
  const m = 1 - Le(1.9, 4.4, n);
  if (m > 0.001) {
    const l = We(s * 6.8 + 21.7, n * 4.2 + 33.1),
      g = We(s * 15 + 8.9, n * 9.4 + 12.2);
    f += (l * l * 0.019 + g * g * 0.007) * m;
  }
  return (
    (f *= 1 - 0.15 * Le(8, 13.5, n)),
    (f += 0.13 * (1 - Le(1.7, 5.6, n))),
    f * a + Vt(s, n, c) * (1 - a)
  );
}
const ls = [
  [2.15, 5.7, 1.35, 1.6, 1.62, 3.1],
  [-4.5, 6.9, 1.6, 1.85, 1.34, 17.4],
  [7.2, 7.7, 1.8, 2.05, 1.06, 41.7],
  [-9.4, 8.5, 2, 2.25, 0.92, 8.9],
  [0.6, 9.9, 2.5, 2.65, 0.74, 26.3],
  [12.4, 9.6, 2.5, 2.65, 0.8, 55.2],
  [-14, 10.4, 2.6, 2.75, 0.68, 33.8],
];
function oo(s, n) {
  let c = 0;
  for (let a = 0; a < ls.length; a += 1) {
    const o = ls[a],
      u = (s - o[0]) / o[2],
      d = (n - o[1]) / o[3],
      t = u * u + d * d;
    if (t >= 1.5) continue;
    const f = Math.sqrt(t) + (We(s * 0.8 + o[5], n * 0.8 + o[5]) - 0.5) * 0.22;
    if (f >= 1) continue;
    const m =
      o[4] * (0.42 * (1 - Le(0.66, 1, f)) + 0.58 * (1 - Le(0.52, 0.66, f)));
    m > c && (c = m);
  }
  return c;
}
function ao(s, n) {
  const c = Math.sin(s * 0.3 + n * 0.1),
    a = Math.sin(s * 0.63 - n * 0.19 + 2.1);
  let o = 0.5 + 0.5 * (0.78 * c + 0.22 * a);
  o = Math.pow(o < 0 ? 0 : o, 2.1);
  let u = 0.3 * o + 0.075 * We(s * 0.12 + 4.2, n * 0.1 + 9.3);
  const d = oo(s, n) * Le(3.4, 4.9, n);
  d > u && (u = d);
  const t = 1 - Le(1.75, 4.4, n);
  return (t > 0.001 && (u += Math.sin(s * 7.6 + n * 1.7) * 0.0042 * t), u);
}
function Zt(s, n) {
  const a =
      Le(7.9, 9.25, n) * (0.3 + 0.12 * We(s * 0.55 + 11.3, n * 0.5 + 2.2)),
    o = Le(11.6, 14.2, n) * (0.26 + 0.62 * Ns(s * 0.62, n * 0.62));
  return a + o;
}
function io(s, n, c) {
  const a = Zt(s, n);
  return a > 0.03 ? a : a + Vt(s, n, c) * (1 - a / 0.03);
}
function ro(s, n, c, a, o, u) {
  const d = [];
  for (let t = 1; t < u; t += 1) {
    const f = a + (o - a) * (t / u);
    d.push([s + Math.cos(f) * c, n + Math.sin(f) * c]);
  }
  return d;
}
function Yt(s, n, c, a) {
  const o = s.length,
    u = [],
    d = [];
  for (let m = 0; m < o; m += 1) {
    const l = s[m],
      g = s[m > 0 ? m - 1 : 0],
      b = s[m < o - 1 ? m + 1 : o - 1];
    let p = b[0] - g[0],
      v = b[1] - g[1];
    const i = Math.hypot(p, v) || 1;
    ((p /= i),
      (v /= i),
      u.push([l[0] - v * n, l[1] + p * n]),
      d.push([l[0] + v * n, l[1] - p * n]));
  }
  const t = u.slice(),
    f = s[o - 1];
  if (a) {
    const m = Math.atan2(u[o - 1][1] - f[1], u[o - 1][0] - f[0]),
      l = Math.hypot(u[o - 1][0] - f[0], u[o - 1][1] - f[1]);
    t.push(...ro(f[0], f[1], l, m, m - Math.PI, 7));
  }
  for (let m = o - 1; m >= 0; m -= 1) t.push(d[m]);
  return (s[0], t);
}
function lo(s, n, c, a, o) {
  const d = c / 5,
    t = [[s, n]];
  for (let f = 0; f < 5; f += 1) {
    const m = f / 5,
      l = (f + 1) / 5,
      g = a * (1 - m) + a * 0.12,
      b = a * (1 - l) + a * 0.12,
      p = n - d * f,
      v = n - d * l;
    (t.push([s + g + o * (p - n), p]),
      t.push([s + b * 1.42 + o * ((p + v) / 2 - n), (p + v) / 2]),
      t.push([s + b + o * (v - n), v]));
  }
  t.push([s + o * -c, n - c]);
  for (let f = 4; f >= 0; f -= 1) {
    const m = f / 5,
      l = (f + 1) / 5,
      g = a * (1 - m) + a * 0.12,
      b = a * (1 - l) + a * 0.12,
      p = n - d * f,
      v = n - d * l;
    (t.push([s - b + o * (v - n), v]),
      t.push([s - b * 1.42 + o * ((p + v) / 2 - n), (p + v) / 2]),
      t.push([s - g + o * (p - n), p]));
  }
  return t;
}
function Ut(s, n, c, a, o) {
  const u = o.length,
    d = [];
  for (let t = 0; t < u; t += 1) {
    const f = (t / u) * Math.PI * 2;
    d.push([s + Math.cos(f) * c * o[t], n + Math.sin(f) * a * o[t]]);
  }
  return d;
}
function co(s, n, c, a, o) {
  const u = o.length,
    d = [];
  for (let t = 0; t < u; t += 1) {
    const f = Math.PI + (t / (u - 1)) * Math.PI;
    d.push([s + Math.cos(f) * c * o[t], n + Math.sin(f) * a * o[t]]);
  }
  return d;
}
function uo(s, n, c) {
  const a = [];
  for (let o = 0; o < 150; o += 1) {
    const u = 1.74 + Math.pow(s(), 0.7) * 3.8,
      d = s() < 0.5 ? -1 : 1,
      t = Wt(u) + 0.1 + Math.pow(s(), 1.5) * 3.2,
      f = zt(u) + d * t;
    if (Math.abs(f) > n(u) * 1.08) continue;
    const m = c(f, u);
    if (s() < 0.74) {
      a.push({
        kind: "fir",
        x: f,
        z: u,
        gy: m,
        h: 0.1 + s() * 0.13,
        w: 0.019 + s() * 0.015,
        lean: (s() - 0.5) * 0.09,
      });
      continue;
    }
    const l = [];
    for (let g = 0; g < 13; g += 1) l.push(0.8 + s() * 0.32);
    a.push({
      kind: "broadleaf",
      x: f,
      z: u,
      gy: m,
      h: 0.07 + s() * 0.07,
      r: 0.036 + s() * 0.03,
      lean: (s() - 0.5) * 0.11,
      wobble: l,
    });
  }
  return a;
}
function ho(s, n) {
  const c = [];
  for (let a = 0; a < 130; a += 1) {
    const o = 1.72 + Math.pow(s(), 0.55) * 5.4,
      u = Wt(o),
      d = zt(o) + (s() * 2 - 1) * u * 0.92;
    Math.abs(d) > n(o) * 1.02 ||
      c.push({
        x: d,
        z: o,
        w: 0.05 + Math.pow(s(), 1.6) * 0.26,
        a: 0.4 + s() * 0.5,
      });
  }
  return c;
}
function mo(s, n, c) {
  const a = [];
  for (let o = 0; o < 10; o += 1) {
    const u = 1.82 + Math.pow(s(), 0.68) * 2.9,
      d = (s() * 2 - 1) * n(u) * 0.93,
      t = 0.23 + s() * 0.19,
      f = [],
      m = s() < 0.24 ? 0 : s() < 0.62 ? 1 : 2;
    for (let l = 0; l < m; l += 1)
      f.push({
        side: s() < 0.5 ? -1 : 1,
        at: 0.34 + s() * 0.26,
        reach: 1.9 + s() * 1.5,
        rise: 0.3 + s() * 0.26,
      });
    a.push({
      kind: "saguaro",
      x: d,
      z: u,
      gy: c(d, u),
      h: t,
      w: 0.028 + s() * 0.014,
      arms: f,
    });
  }
  for (let o = 0; o < 22; o += 1) {
    const u = 1.76 + Math.pow(s(), 0.8) * 2.2,
      d = (s() * 2 - 1) * n(u) * 0.97,
      t = [];
    for (let f = 0; f < 9; f += 1) t.push(0.72 + s() * 0.5);
    a.push({
      kind: "boulder",
      x: d,
      z: u,
      gy: c(d, u),
      r: 0.018 + Math.pow(s(), 1.7) * 0.05,
      squash: 0.5 + s() * 0.35,
      wobble: t,
    });
  }
  for (let o = 0; o < 30; o += 1) {
    const u = 1.76 + Math.pow(s(), 0.85) * 2.4,
      d = (s() * 2 - 1) * n(u) * 0.99,
      t = [],
      f = 4 + ((s() * 4) | 0);
    for (let m = 0; m < f; m += 1)
      t.push({
        spread: (s() * 2 - 1) * 0.026,
        h: 0.012 + s() * 0.022,
      });
    a.push({
      kind: "scrub",
      x: d,
      z: u,
      gy: c(d, u),
      blades: t,
    });
  }
  return a;
}
const qt = {
  z: 3.6,
  deckY: 0.28,
  deckDepth: 0.075,
  deckSpan: 16,
  trussStep: 0.46,
  towerX: 2.55,
  towerTop: 1.98,
  legHalf: 0.12,
  legWidth: 0.078,
  anchorX: 7,
  anchorY: 0.56,
  sag: 0.34,
  hangerStep: 0.19,
  lampStep: 0.62,
};
function fo(s, n, c) {
  const a = [
      {
        kind: "bridge",
        z: qt.z,
      },
    ],
    o = 28;
  for (let u = 0; u < o; u += 1) {
    const t = -13.6 + (u / (o - 1)) * 27.2 + (s() - 0.5) * 0.95,
      f = 9.15 + s() * 3.15,
      l =
        (0.34 + 1.85 * Math.exp(-Math.pow(t / 6.4, 2)) * (0.4 + 0.8 * s())) *
        (0.78 + 0.44 * s()),
      g = 0.4 + s() * 0.7,
      b = 0.45 + s() * 0.75,
      p = c(t, f),
      v = t > 0,
      i = Math.max(2, Math.round(g / 0.088)),
      w = Math.max(3, Math.round(l / 0.072)),
      U = [],
      I = f - b / 2,
      G = v ? t - g / 2 : t + g / 2;
    for (let A = 0; A < w; A += 1)
      for (let S = 0; S < i; S += 1)
        s() > 0.34 ||
          U.push({
            x: t - g / 2 + ((S + 0.5) * g) / i,
            y: p + ((A + 0.6) * l) / w,
            z: I,
            w: (g / i) * 0.46,
            h: (l / w) * 0.4,
          });
    const Z = Math.max(2, Math.round(b / 0.11));
    for (let A = 0; A < w; A += 1)
      for (let S = 0; S < Z; S += 1)
        s() > 0.2 ||
          U.push({
            x: G,
            y: p + ((A + 0.6) * l) / w,
            z: I + ((S + 0.5) * b) / Z,
            w: (b / Z) * 0.42,
            h: (l / w) * 0.4,
          });
    a.push({
      kind: "building",
      x: t,
      z: f,
      gy: p,
      w: g,
      d: b,
      h: l,
      rightOfCentre: v,
      windows: U,
      mast: l > 1.15 && s() < 0.7 ? 0.1 + s() * 0.16 : 0,
      setback: l > 0.95 && s() < 0.45,
    });
  }
  return (a.sort((u, d) => u.z - d.z), a);
}
function go(s, n) {
  const c = [];
  for (let a = 0; a < 150; a += 1) {
    const o = 1.72 + Math.pow(s(), 0.5) * 5.9,
      u = (s() * 2 - 1) * n(o) * 1.02;
    Zt(u, o) > 0.01 ||
      c.push({
        x: u,
        z: o,
        w: 0.06 + Math.pow(s(), 1.5) * 0.34,
        a: 0.38 + s() * 0.5,
      });
  }
  return c;
}
const cs = {
  river: {
    seed: 20260812,
    ink: "222,232,238",
    camera: {
      camY: 0.72,
      zFar: 12.5,
    },
    height: no,
    isWater: (s, n) => (Ss(s, n) < 0.12 ? 1 : 0),
    animated: !0,
    buildProps: uo,
    buildGlints: ho,
    waterPitch: 4,
    shoreline: (s, n) => zt(s) + n * (Wt(s) + 0.13),
    reflection: "channel",
  },
  desert: {
    seed: 20260813,
    ink: "244,230,204",
    camera: {
      camY: 0.78,
      zFar: 12.5,
    },
    height: ao,
    isWater: null,
    animated: !1,
    buildProps: mo,
    buildGlints: null,
    waterPitch: 1,
    reflection: null,
  },
  "bridge-city": {
    seed: 20260814,
    ink: "226,234,244",
    camera: {
      camY: 0.74,
      zFar: 14.5,
    },
    height: io,
    isWater: (s, n) => (Zt(s, n) < 0.015 ? 1 : 0),
    animated: !0,
    buildProps: fo,
    buildGlints: go,
    waterPitch: 2,
    reflection: "skyline",
  },
};
function vo({ rootRef: s, scene: n = "river" }) {
  const c = React.useRef(null),
    a = React.useRef(null);
  return (
    React.useEffect(() => {
      const o = s?.current,
        u = c.current,
        d = a.current;
      if (!o || !u || !d) return;
      const t = u.getContext("2d"),
        f = d.getContext("2d");
      if (!t || !f) return;
      const m = cs[n] || cs.river,
        l = m.ink,
        g = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        b = getComputedStyle(o).getPropertyValue("--fe-bg").trim() || so,
        p = {
          fov: 50,
          camY: 0.74,
          horizon: 0.575,
          zNear: 1.7,
          zFar: 12.5,
          zPow: 0.92,
          rows: 150,
          samp: 300,
          spanPad: 1.26,
          ...m.camera,
        };
      let v = 1,
        i = 0,
        w = 0,
        U = 0,
        I = 0,
        G = 0,
        Z = 0,
        A = 0,
        S = p.camY,
        C = 0,
        ee = p.camY,
        B = 1e3,
        q = 0,
        z = 0,
        we = 0,
        V = new Float32Array(1),
        oe = new Float32Array(1),
        re = new Uint8Array(1),
        X = 1,
        le = NaN,
        W = NaN,
        ne = new Float32Array(p.samp),
        ue = new Float32Array(p.samp),
        je = new Uint8Array(p.samp),
        ce = [],
        _e = [],
        ge = null;
      const He = (r) => ((i * 0.5) / B) * r;
      function ve(r, h, j, x, y) {
        for (let M = 0; M < j - 1; M += 1) {
          let N = r[M] * 0.5,
            T = h[M],
            D = r[M + 1] * 0.5,
            R = h[M + 1],
            L = y ? y[M] : 0;
          if (D < N) {
            let Y = N;
            ((N = D), (D = Y), (Y = T), (T = R), (R = Y), y && (L = y[M + 1]));
          }
          let _ = Math.ceil(N),
            O = Math.floor(D);
          if (O < 0 || _ >= X || O < _) continue;
          (_ < 0 && (_ = 0), O > X - 1 && (O = X - 1));
          const F = D - N,
            se = R - T;
          if (F < 1e-6) {
            const Y = T < R ? T : R;
            Y < V[_] && ((V[_] = Y), (oe[_] = x), (re[_] = L));
            continue;
          }
          for (let Y = _; Y <= O; Y += 1) {
            const Se = T + se * ((Y - N) / F);
            Se < V[Y] && ((V[Y] = Se), (oe[Y] = x), (re[Y] = L));
          }
        }
      }
      const Je = new Float32Array(2),
        Ye = new Float32Array(2);
      function te(r, h) {
        for (let j = 0; j < r.length - 1; j += 1)
          ((Je[0] = r[j][0]),
            (Ye[0] = r[j][1]),
            (Je[1] = r[j + 1][0]),
            (Ye[1] = r[j + 1][1]),
            ve(Je, Ye, 2, h, null));
      }
      const de = (r) => {
        const h = (r * 0.5) | 0;
        return h < 0 || h >= X ? 1e9 : V[h];
      };
      function Oe(r, h, j = V) {
        const x = Math.max(0, Math.floor(r / 2) - 1),
          y = Math.min(X - 1, Math.ceil(h / 2) + 1);
        (t.save(), t.beginPath(), t.moveTo(x * 2, -w), t.lineTo(y * 2, -w));
        for (let M = y; M >= x; M -= 1) {
          const N = j[M];
          t.lineTo(M * 2, N > w + 4 ? w + 4 : N);
        }
        (t.closePath(), t.clip());
      }
      function Fe(r, h) {
        (t.beginPath(), t.moveTo(r[0][0], r[0][1]));
        for (let j = 1; j < r.length; j += 1) t.lineTo(r[j][0], r[j][1]);
        h && t.closePath();
      }
      function Ne(r, h) {
        (Fe(r, !0),
          (t.fillStyle = b),
          t.fill(),
          (t.strokeStyle = `rgba(${l},${h.toFixed(3)})`),
          t.stroke());
      }
      function pe(r, h, j) {
        ((t.lineWidth = j),
          Fe(r, !1),
          (t.strokeStyle = `rgba(${l},${h.toFixed(3)})`),
          t.stroke());
      }
      const Mt = 7,
        dt = 0.2,
        tt = 0.055;
      let st = null,
        Ue = 0,
        nt = 0,
        Pe = 7;
      function Nt() {
        ((Pe = Math.max(4, Math.round(Mt * v))),
          (Ue = Math.ceil(U / Pe) + 1),
          (nt = Math.ceil(I / Pe) + 1),
          (st = new Float32Array(Ue * nt)));
        for (let r = 0; r < nt; r += 1)
          for (let h = 0; h < Ue; h += 1) {
            const j = We(h * 0.115, r * 0.115),
              x = We(h * 0.46 + 31.5, r * 0.46 + 9.1),
              y = Dt(h + 977, r + 311);
            st[r * Ue + h] = 0.42 * j + 0.24 * x + 0.34 * y;
          }
      }
      function ot() {
        const r = is(m.seed);
        ((ce = m.buildProps(r, He, (h, j) => m.height(h, j, 0))),
          ce.sort((h, j) => h.z - j.z),
          (_e = m.buildGlints ? m.buildGlints(is(m.seed + 7), He) : []));
      }
      function at() {
        v = Math.min(2, window.devicePixelRatio || 1);
        const r = o.getBoundingClientRect();
        ((G = Math.max(1, Math.round(r.width))),
          (Z = Math.max(1, Math.round(r.height))));
        const h = Math.max(1, Math.round(u.getBoundingClientRect().height));
        ((i = Math.round(G * v)),
          (w = Math.round(h * v)),
          (u.width = i),
          (u.height = w),
          (U = Math.round(G * v)),
          (I = Math.round(Z * v)),
          (d.width = U),
          (d.height = I),
          (B = (w * 0.5) / Math.tan((p.fov * Math.PI) / 360)),
          (q = i * 0.5),
          (z = w * p.horizon),
          (p.rows = Math.max(58, Math.min(160, Math.round(w * 0.105)))),
          (p.samp = Math.max(140, Math.min(340, Math.round(i / 9.6)))),
          (ne = new Float32Array(p.samp)),
          (ue = new Float32Array(p.samp)),
          (je = new Uint8Array(p.samp)),
          (X = (i >> 1) + 1),
          (V = new Float32Array(X)),
          (oe = new Float32Array(X)),
          (re = new Uint8Array(X)),
          (le = NaN),
          ot(),
          Nt());
      }
      function St(r, h) {
        const j = B / r.z,
          x = q + (r.x - A) * j,
          y = z - (r.gy - S) * j;
        if (r.kind === "fir") {
          if (x < -90 || x > i + 90 || y < de(x) - 3) return;
          const M = r.h * j,
            N = r.w * j;
          if (M < 2 || y - M > w + 6) return;
          const T = lo(x, y + M * 0.05, M, N, r.lean);
          ((t.lineWidth = Math.max(1, v * 0.55)),
            Ne(T, 0.36 + 0.26 * Math.min(1, M / 110)),
            te(T, h));
          return;
        }
        if (r.kind === "broadleaf") {
          if (x < -110 || x > i + 110 || y < de(x) - 3) return;
          const M = r.h * j,
            N = r.r * j;
          if (N < 1.6 || y - M - N > w + 6) return;
          const T = x + r.lean * M,
            D = y - M;
          ((t.lineWidth = Math.max(1, v * 0.5)),
            Ne(
              Yt(
                [
                  [x, y + N * 0.06],
                  [T, D],
                ],
                Math.max(0.7, N * 0.14),
                !1,
                !1,
              ),
              0.3,
            ));
          const R = Ut(T, D, N, N * 0.86, r.wobble);
          (Ne(R, 0.38 + 0.26 * Math.min(1, N / 40)),
            N > 7 &&
              (pe(
                Ut(T, D + N * 0.16, N * 0.6, N * 0.42, r.wobble).slice(1, 7),
                0.2,
                Math.max(1, v * 0.4),
              ),
              pe(
                Ut(T, D - N * 0.2, N * 0.44, N * 0.3, r.wobble).slice(1, 7),
                0.16,
                Math.max(1, v * 0.4),
              )),
            te(R, h));
          return;
        }
        if (r.kind === "saguaro") {
          if (x < -140 || x > i + 140 || y < de(x) - 3) return;
          const M = r.h * j,
            N = Math.max(1, r.w * j);
          if (M < 4 || y - M > w + 6) return;
          const T = 0.34 + 0.24 * Math.min(1, M / 150),
            D = [];
          for (let R = 0; R < r.arms.length; R += 1) {
            const L = r.arms[R],
              _ = y - L.at * M,
              O = x + L.side * N * 0.5,
              F = x + L.side * L.reach * N;
            D.push(
              Yt(
                [
                  [O, _],
                  [O + (F - O) * 0.6, _ + N * 0.12],
                  [F, _ - L.rise * M * 0.28],
                  [F, _ - L.rise * M],
                ],
                N * 0.7,
                !1,
                !0,
              ),
            );
          }
          (D.push(
            Yt(
              [
                [x, y],
                [x, y - M * 0.5],
                [x, y - M],
              ],
              N,
              !1,
              !0,
            ),
          ),
            (t.lineWidth = Math.max(1, v * 0.55)));
          for (let R = 0; R < D.length; R += 1) Ne(D[R], T);
          N > 2.4 &&
            (pe(
              [
                [x - N * 0.42, y],
                [x - N * 0.42, y - M * 0.9],
              ],
              T * 0.45,
              Math.max(1, v * 0.4),
            ),
            pe(
              [
                [x + N * 0.42, y],
                [x + N * 0.42, y - M * 0.9],
              ],
              T * 0.45,
              Math.max(1, v * 0.4),
            ));
          for (let R = 0; R < D.length; R += 1) te(D[R], h);
          return;
        }
        if (r.kind === "boulder") {
          if (x < -80 || x > i + 80 || y < de(x) - 3) return;
          const M = r.r * j;
          if (M < 1.4 || y - M > w + 6) return;
          const N = co(x, y, M, M * r.squash, r.wobble);
          ((t.lineWidth = Math.max(1, v * 0.5)),
            Ne(N, 0.26 + 0.2 * Math.min(1, M / 60)),
            te(N, h));
          return;
        }
        if (r.kind === "scrub") {
          if (x < -60 || x > i + 60 || y < de(x) - 3 || y > w + 8) return;
          for (let M = 0; M < r.blades.length; M += 1) {
            const N = r.blades[M],
              T = N.h * j;
            if (T < 1.2) continue;
            const D = N.spread * j;
            pe(
              [
                [x, y],
                [x + D * 0.55, y - T * 0.6],
                [x + D, y - T],
              ],
              0.22,
              Math.max(1, v * 0.42),
            );
          }
          return;
        }
        if (r.kind === "building") {
          const M = r.z - r.d / 2,
            N = r.z + r.d / 2,
            T = r.x - r.w / 2,
            D = r.x + r.w / 2,
            R = r.gy + r.h,
            L = B / M,
            _ = B / N,
            O = [q + (T - A) * L, z - (r.gy - S) * L],
            F = [q + (D - A) * L, z - (r.gy - S) * L],
            se = [q + (D - A) * L, z - (R - S) * L],
            Y = [q + (T - A) * L, z - (R - S) * L],
            Se = r.rightOfCentre ? T : D,
            Ie = r.rightOfCentre ? O : F,
            ze = r.rightOfCentre ? Y : se,
            Ve = [q + (Se - A) * _, z - (r.gy - S) * _],
            et = [q + (Se - A) * _, z - (R - S) * _],
            Ct = Math.min(O[0], F[0], Ve[0]) - 6,
            Lt = Math.max(O[0], F[0], Ve[0]) + 6;
          if (Lt < -20 || Ct > i + 20 || Y[1] > w + 8) return;
          if (
            (Oe(Ct, Lt),
            (t.lineWidth = Math.max(1, v * 0.5)),
            Ne([Ie, Ve, et, ze], 0.15 + 0.12 * h),
            Ne([O, F, se, Y], 0.3 + 0.22 * h),
            r.setback)
          ) {
            const Re = z - (R + 0.06 - S) * L;
            pe(
              [
                [O[0] + (F[0] - O[0]) * 0.28, Y[1]],
                [O[0] + (F[0] - O[0]) * 0.28, Re],
                [O[0] + (F[0] - O[0]) * 0.72, Re],
                [O[0] + (F[0] - O[0]) * 0.72, se[1]],
              ],
              0.28,
              Math.max(1, v * 0.45),
            );
          }
          t.fillStyle = `rgba(${l},${(0.36 + 0.3 * h).toFixed(3)})`;
          for (let Re = 0; Re < r.windows.length; Re += 1) {
            const Qe = r.windows[Re],
              me = B / Qe.z,
              ke = Qe.w * me,
              Ee = Qe.h * me;
            ke < 0.55 ||
              Ee < 0.55 ||
              t.fillRect(
                q + (Qe.x - A) * me - ke / 2,
                z - (Qe.y - S) * me - Ee / 2,
                ke,
                Ee,
              );
          }
          if (r.mast) {
            const Re = q + (r.x - A) * L;
            pe(
              [
                [Re, Y[1]],
                [Re, z - (R + r.mast - S) * L],
              ],
              0.3,
              Math.max(1, v * 0.45),
            );
          }
          (t.restore(), te([Y, se], h), te([et, ze], h));
          return;
        }
        r.kind === "bridge" && Ot(h);
      }
      function _t(r) {
        const h = qt,
          j = Math.abs(r),
          x = h.deckY + h.deckDepth;
        if (j <= h.towerX) {
          const M = x + h.sag;
          return M + (h.towerTop - M) * Math.pow(j / h.towerX, 2);
        }
        const y = (j - h.anchorX) / (h.towerX - h.anchorX);
        return (
          h.anchorY + (h.towerTop - h.anchorY) * Math.pow(y < 0 ? 0 : y, 2)
        );
      }
      function Ot(r) {
        const h = qt,
          j = B / h.z,
          x = (F) => q + (F - A) * j,
          y = (F) => z - (F - S) * j,
          M = y(h.deckY + h.deckDepth),
          N = y(h.deckY),
          T = x(-16),
          D = x(h.deckSpan);
        if (M > w + 8) return;
        ((ge = V.slice()),
          Oe(-8, i + 8),
          (t.lineWidth = Math.max(1, v * 0.6)),
          Ne(
            [
              [T, M],
              [D, M],
              [D, N],
              [T, N],
            ],
            0.38,
          ));
        const R = y(h.deckY - 0.062);
        ((t.lineWidth = Math.max(1, v * 0.4)),
          pe(
            [
              [T, R],
              [D, R],
            ],
            0.2,
            Math.max(1, v * 0.4),
          ));
        let L = !0;
        for (let F = -16; F < h.deckSpan; F += h.trussStep) {
          const se = x(F),
            Y = x(F + h.trussStep);
          Y < -6 ||
            se > i + 6 ||
            (pe(
              L
                ? [
                    [se, R],
                    [Y, N],
                  ]
                : [
                    [se, N],
                    [Y, R],
                  ],
              0.14,
              Math.max(1, v * 0.35),
            ),
            (L = !L));
        }
        const _ = y(h.deckY + h.deckDepth + 0.03);
        t.lineWidth = Math.max(1, v * 0.4);
        for (let F = -16; F < h.deckSpan; F += h.lampStep) {
          const se = x(F);
          se < -6 ||
            se > i + 6 ||
            (pe(
              [
                [se, M],
                [se, _],
              ],
              0.3,
              Math.max(1, v * 0.4),
            ),
            (t.fillStyle = `rgba(${l},0.55)`),
            t.fillRect(
              se - Math.max(0.8, v * 0.8),
              _ - Math.max(0.8, v * 0.8),
              Math.max(1.6, v * 1.6),
              Math.max(1.6, v * 1.6),
            ));
        }
        pe(
          [
            [T, _],
            [D, _],
          ],
          0.2,
          Math.max(1, v * 0.4),
        );
        const O = [];
        t.lineWidth = Math.max(1, v * 0.55);
        for (let F = -1; F <= 1; F += 2) {
          const se = F * h.towerX,
            Y = [se - h.legHalf, se + h.legHalf];
          for (let Se = 0; Se < 2; Se += 1) {
            const Ie = Y[Se] - h.legWidth / 2,
              ze = Y[Se] + h.legWidth / 2,
              Ve = [
                [x(Ie), y(h.deckY - 0.34)],
                [x(ze), y(h.deckY - 0.34)],
                [x(ze), y(h.towerTop)],
                [x(Ie), y(h.towerTop)],
              ];
            (Ne(Ve, 0.4), O.push([Ve[3], Ve[2]]));
          }
          for (let Se = 0; Se < 2; Se += 1) {
            const Ie =
                Se === 0
                  ? h.towerTop - 0.07
                  : h.deckY + (h.towerTop - h.deckY) * 0.58,
              ze = [
                [x(Y[0]), y(Ie)],
                [x(Y[1]), y(Ie)],
                [x(Y[1]), y(Ie - 0.055)],
                [x(Y[0]), y(Ie - 0.055)],
              ];
            (Ne(ze, 0.36), O.push([ze[0], ze[1]]));
          }
        }
        (t.restore(),
          te(
            [
              [T, M],
              [D, M],
            ],
            r,
          ));
        for (let F = 0; F < O.length; F += 1) te(O[F], r);
      }
      function Tt() {
        if (!ge) return;
        const r = qt,
          h = B / r.z,
          j = (N) => q + (N - A) * h,
          x = (N) => z - (N - S) * h,
          y = x(r.deckY + r.deckDepth);
        Oe(-8, i + 8, ge);
        const M = [];
        for (let N = 0; N <= 120; N += 1) {
          const T = -7 + (N / 120) * r.anchorX * 2;
          M.push([j(T), x(_t(T))]);
        }
        pe(M, 0.42, Math.max(1, v * 0.6));
        for (let N = -7 + r.hangerStep; N < r.anchorX; N += r.hangerStep) {
          if (Math.abs(Math.abs(N) - r.towerX) < r.legHalf * 1.6) continue;
          const T = x(_t(N));
          T > y - 2 ||
            pe(
              [
                [j(N), T],
                [j(N), y],
              ],
              0.24,
              Math.max(1, v * 0.4),
            );
        }
        t.restore();
      }
      function $t() {
        if (!m.reflection) return [];
        let r = 1e9;
        for (let j = 0; j < X; j += 1) re[j] && V[j] < r && (r = V[j]);
        if (r > w) return [];
        if (m.reflection === "channel") {
          const j = B / 4.2;
          return [
            {
              x: q + (zt(4.2) - A) * j,
              w: i * 0.6,
              top: r,
              a: 0.12,
            },
          ];
        }
        const h = [];
        for (let j = 0; j < ce.length; j += 1) {
          const x = ce[j];
          if (x.kind !== "building" || x.h < 0.8) continue;
          const y = B / x.z;
          h.push({
            x: q + (x.x - A) * y,
            w: Math.max(26, x.w * y * 2.6),
            top: r,
            a: 0.07 + 0.08 * Math.min(1, x.h / 1.8),
          });
        }
        return h;
      }
      function ht() {
        const r = $t();
        if (!r.length) return;
        t.globalCompositeOperation = "lighter";
        const h = z + w * 0.05,
          j = z + w * 0.2;
        for (let x = 0; x < r.length; x += 1) {
          const y = r[x],
            M = Math.max(24, w - y.top),
            N = t.createLinearGradient(0, y.top, 0, y.top + M);
          (N.addColorStop(0, `rgba(${l},0)`),
            N.addColorStop(0.16, `rgba(${l},${y.a.toFixed(3)})`),
            N.addColorStop(0.5, `rgba(${l},${(y.a * 0.36).toFixed(3)})`),
            N.addColorStop(1, `rgba(${l},0)`),
            (t.fillStyle = N));
          const T = y.w * 0.5,
            D = Math.max(0, Math.floor((y.x - T) / 2)),
            R = Math.min(X - 1, Math.ceil((y.x + T) / 2));
          for (let L = D; L <= R; L += 1) {
            if (!re[L]) continue;
            const _ = V[L];
            if (_ > w) continue;
            const O = (L * 2 - y.x) / T;
            ((t.globalAlpha = Math.max(0, 1 - O * O) * Le(h, j, _)),
              t.fillRect(L * 2, _, 2, w - _));
          }
          t.globalAlpha = 1;
        }
        t.globalCompositeOperation = "source-over";
      }
      function mt() {
        if (m.shoreline) {
          ((t.lineWidth = Math.max(1, v * 0.95)),
            (t.strokeStyle = `rgba(${l},0.62)`));
          for (let r = -1; r <= 1; r += 2) {
            t.beginPath();
            let h = !1;
            for (let j = 0; j <= 110; j += 1) {
              const x = p.zNear + (p.zFar - p.zNear) * Math.pow(j / 110, 1.7),
                y = m.shoreline(x, r),
                M = B / x,
                N = q + (y - A) * M,
                T = z - (m.height(y, x, we) - S) * M;
              if (N < -40 || N > i + 40 || T > w + 6 || T > de(N) + 3) {
                h = !1;
                continue;
              }
              h ? t.lineTo(N, T) : (t.moveTo(N, T), (h = !0));
            }
            t.stroke();
          }
        }
      }
      function E() {
        if (_e.length) {
          t.lineWidth = Math.max(1, v * 0.85);
          for (let r = 0; r < _e.length; r += 1) {
            const h = _e[r],
              j = B / h.z,
              x = q + (h.x - A) * j;
            if (x < -20 || x > i + 20) continue;
            const y = z + S * j;
            if (y > w + 4) continue;
            const M = (x * 0.5) | 0;
            if (M < 0 || M >= X || !re[M] || y > V[M] + 3) continue;
            const N = h.w * j * 0.5;
            ((t.strokeStyle = `rgba(${l},${h.a.toFixed(3)})`),
              t.beginPath(),
              t.moveTo(x - N, y),
              t.lineTo(x + N, y),
              t.stroke());
          }
        }
      }
      function P() {
        (t.setTransform(1, 0, 0, 1, 0, 0),
          t.clearRect(0, 0, i, w),
          V.fill(1e9),
          oe.fill(0),
          re.fill(0),
          (ge = null),
          (t.lineCap = "round"),
          (t.lineJoin = "round"));
        const r = p.rows,
          h = p.samp,
          j = i * 0.5,
          x = 1 / p.zNear,
          y = 1 / p.zFar,
          M = p.zFar - p.zNear,
          N = m.isWater,
          T = Math.max(1, v * 0.8);
        let D = 0;
        for (let L = 0; L < r; L += 1) {
          const _ = L / (r - 1),
            O = 1 / (x + (y - x) * Math.pow(_, p.zPow));
          for (; D < ce.length && ce[D].z < O;) {
            const me = ce[D].z;
            (St(ce[D], Math.pow(Math.max(0, (p.zFar - me) / M), 0.9)),
              (D += 1));
          }
          const F = B / O,
            se = (j / B) * O * p.spanPad,
            Y = A - se,
            Se = (2 * se) / (h - 1);
          let Ie = !1;
          for (let me = 0; me < h; me += 1) {
            const ke = Y + Se * me,
              Ee = m.height(ke, O, we),
              vt = z - (Ee - S) * F;
            ((ne[me] = q + (ke - A) * F),
              (ue[me] = vt),
              (je[me] = N ? N(ke, O) : 0),
              vt < w + 4 && (Ie = !0));
          }
          const ze = Math.pow(Math.max(0, (p.zFar - O) / M), 0.9);
          if (!Ie) {
            ve(ne, ue, h, 0, je);
            continue;
          }
          const Ve = L % m.waterPitch === 0;
          t.beginPath();
          let et = !1,
            Ct = !1,
            Lt = !0,
            Re = 0,
            Qe = 0;
          for (let me = 0; me < h; me += 1) {
            const ke = ne[me],
              Ee = ue[me],
              vt = je[me] === 0 || Ve,
              Jt = vt && Ee < de(ke) - 0.5;
            if (Jt) {
              if (et) t.lineTo(ke, Ee);
              else {
                if (me > 0 && !Ct && Lt) {
                  let pt = Re,
                    bt = Qe,
                    xt = ke,
                    yt = Ee;
                  for (let Ft = 0; Ft < 3; Ft += 1) {
                    const it = (pt + xt) * 0.5,
                      rt = (bt + yt) * 0.5;
                    rt < de(it) - 0.5
                      ? ((xt = it), (yt = rt))
                      : ((pt = it), (bt = rt));
                  }
                  (t.moveTo(xt, yt), t.lineTo(ke, Ee));
                } else t.moveTo(ke, Ee);
                et = !0;
              }
            } else if (et)
              if (!vt) et = !1;
              else {
                let pt = Re,
                  bt = Qe,
                  xt = ke,
                  yt = Ee;
                for (let Ft = 0; Ft < 3; Ft += 1) {
                  const it = (pt + xt) * 0.5,
                    rt = (bt + yt) * 0.5;
                  rt < de(it) - 0.5
                    ? ((pt = it), (bt = rt))
                    : ((xt = it), (yt = rt));
                }
                (t.lineTo(pt, bt), (et = !1));
              }
            ((Ct = Jt), (Lt = vt), (Re = ke), (Qe = Ee));
          }
          ((t.lineWidth = T),
            (t.strokeStyle = `rgba(${l},${(0.05 + 0.5 * ze).toFixed(3)})`),
            t.stroke(),
            ve(ne, ue, h, ze, je));
        }
        for (; D < ce.length;) {
          const L = ce[D].z;
          (St(ce[D], Math.pow(Math.max(0, (p.zFar - L) / M), 0.9)), (D += 1));
        }
        const R = 7;
        t.lineWidth = Math.max(1, v * 0.85);
        for (let L = 0; L < R; L += 1) {
          t.beginPath();
          let _ = !1;
          for (let F = 0; F < X; F += 1) {
            const se = V[F];
            if (se > w + 2) {
              _ = !1;
              continue;
            }
            if (Math.min(R - 1, ((1 - oe[F]) * R) | 0) !== L) {
              _ = !1;
              continue;
            }
            _ ? t.lineTo(F * 2, se) : (t.moveTo(F * 2, se), (_ = !0));
          }
          const O = 0.045 + 0.5 * Math.pow(1 - L / (R - 1), 1.35);
          ((t.strokeStyle = `rgba(${l},${O.toFixed(3)})`), t.stroke());
        }
        (Tt(),
          mt(),
          ht(),
          E(),
          (t.globalCompositeOperation = "destination-over"),
          t.beginPath(),
          t.moveTo(-2, w + 2));
        for (let L = 0; L < X; L += 1) {
          const _ = V[L];
          t.lineTo(L * 2, _ > w + 2 ? w + 2 : _);
        }
        (t.lineTo(i + 2, w + 2),
          t.closePath(),
          (t.fillStyle = b),
          t.fill(),
          (t.globalCompositeOperation = "source-over"));
      }
      function ae(r) {
        if (
          (f.setTransform(1, 0, 0, 1, 0, 0),
          (f.globalCompositeOperation = "source-over"),
          (f.globalAlpha = 1),
          (f.fillStyle = b),
          f.fillRect(0, 0, U, I),
          r <= 0)
        )
          return;
        const h = r * (1 + dt + tt);
        f.globalCompositeOperation = "destination-out";
        const j = (h - dt - tt) * U;
        j > 0 && f.fillRect(0, 0, Math.min(U, j), I);
        const x = Math.max(0, Math.floor(j / Pe)),
          y = Math.min(Ue - 1, Math.ceil((h * U) / Pe));
        for (let M = 0; M < nt; M += 1) {
          const N = M * Ue;
          for (let T = x; T <= y; T += 1) {
            const D = (T * Pe + Pe * 0.5) / U;
            let R = (h - dt * st[N + T] - D) / tt;
            R <= 0 ||
              (R > 1 ? (R = 1) : (R = Math.ceil(R * 3) / 3),
              (f.globalAlpha = R),
              f.fillRect(T * Pe, M * Pe, Pe + 0.5, Pe + 0.5));
          }
        }
        ((f.globalAlpha = 1), (f.globalCompositeOperation = "source-over"));
      }
      const fe = 2050;
      let be = 0,
        Q = !1,
        $ = !1,
        H = !0,
        ie = !1,
        K = 0,
        J = 0,
        xe = 0;
      const Ke = (r) => 1 - Math.pow(1 - r, 2.6),
        ft = 6e3;
      let he = 0,
        Be = 1,
        Ge = 0;
      function kt(r) {
        const h = K ? Math.min(48, r - K) : 16;
        if (((K = r), ie)) {
          if (r - xe >= 15.5) {
            ((xe = r), (he += h));
            const j = he > ft ? 0 : 1;
            ((Be += (j - Be) * 0.02), Be > 0.002 && (J += h * 16e-5));
            const x = Math.sin(J) * 0.055 * Be,
              y = Math.cos(J * 0.73) * 0.014 * Be;
            ((A += (C + x - A) * 0.055),
              (S += (ee + y - S) * 0.055),
              m.animated && (we = J * 2.6));
            const M = (p.zNear + p.zFar) * 0.4;
            (Math.abs(A - le) + Math.abs(S - W)) * (B / M) < 0.3 ||
              ((le = A), (W = S), P());
          }
          if (Q) {
            be += h;
            const j = Math.min(1, be / fe);
            (ae(Ke(j)),
              j >= 1 && ((Q = !1), ($ = !0), (d.style.display = "none")));
          }
        }
        Ge = requestAnimationFrame(kt);
      }
      function At() {
        H &&
          ((H = !1),
          ($ = !1),
          (Q = !0),
          (be = 0),
          (d.style.display = ""),
          ae(0));
      }
      const gt = (r) => {
        const h = (r.clientX / window.innerWidth) * 2 - 1,
          j = (r.clientY / window.innerHeight) * 2 - 1;
        ((C = -h * 0.34), (ee = p.camY + j * 0.052), (he = 0));
      };
      let Te = 0;
      const Ae = () => {
          (window.clearTimeout(Te),
            (Te = window.setTimeout(() => {
              (at(), P(), $ || ae(Q ? Ke(Math.min(1, be / fe)) : 0));
            }, 120)));
        },
        De = new ResizeObserver(Ae);
      at();
      let Xe = null,
        Ce = null;
      return (
        g
          ? (P(), (d.style.display = "none"))
          : (window.addEventListener("pointermove", gt, {
              passive: !0,
            }),
            ae(0),
            P(),
            (Xe = new IntersectionObserver(
              (r) => {
                for (const h of r)
                  ((ie = h.isIntersecting),
                    !h.isIntersecting &&
                      to &&
                      ((H = !0),
                      (Q = !1),
                      ($ = !1),
                      (be = 0),
                      (d.style.display = ""),
                      ae(0)));
              },
              {
                threshold: 0,
              },
            )),
            Xe.observe(o),
            (Ce = new IntersectionObserver(
              (r) => {
                for (const h of r) h.isIntersecting && At();
              },
              {
                threshold: 0,
                rootMargin: "0px 0px -33% 0px",
              },
            )),
            Ce.observe(o),
            (Ge = requestAnimationFrame(kt))),
        window.addEventListener("resize", Ae),
        De.observe(o),
        () => {
          (window.clearTimeout(Te),
            De.disconnect(),
            window.removeEventListener("resize", Ae),
            window.removeEventListener("pointermove", gt),
            Ge && cancelAnimationFrame(Ge),
            Xe && Xe.disconnect(),
            Ce && Ce.disconnect());
        }
      );
    }, [s, n]),
    jsxRuntime.jsxs(jsxRuntime.Fragment, {
      children: [
        <canvas
          ref={c}
          className="footer-engraved-terrain"
          aria-hidden="true"
        />,
        <canvas
          ref={a}
          className="footer-engraved-reveal"
          aria-hidden="true"
        />,
        <div className="footer-engraved-grain" aria-hidden="true" />,
      ],
    })
  );
}
const po = `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`,
  bo = `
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
`,
  xo = `precision highp float;
attribute vec3 position;
attribute vec2 uv;
`,
  yo = `precision highp float;
`,
  us = {
    alpine: void 0,
    river: "sepia(0.6) hue-rotate(148deg) saturate(1.75) brightness(1.62)",
    desert: "sepia(0.8) hue-rotate(-18deg) saturate(2.1) brightness(1.6)",
    "bridge-city":
      "sepia(0.58) hue-rotate(176deg) saturate(2.3) brightness(1.7)",
  },
  ye = {
    speed: 1,
    size: 1,
    thickness: 1,
    strength: 1,
    softness: 0,
    opacity: 1,
    hue: 0,
    saturation: 1,
    brightness: 1,
  };
function Ze(s, n, c) {
  return Math.min(c, Math.max(n, s));
}
function ds(s, n, c) {
  const a = s.createShader(n);
  if (!a) throw new Error("Unable to create Terrain Plume shader");
  if (
    (s.shaderSource(a, c),
    s.compileShader(a),
    !s.getShaderParameter(a, s.COMPILE_STATUS))
  ) {
    const o = s.getShaderInfoLog(a);
    throw (
      s.deleteShader(a),
      new Error(`Terrain Plume shader failed to compile: ${o}`)
    );
  }
  return a;
}
function wo(s) {
  const n = s.createProgram();
  if (!n) throw new Error("Unable to create Terrain Plume program");
  const c = ds(s, s.VERTEX_SHADER, xo + po),
    a = ds(s, s.FRAGMENT_SHADER, yo + bo);
  if (
    (s.attachShader(n, c),
    s.attachShader(n, a),
    s.linkProgram(n),
    s.deleteShader(c),
    s.deleteShader(a),
    !s.getProgramParameter(n, s.LINK_STATUS))
  ) {
    const o = s.getProgramInfoLog(n);
    throw (
      s.deleteProgram(n),
      new Error(`Terrain Plume program failed to link: ${o}`)
    );
  }
  return n;
}
function jo({
  variant: s = "alpine",
  speed: n = ye.speed,
  size: c = ye.size,
  thickness: a = ye.thickness,
  strength: o = ye.strength,
  softness: u = ye.softness,
  opacity: d = ye.opacity,
  hue: t = ye.hue,
  saturation: f = ye.saturation,
  brightness: m = ye.brightness,
  className: l,
  style: g,
} = {}) {
  const b = React.useRef(null),
    p = React.useRef(null),
    v = React.useRef({
      speed: ye.speed,
      size: ye.size,
      thickness: ye.thickness,
      strength: ye.strength,
      softness: ye.softness,
      opacity: ye.opacity,
      hue: ye.hue,
      saturation: ye.saturation,
      brightness: ye.brightness,
    });
  ((v.current = {
    speed: Ze(n, 0, 3),
    size: Ze(c, 0.55, 1.8),
    thickness: Ze(a, 0.35, 2),
    strength: Ze(o, 0, 2),
    softness: Ze(u, 0, 12),
    opacity: Ze(d, 0.05, 1),
    hue: Ze(t, -180, 180),
    saturation: Ze(f, 0, 2),
    brightness: Ze(m, 0.35, 1.65),
  }),
    React.useEffect(() => {
      const A = b.current,
        S = p.current;
      if (!A || !S) return;
      const C = S.getContext("webgl", {
        alpha: !0,
        antialias: !0,
        depth: !1,
        stencil: !1,
        powerPreference: "low-power",
      });
      if (!C) {
        A.dataset.webglState = "unavailable";
        return;
      }
      let ee;
      try {
        ee = wo(C);
      } catch {
        A.dataset.webglState = "error";
        return;
      }
      const B = new Float32Array([
          -1, -1, 0, 0, 0, 1, -1, 0, 1, 0, -1, 1, 0, 0, 1, -1, 1, 0, 0, 1, 1,
          -1, 0, 1, 0, 1, 1, 0, 1, 1,
        ]),
        q = C.createBuffer();
      if (!q) {
        (C.deleteProgram(ee), (A.dataset.webglState = "error"));
        return;
      }
      (C.bindBuffer(C.ARRAY_BUFFER, q),
        C.bufferData(C.ARRAY_BUFFER, B, C.STATIC_DRAW));
      const z = C.getAttribLocation(ee, "position"),
        we = C.getAttribLocation(ee, "uv");
      (C.enableVertexAttribArray(z),
        C.vertexAttribPointer(z, 3, C.FLOAT, !1, 20, 0),
        C.enableVertexAttribArray(we),
        C.vertexAttribPointer(we, 2, C.FLOAT, !1, 20, 12));
      const V = C.getUniformLocation(ee, "u_time"),
        oe = C.getUniformLocation(ee, "u_resolution"),
        re = window.matchMedia("(prefers-reduced-motion: reduce)"),
        X = performance.now();
      let le = 0,
        W = !0,
        ne = !1;
      (C.useProgram(ee),
        C.enable(C.BLEND),
        C.blendFuncSeparate(
          C.SRC_ALPHA,
          C.ONE_MINUS_SRC_ALPHA,
          C.ONE,
          C.ONE_MINUS_SRC_ALPHA,
        ),
        C.clearColor(0, 0, 0, 0));
      const ue = () => {
          const te = A.getBoundingClientRect(),
            de = Math.min(window.devicePixelRatio || 1, 2),
            Oe = Math.max(1, Math.round(te.width * de)),
            Fe = Math.max(1, Math.round(te.height * de));
          ((S.width !== Oe || S.height !== Fe) &&
            ((S.width = Oe), (S.height = Fe)),
            C.viewport(0, 0, Oe, Fe),
            C.uniform2f(oe, Oe, Fe));
        },
        je = (te = performance.now()) => {
          (ue(),
            C.clear(C.COLOR_BUFFER_BIT),
            C.uniform1f(V, ((te - X) / 1e3) * v.current.speed),
            C.drawArrays(C.TRIANGLES, 0, 6));
        },
        ce = () => {
          (le && cancelAnimationFrame(le),
            (le = 0),
            (S.dataset.animationActive = "false"));
        },
        _e = (te) => {
          ne || (je(te), (le = requestAnimationFrame(_e)));
        },
        ge = () => {
          if (!(W && !document.hidden && !re.matches)) {
            (ce(), je());
            return;
          }
          le ||
            ((S.dataset.animationActive = "true"),
            (le = requestAnimationFrame(_e)));
        },
        He = new IntersectionObserver(
          (te) => {
            ((W = te.some((de) => de.isIntersecting)), ge());
          },
          {
            threshold: 0.08,
          },
        ),
        ve = new ResizeObserver(() => je()),
        Je = (te) => {
          (te.preventDefault(), ce(), (A.dataset.webglState = "lost"));
        },
        Ye = A.getBoundingClientRect();
      return (
        (W = Ye.bottom > 0 && Ye.top < window.innerHeight),
        He.observe(A),
        ve.observe(A),
        document.addEventListener("visibilitychange", ge),
        re.addEventListener?.("change", ge),
        S.addEventListener("webglcontextlost", Je),
        (S.dataset.animationActive = "false"),
        je(),
        ge(),
        () => {
          ((ne = !0),
            ce(),
            He.disconnect(),
            ve.disconnect(),
            document.removeEventListener("visibilitychange", ge),
            re.removeEventListener?.("change", ge),
            S.removeEventListener("webglcontextlost", Je),
            C.deleteBuffer(q),
            C.deleteProgram(ee),
            delete S.dataset.animationActive,
            delete A.dataset.webglState);
        }
      );
    }, []));
  const i = v.current,
    w =
      i.hue === 0 && i.saturation === 1 && i.brightness === 1
        ? void 0
        : `hue-rotate(${i.hue}deg) saturate(${i.saturation}) brightness(${i.brightness})`,
    U = i.size * i.thickness,
    I = s in us ? s : "alpine",
    G =
      [
        us[I] ?? "",
        i.strength > 1 ? `brightness(${i.strength})` : "",
        i.softness > 0 ? `blur(${i.softness}px)` : "",
      ]
        .filter(Boolean)
        .join(" ") || void 0,
    Z = {
      opacity: Math.min(i.strength, 1),
      transform:
        U === 1 && i.size === 1 ? void 0 : `scale3d(${U}, ${i.size}, 1)`,
      transformOrigin: "50% 100%",
      filter: G,
    };
  return (
    <div
      ref={b}
      className={["terrain-plume-component", l].filter(Boolean).join(" ")}
      data-terrain-scene={I}
      aria-hidden="true"
      style={{
        opacity: i.opacity,
        filter: w,
        ...g,
      }}
    >
      <canvas ref={p} className="terrain-plume-canvas" style={Z} />
      {I === "alpine"
        ? jsxRuntime.jsx(eo, {
            rootRef: b,
          })
        : jsxRuntime.jsx(vo, {
            rootRef: b,
            scene: I,
          })}
    </div>
  );
}
function Fo({
  pathname: s = "/articles",
  isLoggedIn: n = !1,
  userEmail: c = "",
}) {
  const a = React.useRef(null),
    [o, u] = React.useState(""),
    [d, t] = React.useState("all"),
    f = React.useMemo(() => Rs(Pt, o, d), [o, d]),
    m = Pt[0],
    l = f.filter((b) => b.slug !== m?.slug),
    g = !!(o.trim() || d !== "all");
  return (
    jt(a, ".spotlight-card, .article-card", Qt),
    React.useEffect(() => {
      wt(s);
    }, [s]),
    (
      <div ref={a} className="page blog-page articles-page">
        <div className="app-shell">
          <div className="background-grid" />
          {jsxRuntime.jsx(lt, {})}
          {jsxRuntime.jsx(ct, {
            pathname: s,
            isLoggedIn: n,
            userEmail: c,
            subNavKey: "articles",
          })}
          <main id="top">
            <section className="included-pricing-section page-heading-section articles-hero-section">
              <div className="blog-hero-webgl-bg" aria-hidden="true">
                <Ms
                  noiseIntensity={0.18}
                  scanlineIntensity={0.82}
                  scanlineFrequency={1.45}
                  warpAmount={0.16}
                />
                <div className="blog-hero-webgl-fade" />
              </div>
              <div
                className="pricing-intro section-title centered animate-on-scroll word-stagger-container"
                style={{
                  animationDelay: "0.1s",
                }}
              >
                <p className="pricing-pill brand-case">
                  {"DesignCode Articles"}
                </p>
                <h1>
                  <span className="word-stagger">
                    {$e("Articles for sharper", "articles-heading-title-1")}
                  </span>
                  <span className="pricing-headline-break word-stagger">
                    {$e("AI design work.", "articles-heading-title-2")}
                  </span>
                </h1>
                <p className="pricing-intro-note" data-reveal={!0}>
                  {
                    "Source-backed references, prompt packs, visual workflows, and field notes imported from the Content archive."
                  }
                </p>
              </div>
            </section>
            {m ? (
              <section
                id="featured"
                className="blog-section articles-feature-section"
                aria-labelledby="featured-article-heading"
              >
                <h2 id="featured-article-heading" className="sr-only">
                  {"Featured article"}
                </h2>
                <Gt article={m} variant="feature" />
              </section>
            ) : null}
            <section
              id="library"
              className="blog-section curriculum-catalog-section articles-library-section"
            >
              <div
                className="curriculum-catalog-toolbar blog-catalog-toolbar animate-on-scroll"
                style={{
                  animationDelay: "0.08s",
                }}
              >
                <label className="curriculum-course-search">
                  <div className="curriculum-course-search-field">
                    {jsxRuntime.jsx(qe, {
                      icon: "solar:magnifer-linear",
                      width: 16,
                      height: 16,
                    })}
                    <input
                      type="search"
                      value={o}
                      onChange={(b) => u(b.target.value)}
                      placeholder="Search articles"
                      aria-label="Search articles"
                    />
                  </div>
                </label>
                <div
                  className="curriculum-course-tags blog-filter-tags article-filter-tags"
                  aria-label="Article filters"
                >
                  <button
                    type="button"
                    className={`curriculum-course-tag blog-filter-tag ${d === "all" ? "is-active" : ""}`}
                    onClick={() => t("all")}
                  >
                    {jsxRuntime.jsx(qe, {
                      icon: "solar:document-text-linear",
                      width: 14,
                      height: 14,
                      className: "curriculum-course-tag-logo",
                    })}
                    <span>{"All"}</span>
                    <em>{Pt.length}</em>
                  </button>
                  {Es.map((b) => (
                    <button
                      key={b}
                      type="button"
                      className={`curriculum-course-tag blog-filter-tag ${d === b ? "is-active" : ""}`}
                      onClick={() => t(b)}
                    >
                      {jsxRuntime.jsx(qe, {
                        icon: Xt(b),
                        width: 14,
                        height: 14,
                        className: "curriculum-course-tag-logo",
                      })}
                      <span>{b}</span>
                      <em>{Pt.filter((p) => p.category === b).length}</em>
                    </button>
                  ))}
                </div>
              </div>
              <div className="articles-grid">
                {l.map((b, p) => (
                  <Gt key={b.slug} article={b} index={p} />
                ))}
              </div>
              {f.length === 0 && (
                <article className="spotlight-card curriculum-empty-state blog-empty-state">
                  <p className="pricing-pill">{"No results"}</p>
                  <h3>{"No articles matched."}</h3>
                  <p>
                    {g
                      ? "Try another topic, media type, or title."
                      : "The article library is ready."}
                  </p>
                </article>
              )}
            </section>
            <section
              id="faq"
              className="blog-section blog-tutorial-faq-section articles-faq-section"
            >
              <div
                className="section-title centered animate-on-scroll word-stagger-container"
                style={{
                  animationDelay: "0.08s",
                }}
              >
                <p className="pricing-pill">{"Article FAQ"}</p>
                <h2>
                  <span className="word-stagger">
                    {$e("AI design article FAQ", "articles-catalog-faq-title")}
                  </span>
                </h2>
                <p data-reveal={!0}>
                  {
                    "Quick answers for AI design articles, prompt packs, visual workflows, and source-backed production references."
                  }
                </p>
              </div>
              <div className="curriculum-faq-grid blog-tutorial-faq-grid">
                {Ds.map((b, p) => (
                  <article
                    key={b.question}
                    className="spotlight-card curriculum-faq-item blog-tutorial-faq-item animate-on-scroll"
                    style={{
                      animationDelay: `${0.12 + p * 0.04}s`,
                    }}
                  >
                    <h3>{b.question}</h3>
                    <p>{b.answer}</p>
                  </article>
                ))}
              </div>
            </section>
            {jsxRuntime.jsx(ut, {})}
          </main>
        </div>
      </div>
    )
  );
}
const Mo = ({ article: s = {} }) => {
  const n = s.cardEffect === "holographic-landscape";
  return (
    <div
      className={`article-detail-hero-media${s.heroMode === "logo" ? " is-logo" : ""}${n ? " is-holographic-card" : ""}`}
    >
      {n ? (
        <Un
          brand={s.brandName || s.title}
          imageSrc={s.heroImage || s.cover || "/og/blog-detail.png"}
          variant="landscape"
          eager={!0}
          showFallback={!1}
          showLoader={!0}
        />
      ) : (
        jsxRuntime.jsx(fn, {
          src: s.heroImage || s.cover || "/og/blog-detail.png",
          alt: "",
          style: s.heroImageFit
            ? {
                objectFit: s.heroImageFit,
              }
            : void 0,
          sizes: "(max-width: 1040px) 92vw, 960px",
          loading: "eager",
        })
      )}
      <span className="article-detail-media-glow" aria-hidden="true" />
    </div>
  );
};
function No({
  pathname: s = "/articles",
  slug: n = "",
  isLoggedIn: c = !1,
  userEmail: a = "",
  articleOverride: o,
  contentKind: u = "article",
  libraryHref: d = "/articles",
  libraryLabel: t = "Articles",
  pageClassName: f = "",
}) {
  const m = React.useRef(null),
    l = o === void 0 ? ks[hs(n || "")] || null : o,
    g = u.replace(/\b\w/g, (w) => w.toUpperCase()),
    b = React.useMemo(() => As(l?.markdown || ""), [l]),
    p = React.useMemo(() => ms(b), [b]);
  if (
    (fs(m),
    jt(m),
    React.useEffect(() => {
      wt(s, l ? Cs(l, s) : {});
    }, [l, s]),
    !l)
  )
    return (
      <div
        ref={m}
        className={`page curriculum-page curriculum-detail-page contentful-lesson-page article-detail-page${f ? ` ${f}` : ""}`}
      >
        <div className="app-shell">
          <div className="background-grid" />
          {jsxRuntime.jsx(lt, {})}
          {jsxRuntime.jsx(ct, {
            pathname: s,
            isLoggedIn: c,
            userEmail: a,
            subNavKey: "articleDetail",
          })}
          <main id="top">
            <section className="hero-section curriculum-hero curriculum-hero-no-side">
              <div className="hero-copy">
                <div
                  className="eyebrow animate-on-scroll"
                  style={{
                    animationDelay: "0.08s",
                  }}
                >
                  <span className="dot" />
                  {g}
                  {" not found"}
                </div>
                <h1
                  className="hero-title animate-on-scroll"
                  style={{
                    animationDelay: "0.16s",
                  }}
                >
                  {"This "}
                  {u}
                  {" is unavailable."}
                </h1>
                <p
                  className="hero-subtitle animate-on-scroll"
                  style={{
                    animationDelay: "0.24s",
                  }}
                >
                  {"Return to "}
                  {t.toLowerCase()}
                  {" and choose another piece."}
                </p>
                <div
                  className="hero-actions animate-on-scroll"
                  style={{
                    animationDelay: "0.32s",
                  }}
                >
                  <a href={d} className="btn-primary">
                    {"Back to "}
                    {t}
                  </a>
                </div>
              </div>
            </section>
            {jsxRuntime.jsx(ut, {})}
          </main>
        </div>
      </div>
    );
  const i = [
    gs(vs, Ls(l), "Published"),
    l.readTime,
    l.metaLabel || Fs(l),
  ].filter(Boolean);
  return (
    <div
      ref={m}
      className={`page curriculum-page curriculum-detail-page contentful-lesson-page article-detail-page${f ? ` ${f}` : ""}`}
    >
      <div className="contentful-lesson-progress" aria-hidden="true">
        <span />
      </div>
      <div className="app-shell">
        <div className="background-grid" />
        {jsxRuntime.jsx(lt, {})}
        {jsxRuntime.jsx(ct, {
          pathname: s,
          isLoggedIn: c,
          userEmail: a,
          subNavKey: "articleDetail",
        })}
        <main id="top">
          <section className="curriculum-section curriculum-book-section curriculum-book-section-detail contentful-lesson-section article-detail-section">
            <Kt
              tocEntries={p}
              hero={<Mo article={l} />}
              content={
                <article
                  id="content"
                  className="curriculum-book-shell contentful-lesson-shell article-detail-shell"
                >
                  <header className="contentful-lesson-header article-detail-header">
                    <p className="pricing-pill">{l.category}</p>
                    <h1>{l.title}</h1>
                    <p>{l.excerpt}</p>
                    <div
                      className="article-detail-meta"
                      aria-label={`${g} metadata`}
                    >
                      {i.map((w) => (
                        <span key={`${l.slug}-${w}`}>{w}</span>
                      ))}
                    </div>
                  </header>
                  <Ps markdown={b} tocEntries={p} />
                </article>
              }
            />
          </section>
          {jsxRuntime.jsx(ut, {})}
        </main>
      </div>
    </div>
  );
}
function Po({
  pathname: s = "/customer-stories/mobbin",
  slug: n = "",
  isLoggedIn: c = !1,
  userEmail: a = "",
}) {
  const o = on[hs(n || "")] || null;
  return (
    <No
      pathname={s}
      slug={n}
      isLoggedIn={c}
      userEmail={a}
      articleOverride={o}
      contentKind="customer story"
      libraryHref="/#customers"
      libraryLabel="Customer Stories"
      pageClassName="customer-story-detail-page"
    />
  );
}
function Ro({
  pathname: s = "/tutorials",
  isLoggedIn: n = !1,
  userEmail: c = "",
}) {
  const a = React.useRef(null),
    o = Xs(),
    [u, d] = React.useState(""),
    [t, f] = React.useState("all"),
    m = React.useMemo(() => Vs(o.tutorials), [o.tutorials]),
    l = React.useMemo(() => Qs(o.tutorials, u, t), [t, o.tutorials, u]),
    g = ys(l),
    b = !!(u.trim() || t !== "all"),
    p = (i) => {
      d(i.target.value);
    },
    v = (i) => {
      f(i);
    };
  return (
    jt(a, ".spotlight-card, .blog-changelog-card", Qt),
    (
      <div ref={a} className="page blog-page">
        <div className="app-shell">
          <div className="background-grid" />
          {jsxRuntime.jsx(lt, {})}
          {jsxRuntime.jsx(ct, {
            pathname: s,
            isLoggedIn: n,
            userEmail: c,
            subNavKey: "blog",
            subNavCreate: "tutorial",
          })}
          <main id="top">
            <section className="included-pricing-section page-heading-section page-heading-tight tutorials-terrain-plume-hero">
              <div
                className="blog-hero-webgl-bg blog-tutorials-terrain-plume-bg"
                aria-hidden="true"
              >
                {jsxRuntime.jsx(jo, {
                  variant: "river",
                  className: "blog-tutorials-terrain-plume",
                })}
                <div className="blog-tutorials-terrain-plume-scrim" />
              </div>
              <div
                className="pricing-intro section-title centered animate-on-scroll word-stagger-container"
                style={{
                  animationDelay: "0.1s",
                }}
              >
                <h1>
                  <span className="word-stagger">
                    {$e("AI tutorials for design,", "blog-heading-title-1")}
                  </span>
                  <span className="pricing-headline-break word-stagger">
                    {$e("React, and iOS apps.", "blog-heading-title-2")}
                  </span>
                </h1>
                <p className="pricing-intro-note" data-reveal={!0}>
                  {
                    "Learn short-form, step by step workflows for prompts, interfaces, React components, SwiftUI, and production launches."
                  }
                </p>
              </div>
            </section>
            <section
              id="library"
              className="blog-section curriculum-catalog-section"
            >
              {o.status === Me.loading && jsxRuntime.jsx(ws, {})}
              {o.status === Me.error && (
                <article className="spotlight-card curriculum-empty-state">
                  <p className="pricing-pill">{"Firebase"}</p>
                  <h3>{"Tutorials could not load."}</h3>
                  <p>{o.error}</p>
                </article>
              )}
              {o.status === Me.ready && o.tutorials.length === 0 && (
                <article className="spotlight-card curriculum-empty-state">
                  <p className="pricing-pill">{"Migration"}</p>
                  <h3>{"No migrated tutorials yet."}</h3>
                  <p>
                    {"Run "}
                    <code>{"npm run contentful:migrate:tutorials"}</code>
                    {" to import the Contentful tutorial catalog."}
                  </p>
                </article>
              )}
              {o.status === Me.ready &&
                o.tutorials.length > 0 &&
                jsxRuntime.jsxs(jsxRuntime.Fragment, {
                  children: [
                    <div
                      className="curriculum-catalog-toolbar blog-catalog-toolbar animate-on-scroll"
                      style={{
                        animationDelay: "0.08s",
                      }}
                    >
                      <label className="curriculum-course-search">
                        <div className="curriculum-course-search-field">
                          {jsxRuntime.jsx(qe, {
                            icon: "solar:magnifer-linear",
                            width: 16,
                            height: 16,
                          })}
                          <input
                            type="search"
                            value={u}
                            onChange={p}
                            placeholder="Search tutorials"
                            aria-label="Search tutorials"
                          />
                        </div>
                      </label>
                      {m.length > 0 && (
                        <div
                          className="curriculum-course-tags blog-filter-tags"
                          aria-label="Tutorial filters"
                        >
                          {jsxRuntime.jsxs(es, {
                            ...ts,
                            className: `curriculum-course-tag blog-filter-tag ${t === "all" ? "is-active" : ""}`,
                            onClick: () => v("all"),
                            "aria-pressed": t === "all",
                            children: [
                              jsxRuntime.jsx(qe, {
                                icon: Xt("all"),
                                width: 14,
                                height: 14,
                                className: "curriculum-course-tag-logo",
                              }),
                              <span>{"All"}</span>,
                              <em>{o.tutorials.length}</em>,
                            ],
                          })}
                          {m.map((i) =>
                            jsxRuntime.jsxs(
                              es,
                              {
                                ...ts,
                                className: `curriculum-course-tag blog-filter-tag ${t === i.key ? "is-active" : ""}`,
                                onClick: () => v(i.key),
                                "aria-pressed": t === i.key,
                                children: [
                                  jsxRuntime.jsx(qe, {
                                    icon: Xt(i.label),
                                    width: 14,
                                    height: 14,
                                    className: "curriculum-course-tag-logo",
                                  }),
                                  <span>{i.label}</span>,
                                  <em>{i.count}</em>,
                                ],
                              },
                              i.key,
                            ),
                          )}
                        </div>
                      )}
                    </div>,
                    <div className="home-latest-course-grid curriculum-course-grid">
                      {l.map((i, w) => (
                        <Zs
                          key={i.contentfulId || i.id || i.slug}
                          course={i}
                          index={w}
                          featured={!1}
                          authorProfiles={g}
                          href={en(i)}
                          logoMark={Js(i)}
                          mark="book"
                          descriptionFallback="Open this migrated tutorial for the lesson outline and notes."
                          animationDelay={`${0.2 + (w % 4) * 0.07}s`}
                          coverLoading={w < 4 ? "eager" : "lazy"}
                        />
                      ))}
                    </div>,
                    l.length === 0 && (
                      <article className="spotlight-card curriculum-empty-state blog-empty-state">
                        <p className="pricing-pill">{"No results"}</p>
                        <h3>{"No tutorials matched."}</h3>
                        <p>
                          {b
                            ? "Try another topic, tool, or tutorial name."
                            : "The tutorial library is ready."}
                        </p>
                      </article>
                    ),
                  ],
                })}
            </section>
            <section
              id="faq"
              className="blog-section blog-tutorial-faq-section pricing-faq-section animate-on-scroll"
            >
              <div
                className="section-title centered animate-on-scroll word-stagger-container"
                style={{
                  animationDelay: "0.08s",
                }}
              >
                <p className="pricing-pill">{"Tutorial FAQ"}</p>
                <h2>
                  <span className="word-stagger">
                    {$e("AI tutorial FAQ", "tutorial-catalog-faq-title")}
                  </span>
                </h2>
                <p data-reveal={!0}>
                  {
                    "Quick answers for people searching for AI tutorials, React examples, SwiftUI workflows, and practical product-building guidance."
                  }
                </p>
              </div>
              {jsxRuntime.jsx(tn, {
                items: nn,
                sceneCards: sn,
                idPrefix: "tutorial-faq",
                defaultOpenId: "tutorial-faq-item-0",
              })}
            </section>
            <section id="articles" className="blog-section blog-section-last">
              <div
                className="section-title blog-changelog-title-row animate-on-scroll word-stagger-container"
                style={{
                  animationDelay: "0.12s",
                }}
              >
                <h2>
                  <span className="word-stagger">
                    {$e("Articles", "blog-articles-title")}
                  </span>
                </h2>
                <a
                  href="/articles"
                  className="blog-changelog-all-link"
                  data-reveal={!0}
                >
                  {"All articles"}
                  {jsxRuntime.jsx(qe, {
                    icon: "solar:alt-arrow-right-linear",
                    width: 16,
                    "aria-hidden": "true",
                  })}
                </a>
              </div>
              <div className="blog-changelog-grid article-featured-grid">
                {Pt.slice(0, 4).map((i, w) => (
                  <Gt key={i.slug} article={i} index={w} variant="compact" />
                ))}
              </div>
            </section>
            {jsxRuntime.jsx(ut, {})}
          </main>
        </div>
      </div>
    )
  );
}
function Eo({
  pathname: s = "/livestreams",
  isLoggedIn: n = !1,
  userEmail: c = "",
}) {
  const a = React.useRef(null),
    o = an(),
    [u, d] = React.useState(""),
    [t, f] = React.useState("all"),
    m = React.useMemo(() => rn(o.livestreams), [o.livestreams]),
    l = React.useMemo(() => ln(o.livestreams, u, t), [t, o.livestreams, u]),
    g = ys(l),
    b = !!(u.trim() || t !== "all"),
    p = (i) => {
      d(i.target.value);
    },
    v = (i) => {
      f(i);
    };
  return (
    React.useEffect(() => {
      const i = o.status === Me.ready ? o.livestreams : [];
      wt(s, cn(i));
    }, [o.livestreams, o.status, s]),
    jt(a, ".spotlight-card, .blog-changelog-card", Qt),
    (
      <div ref={a} className="page blog-page livestreams-page">
        <div className="app-shell">
          <div className="background-grid" />
          {jsxRuntime.jsx(lt, {})}
          {jsxRuntime.jsx(ct, {
            pathname: s,
            isLoggedIn: n,
            userEmail: c,
            subNavKey: "livestreams",
            subNavCreate: "livestream",
          })}
          <main id="top">
            <section className="included-pricing-section page-heading-section">
              <div className="blog-hero-webgl-bg" aria-hidden="true">
                <Ms
                  noiseIntensity={0.2}
                  scanlineIntensity={1}
                  scanlineFrequency={1.8}
                  warpAmount={0.2}
                />
                <div className="blog-hero-webgl-fade" />
              </div>
              <div
                className="pricing-intro section-title centered animate-on-scroll word-stagger-container"
                style={{
                  animationDelay: "0.1s",
                }}
              >
                <p className="pricing-pill brand-case">
                  {"DesignCode Livestreams"}
                </p>
                <h1>
                  <span className="word-stagger">
                    {$e("AI design livestreams,", "livestream-heading-title-1")}
                  </span>
                  <span className="pricing-headline-break word-stagger">
                    {$e(
                      "workshops, and replays.",
                      "livestream-heading-title-2",
                    )}
                  </span>
                </h1>
                <p className="pricing-intro-note" data-reveal={!0}>
                  {
                    "Watch organized live sessions for prompts, interface critique, React builds, SwiftUI workflows, and product shipping decisions."
                  }
                </p>
              </div>
            </section>
            <section
              id="library"
              className="blog-section curriculum-catalog-section"
            >
              {o.status === Me.loading && jsxRuntime.jsx(ws, {})}
              {o.status === Me.error && (
                <article className="spotlight-card curriculum-empty-state">
                  <p className="pricing-pill">{"Firebase"}</p>
                  <h3>{"Livestreams could not load."}</h3>
                  <p>{o.error}</p>
                </article>
              )}
              {o.status === Me.ready && o.livestreams.length === 0 && (
                <article className="spotlight-card curriculum-empty-state">
                  <p className="pricing-pill">{"Migration"}</p>
                  <h3>{"No migrated livestreams yet."}</h3>
                  <p>
                    {"Run "}
                    <code>{"npm run contentful:migrate:livestreams"}</code>
                    {" to import the Contentful livestream catalog."}
                  </p>
                </article>
              )}
              {o.status === Me.ready &&
                o.livestreams.length > 0 &&
                jsxRuntime.jsxs(jsxRuntime.Fragment, {
                  children: [
                    <div
                      className="curriculum-catalog-toolbar blog-catalog-toolbar animate-on-scroll"
                      style={{
                        animationDelay: "0.08s",
                      }}
                    >
                      <label className="curriculum-course-search">
                        <div className="curriculum-course-search-field">
                          {jsxRuntime.jsx(qe, {
                            icon: "solar:magnifer-linear",
                            width: 16,
                            height: 16,
                          })}
                          <input
                            type="search"
                            value={u}
                            onChange={p}
                            placeholder="Search livestreams"
                            aria-label="Search livestreams"
                          />
                        </div>
                      </label>
                      {m.length > 0 && (
                        <div
                          className="curriculum-course-tags blog-filter-tags"
                          aria-label="Livestream filters"
                        >
                          <button
                            type="button"
                            className={`curriculum-course-tag blog-filter-tag ${t === "all" ? "is-active" : ""}`}
                            onClick={() => v("all")}
                          >
                            {jsxRuntime.jsx(qe, {
                              icon: ss("all"),
                              width: 14,
                              height: 14,
                              className: "curriculum-course-tag-logo",
                            })}
                            <span>{"All"}</span>
                            <em>{o.livestreams.length}</em>
                          </button>
                          {m.map((i) => (
                            <button
                              key={i.key}
                              type="button"
                              className={`curriculum-course-tag blog-filter-tag ${t === i.key ? "is-active" : ""}`}
                              onClick={() => v(i.key)}
                            >
                              {jsxRuntime.jsx(qe, {
                                icon: ss(i.label),
                                width: 14,
                                height: 14,
                                className: "curriculum-course-tag-logo",
                              })}
                              <span>{i.label}</span>
                              <em>{i.count}</em>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>,
                    <div className="curriculum-roadmap-grid contentful-course-grid">
                      {l.map((i) =>
                        jsxRuntime.jsx(
                          un,
                          {
                            course: i,
                            authorProfiles: g,
                            href: hn(i),
                            logoMark: dn(i),
                            descriptionFallback:
                              "Open this livestream for the session outline, recording context, and resources.",
                          },
                          i.contentfulId || i.id || i.slug,
                        ),
                      )}
                    </div>,
                    l.length === 0 && (
                      <article className="spotlight-card curriculum-empty-state blog-empty-state">
                        <p className="pricing-pill">{"No results"}</p>
                        <h3>{"No livestreams matched."}</h3>
                        <p>
                          {b
                            ? "Try another topic, tool, or session name."
                            : "The livestream library is ready."}
                        </p>
                      </article>
                    ),
                  ],
                })}
            </section>
            <section
              id="faq"
              className="blog-section blog-tutorial-faq-section blog-section-last"
            >
              <div
                className="section-title centered animate-on-scroll word-stagger-container"
                style={{
                  animationDelay: "0.08s",
                }}
              >
                <p className="pricing-pill">{"Livestream FAQ"}</p>
                <h2>
                  <span className="word-stagger">
                    {$e("Livestream FAQ", "livestream-catalog-faq-title")}
                  </span>
                </h2>
                <p data-reveal={!0}>
                  {
                    "Quick answers about replays, workshops, resources, and how the livestream library differs from the upcoming calendar."
                  }
                </p>
              </div>
              <div className="curriculum-faq-grid blog-tutorial-faq-grid">
                {mn.map((i, w) => (
                  <article
                    key={i.question}
                    className="spotlight-card curriculum-faq-item blog-tutorial-faq-item animate-on-scroll"
                    style={{
                      animationDelay: `${0.12 + w * 0.04}s`,
                    }}
                  >
                    <h3>{i.question}</h3>
                    <p>{i.answer}</p>
                  </article>
                ))}
              </div>
            </section>
            {jsxRuntime.jsx(ut, {})}
          </main>
        </div>
      </div>
    )
  );
}
function Do({
  pathname: s = "/tutorials",
  slug: n = "",
  contentKind: c = "tutorial",
  isLoggedIn: a = !1,
  userEmail: o = "",
  hasMemberAccess: u = !1,
  onRequestDownloadAccess: d = null,
}) {
  const t = js(c),
    f = React.useRef(null),
    m = React.useRef(null),
    l = ps(t.contentKind, n),
    g = l.content,
    b = React.useMemo(() => Is(g), [g]),
    p = zs(g, b, {
      canHydrateSections: u,
      cacheScope: `${a ? o || "account" : "guest"}:${u ? "member" : "preview"}`,
    }),
    v = b[0],
    i = v?.key || "",
    w = p.lessons.find((W) => W.key === i) || p.lessons[0] || v || null,
    [U, I] = React.useState(""),
    G = b.some((W) => W.key === U) ? U : i,
    Z = Math.max(
      0,
      b.findIndex((W) => W.key === G),
    ),
    A = b[Z] || v || null,
    {
      isMobileOutline: S,
      selectOutlineLesson: C,
      setOutlineView: ee,
      outlineRasterClassName: B,
    } = _s(),
    q = bs(l.error),
    z = React.useMemo(() => t.terminalStarterMessages(g || {}), [t, g]),
    we = React.useMemo(
      () => t.terminalPromptSuggestions(g || {}, b),
      [t, g, b],
    ),
    V = React.useMemo(() => t.terminalProgressSteps(g || {}, b), [t, g, b]),
    oe = React.useMemo(() => t.terminalChatContext(g || {}, b), [t, g, b]),
    re = React.useMemo(
      () =>
        g
          ? {
              context: oe,
            }
          : null,
      [g, oe],
    ),
    X = React.useMemo(() => (g ? t.cardLogoMark(g) : null), [t, g]);
  (xs(re),
    jt(f),
    Os(m, ".contentful-lesson-outline-shell"),
    React.useEffect(() => {
      g && wt(s, t.seoMetadata(g, s));
    }, [t, s, g]));
  const le = () => {
    if (l.status === Me.loading) return jsxRuntime.jsx(gn, {});
    if (l.status === Me.error && q)
      return (
        <section className="hero-section curriculum-hero contentful-course-hero curriculum-hero-no-side">
          <div className="hero-copy">
            <div
              className="eyebrow animate-on-scroll"
              style={{
                animationDelay: "0.08s",
              }}
            >
              <span className="dot" />
              {t.memberEyebrow}
            </div>
            <h1
              className="hero-title animate-on-scroll"
              style={{
                animationDelay: "0.16s",
              }}
            >
              {"Log in to continue."}
            </h1>
            <p
              className="hero-subtitle animate-on-scroll"
              style={{
                animationDelay: "0.24s",
              }}
            >
              {t.permissionSubtitle}
            </p>
            <div
              className="hero-actions animate-on-scroll"
              style={{
                animationDelay: "0.32s",
              }}
            >
              {a ? (
                <a href="/pricing" className="btn-primary">
                  {"View Plans"}
                </a>
              ) : (
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => Rt(s)}
                >
                  {"Log In"}
                </button>
              )}
              <a href={t.listHref} className="btn-secondary">
                {t.backToCatalogLabel}
              </a>
            </div>
          </div>
        </section>
      );
    if (l.status === Me.error || !g)
      return (
        <section className="hero-section curriculum-hero contentful-course-hero curriculum-hero-no-side">
          <div className="hero-copy">
            <div
              className="eyebrow animate-on-scroll"
              style={{
                animationDelay: "0.08s",
              }}
            >
              <span className="dot" />
              {t.notFoundEyebrow}
            </div>
            <h1
              className="hero-title animate-on-scroll"
              style={{
                animationDelay: "0.16s",
              }}
            >
              {t.notFoundTitle}
            </h1>
            <p
              className="hero-subtitle animate-on-scroll"
              style={{
                animationDelay: "0.24s",
              }}
            >
              {l.error || t.notFoundFallback}
            </p>
            <div
              className="hero-actions animate-on-scroll"
              style={{
                animationDelay: "0.32s",
              }}
            >
              <a href={t.listHref} className="btn-primary">
                {t.backToCatalogLabel}
              </a>
            </div>
          </div>
        </section>
      );
    const W = gs(vs, t.dateValue(g), "Migrated"),
      ne = g.id || g.slug || t.labelLower;
    return jsxRuntime.jsxs(jsxRuntime.Fragment, {
      children: [
        <section className="hero-section curriculum-hero contentful-course-hero">
          <div className="hero-copy">
            <div
              className="hero-brand-orb animate-on-scroll"
              style={{
                animationDelay: "0.08s",
              }}
            >
              {jsxRuntime.jsx(vn, {
                mark: X,
                fallback: t.contentKind === "tutorial" ? "book" : "orb",
              })}
              <span className="sr-only">{t.category(g)}</span>
            </div>
            <h1
              className="hero-title animate-on-scroll word-stagger-container"
              style={{
                animationDelay: "0.16s",
              }}
            >
              <span className="title-muted hero-title-line">
                <span className="word-stagger">
                  {$e(g.title, `tutorial-title-${ne}`)}
                </span>
              </span>
            </h1>
            <p
              className="hero-subtitle animate-on-scroll"
              style={{
                animationDelay: "0.24s",
              }}
            >
              {Bt(g.description || g.excerpt, t.defaultDescription)}
            </p>
            <div
              className="contentful-course-stats contentful-course-hero-stats animate-on-scroll"
              style={{
                animationDelay: "0.3s",
              }}
            >
              <span>{t.readTime(g)}</span>
              {W && <span>{W}</span>}
              {g.contentAccessLevel && (
                <span>
                  {g.contentAccessLevel}
                  {" access"}
                </span>
              )}
            </div>
            <div
              className="hero-actions animate-on-scroll"
              style={{
                animationDelay: "0.36s",
              }}
            >
              {v ? (
                jsxRuntime.jsx(pn, {
                  href: t.lessonHref(g, v),
                  children: t.startLabel,
                })
              ) : (
                <a href={t.listHref} className="btn-primary">
                  {t.backToCatalogLabel}
                </a>
              )}
            </div>
            {jsxRuntime.jsx(bn, {})}
          </div>
          {jsxRuntime.jsx(xn, {
            course: g,
            previewLesson: w,
            playHref: v ? t.lessonHref(g, v) : "",
            playLabel: `Play ${Bt(v?.title, "first lesson")}`,
          })}
        </section>,
        jsxRuntime.jsx(yn, {}),
        jsxRuntime.jsx(wn, {
          course: g,
          lessons: b,
          hrefForLesson: t.lessonHref,
          headingIdPrefix: t.previewHeadingIdPrefix,
          headingEyebrow: t.previewHeadingEyebrow,
          heading: t.previewHeading,
          description: t.previewDescription,
          pageAriaLabel: t.pageAriaLabel,
          previousAriaLabel: t.previousAriaLabel,
          nextAriaLabel: t.nextAriaLabel,
          canReadProtectedContent: u,
          onRequestPreviewAccess: d,
        }),
        <section
          id="lessons"
          className="curriculum-section curriculum-section-last contentful-course-outline-section"
        >
          {jsxRuntime.jsx(jn, {
            id: `${t.outlineIdPrefix}-${ne}`,
            eyebrow: t.outlineEyebrow,
            heading: t.outlineHeading,
            description: t.outlineDescription,
            animationDelay: "0.1s",
          })}
          <div className="designcode-terminal-crt-wrap contentful-lesson-outline-crt-wrap">
            <div
              className="designcode-crt-shell designcode-terminal-monitor contentful-lesson-outline-shell"
              role="region"
              aria-label="Tutorial outline"
            >
              <Mn id={t.outlineCrtId} />
              <Bn label="DesignCode tutorial monitor" />
              <div
                className="contentful-lesson-outline-monitor-bar"
                aria-hidden="true"
              >
                <span>
                  <span className="payment-dot" />
                  {t.outlineSignalLabel}
                </span>
                <span>
                  {String(b.length).padStart(2, "0")}
                  {" lessons"}
                </span>
              </div>
              <div className="designcode-crt-bezel contentful-lesson-outline-bezel">
                <div
                  className="designcode-crt-screen contentful-lesson-outline-screen"
                  style={{
                    "--designcode-crt-filter": `url("#${t.outlineCrtId}")`,
                  }}
                >
                  <div
                    className="designcode-crt-shader contentful-lesson-outline-crt-shader"
                    ref={m}
                    aria-hidden="true"
                  />
                  <div
                    className="designcode-crt-glass contentful-lesson-outline-crt-glass"
                    aria-hidden="true"
                  />
                  <div className={B}>
                    <ol className="contentful-lesson-list">
                      {b.map((ue, je) => {
                        const ce = G === ue.key;
                        return (
                          <li key={ue.key}>
                            <button
                              type="button"
                              className={`spotlight-card contentful-lesson-row contentful-lesson-row-detailed${ce ? " is-selected" : ""}`}
                              aria-label={`Preview lesson ${je + 1}: ${ue.title}`}
                              aria-pressed={ce}
                              onClick={() => C(ue.key, I)}
                              onFocus={() => {
                                S || I(ue.key);
                              }}
                              onMouseEnter={() => {
                                S || I(ue.key);
                              }}
                            >
                              <span className="contentful-lesson-index">
                                {String(je + 1).padStart(2, "0")}
                              </span>
                              <span className="contentful-lesson-copy">
                                <span className="contentful-lesson-title">
                                  {ue.title}
                                </span>
                                <Nn lesson={ue} course={g} />
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                    <Sn
                      course={g}
                      lesson={A}
                      hrefForLesson={t.lessonHref}
                      lessonIndex={Z}
                      onBack={S ? () => ee("list") : null}
                    />
                  </div>
                </div>
              </div>
              <div
                className="contentful-lesson-outline-monitor-foot"
                aria-hidden="true"
              >
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        </section>,
        <Tn
          course={g}
          lessons={p.lessons}
          resources={p.resources}
          id={t.resourcesId}
          titleId={t.resourcesTitleId}
          eyebrow={t.resourcesEyebrow}
          heading={t.resourcesHeading}
          description={t.resourcesDescription}
          resourceAriaLabel={t.resourcesAriaLabel}
          canDownloadFiles={u}
          onLockedDownload={d}
        />,
        jsxRuntime.jsx(kn, {
          id: t.terminalId,
          className: "contentful-course-terminal-section",
          kicker: t.terminalKicker,
          headlineSentences: t.terminalHeadlineSentences,
          starterMessages: z,
          promptSuggestions: we,
          progressSteps: V,
          context: oe,
          loadingMessage: t.terminalLoadingMessage,
          inputAriaLabel: `Ask about ${g.title}`,
          description: t.terminalDescription,
        }),
        <An
          course={g}
          lessons={b}
          id={t.toolsId}
          titleId={`${t.toolsTitleIdPrefix}-${ne}`}
          eyebrow={t.toolsEyebrow}
          heading={t.toolsHeading}
          description={t.toolsDescription}
          ariaLabel={`${Bt(g?.title, t.label)} tool stack`}
        />,
      ],
    });
  };
  return (
    <div
      ref={f}
      className={`page curriculum-page curriculum-detail-page contentful-course-page ${t.detailPageClassName}`}
    >
      {jsxRuntime.jsx($s, {})}
      <div className="app-shell">
        <div className="background-grid" />
        {jsxRuntime.jsx(lt, {})}
        {jsxRuntime.jsx(ct, {
          pathname: s,
          isLoggedIn: a,
          userEmail: o,
          subNavKey: t.detailSubNavKey,
          subNavEdit: g
            ? {
                course: g,
                contentKind: t.contentKind,
              }
            : null,
        })}
        <main id="top">
          {le()}
          {jsxRuntime.jsx(ut, {})}
        </main>
      </div>
    </div>
  );
}
function Io({
  pathname: s = "/tutorials",
  tutorialSlug: n = "",
  lessonSlug: c = "",
  contentKind: a = "tutorial",
  isLoggedIn: o = !1,
  currentUser: u = null,
  userEmail: d = "",
  hasMemberAccess: t = !1,
  onRequestDownloadAccess: f = null,
}) {
  const m = js(a),
    l = React.useRef(null),
    g = React.useRef(null),
    b = ps(m.contentKind, n),
    p = React.useMemo(() => {
      const le = decodeURIComponent(c || "");
      if (!le) return [];
      const W = decodeURIComponent(n || ""),
        ne = Hs(le);
      return Array.from(
        new Set([le, ne, W && ne ? `${W}/${ne}` : ""].filter(Boolean)),
      );
    }, [c, n]),
    v = Bs(p);
  fs(l);
  const i = b.content,
    w = v.section,
    U = decodeURIComponent(c || ""),
    I = React.useMemo(
      () =>
        qs(i, {
          activeSection: w,
          activeSlug: U,
        }),
      [i, w, U],
    ),
    G = w || Ws(I, U),
    Z = React.useMemo(() => Ys(I, U, m.slug(i) || n), [I, U, m, i, n]),
    A = Us(w),
    S = React.useMemo(() => ms(A), [A]),
    C = React.useMemo(
      () =>
        Ks(w, G, Bt(w?.title || G?.title, "Lesson"), {
          contentKind: m.contentKind,
          parentId: i?.id || i?.docId || "",
          parentSlug: m.slug(i) || n,
          tutorialId: i?.id || i?.docId || "",
          tutorialSlug: m.slug(i) || n,
        }),
      [m, G, w, n, i],
    ),
    ee = React.useMemo(
      () =>
        C.length
          ? [
              ...S,
              {
                id: "downloads",
                title: "Downloads",
                level: 2,
                lineNumber: -1,
              },
            ]
          : S,
      [C.length, S],
    ),
    B = bs(v.error),
    q = b.status === Me.loading,
    z = v.status === Me.loading,
    we = m.contentKind === "tutorial",
    V = `${m.listHref}/${Gs(n)}`,
    oe = React.useMemo(
      () => ({
        backLabel: m.backToDetailLabel,
        sectionLabel: m.sidebarLabel,
        parentHrefBuilder: m.href,
        lessonHrefBuilder: m.lessonHref,
      }),
      [m],
    ),
    re = React.useMemo(() => {
      if (!i) return null;
      const le = w || G;
      return {
        context: m.sectionTerminalChatContext(i, I, le),
      };
    }, [m, G, I, w, i]);
  (xs(re),
    jt(l),
    React.useEffect(() => {
      i && G
        ? wt(s, m.sectionSeoMetadata(i, G, s))
        : i && wt(s, m.seoMetadata(i, s));
    }, [m, G, s, i]));
  const X = () =>
    q || z ? (
      <Cn
        tutorial={i}
        lessons={I}
        tutorialSlug={n}
        activeLessonSlug={U}
        fallbackHref={V}
        navigationProps={oe}
      />
    ) : v.status === Me.error && B ? (
      jsxRuntime.jsxs(jsxRuntime.Fragment, {
        children: [
          <section className="curriculum-section curriculum-book-section curriculum-book-section-detail contentful-lesson-section blog-lesson-section">
            <Kt
              hero={jsxRuntime.jsxs(jsxRuntime.Fragment, {
                children: [
                  I.length > 0 &&
                    jsxRuntime.jsx(ns, {
                      tutorial: i,
                      lessons: I,
                      activeLessonSlug: U,
                      fallbackHref: V,
                      ...oe,
                    }),
                  Fn(Z || G) && (
                    <Pn section={Z || G} course={i} onLockedPlayClick={Rn} />
                  ),
                ],
              })}
              content={
                <article className="curriculum-book-shell contentful-lesson-shell contentful-lesson-preview-shell">
                  <Ln section={Z} course={i} />
                </article>
              }
            />
          </section>,
          <En
            course={i}
            variant={o ? "upgrade" : "login"}
            onLogin={o ? void 0 : () => Rt(s)}
          />,
        ],
      })
    ) : b.status === Me.error || v.status === Me.error || !i || !w ? (
      <section className="hero-section blog-hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="dot" />
            {m.sectionUnavailableEyebrow}
          </div>
          <h1 className="hero-title">{"This lesson is unavailable."}</h1>
          <p className="hero-subtitle">
            {v.error || b.error || m.sectionUnavailableFallback}
          </p>
          <div className="hero-actions">
            <a href={i ? m.href(i) : m.listHref} className="btn-primary">
              {m.backToDetailLabel}
            </a>
          </div>
        </div>
      </section>
    ) : (
      <section className="curriculum-section curriculum-book-section curriculum-book-section-detail contentful-lesson-section blog-lesson-section">
        <Kt
          tocEntries={ee}
          hero={jsxRuntime.jsxs(jsxRuntime.Fragment, {
            children: [
              jsxRuntime.jsx(ns, {
                tutorial: i,
                lessons: I,
                activeLessonSlug: U,
                fallbackHref: V,
                ...oe,
              }),
              <On
                section={w}
                video={Hn(w)}
                poster={$n(w, i, 1600)}
                canTrackProgress={o}
              />,
            ],
          })}
          content={
            <article
              ref={g}
              className="curriculum-book-shell contentful-lesson-shell"
            >
              <Dn section={w} />
              {we
                ? jsxRuntime.jsx(qn, {
                    contentKind: "tutorial",
                    parentId: i.docId || i.id || i.slug,
                    sectionId: w.docId || w.id || w.slug,
                    reloadKey: `${o}:${t}:${u?.uid || d || "guest"}`,
                  })
                : null}
              {A ? (
                <In markdown={A} tocEntries={S} />
              ) : (
                <div className="curriculum-book-content">
                  <p>
                    {"This migrated lesson does not include body notes yet."}
                  </p>
                </div>
              )}
              {jsxRuntime.jsx(zn, {
                files: C,
                canDownloadFiles: t,
                onLockedDownload: f,
              })}
              <Yn
                contentKind={m.contentKind}
                parent={i}
                section={w}
                isLoggedIn={o}
                currentUser={u}
                onRequestLogin={() => Rt(s)}
              />
              {we &&
                jsxRuntime.jsxs(jsxRuntime.Fragment, {
                  children: [
                    jsxRuntime.jsx(
                      _n,
                      {
                        course: i,
                        section: w,
                        contentKind: "tutorial",
                        isLoggedIn: o,
                        onRequestLogin: () => Rt(s),
                      },
                      `homework:${i?.id || i?.slug}:${w?.id || w?.slug}:${u?.uid || o}`,
                    ),
                    <Wn
                      course={i}
                      section={w}
                      contentKind="tutorial"
                      contentRef={g}
                      isLoggedIn={o}
                      onRequestLogin={() => Rt(s)}
                    />,
                  ],
                })}
            </article>
          }
        />
      </section>
    );
  return (
    <div
      ref={l}
      className="page curriculum-page curriculum-detail-page contentful-lesson-page"
    >
      <div className="contentful-lesson-progress" aria-hidden="true">
        <span />
      </div>
      <div className="app-shell">
        <div className="background-grid" />
        {jsxRuntime.jsx(lt, {})}
        {jsxRuntime.jsx(ct, {
          pathname: s,
          isLoggedIn: o,
          userEmail: d,
          subNavKey: m.sectionSubNavKey,
          subNavEdit: i
            ? {
                course: i,
                section: w || G,
                contentKind: m.contentKind,
              }
            : null,
        })}
        <main id="top">
          {X()}
          {jsxRuntime.jsx(ut, {})}
        </main>
      </div>
    </div>
  );
}
export {
  No as ArticleDetailPage,
  Fo as ArticlesPage,
  Do as BlogDetailPage,
  Io as BlogLessonDetailPage,
  Ro as BlogPage,
  Po as CustomerStoryDetailPage,
  Eo as LivestreamsPage,
};
