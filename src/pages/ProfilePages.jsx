import { siteUrl } from "@site/paths";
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
import { r as React, _ as _e, j as jsxRuntime } from "../recovered/runtime.js";
import {
  ag as We,
  I as A,
  ah as Ke,
  ai as Ge,
  aj as qe,
  p as Re,
  t as Ye,
  u as Qe,
  ak as Ze,
  al as Xe,
} from "../recovered/FooterEngravedTerrain-DzLRD0X5.js";
import {
  N as r,
  b as pe,
  b9 as me,
  c as fe,
  bx as je,
  by as De,
  I as ye,
  S as xe,
  bz as Je,
  g as ge,
  U as Ee,
  r as er,
  af as we,
  bd as Le,
  a8 as Oe,
  d as be,
  bA as rr,
  bB as sr,
  bC as tr,
  aL as Be,
  bD as ir,
  aM as or,
  bE as lr,
  F as ar,
  H as cr,
  v as He,
  bF as nr,
  bG as Ie,
  bH as dr,
  b4 as ur,
  bI as hr,
  bJ as pr,
  bK as mr,
  bL as ze,
  bM as fr,
  bN as Ue,
  aK as jr,
  bO as $e,
  bP as xr,
  bQ as gr,
  bR as vr,
  aR as yr,
  bS as wr,
  bT as Me,
  bU as se,
  bV as Ce,
  bW as br,
  bX as Cr,
  aN as Nr,
  O as ve,
  bY as Pr,
  bZ as Sr,
  b_ as kr,
  b$ as Fr,
  c0 as Ar,
} from "../recovered/site.jsx";
import { S as Rr } from "../recovered/SectionDiscussion-xRr6b4-w.js";
const Te = 8,
  Ve = (o) => {
    const c = o.replace("#", "").padEnd(6, "0"),
      p = parseInt(c.slice(0, 2), 16) / 255,
      u = parseInt(c.slice(2, 4), 16) / 255,
      a = parseInt(c.slice(4, 6), 16) / 255;
    return [p, u, a];
  },
  Mr = (o) => {
    const c = (o && o.length ? o : ["#A6C8FF", "#5227FF", "#FF9FFC"]).slice(
        0,
        Te,
      ),
      p = c.length,
      u = [];
    for (let i = 0; i < Te; i += 1) u.push(Ve(c[Math.min(i, c.length - 1)]));
    const a = [0, 0, 0];
    for (let i = 0; i < p; i += 1)
      ((a[0] += u[i][0]), (a[1] += u[i][1]), (a[2] += u[i][2]));
    return (
      (a[0] /= p),
      (a[1] /= p),
      (a[2] /= p),
      {
        arr: u,
        count: p,
        avg: a,
      }
    );
  },
  Tr = `
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`,
  Dr = `
precision highp float;

uniform vec3  iResolution;
uniform vec2  iMouse;
uniform float iTime;

uniform vec3  uColor0;
uniform vec3  uColor1;
uniform vec3  uColor2;
uniform vec3  uColor3;
uniform vec3  uColor4;
uniform vec3  uColor5;
uniform vec3  uColor6;
uniform vec3  uColor7;
uniform int   uColorCount;

uniform vec3  uBgColor;
uniform vec3  uMouseColor;
uniform float uSpeed;
uniform int   uStreakCount;
uniform float uStreakWidth;
uniform float uStreakLength;
uniform float uGlow;
uniform float uDensity;
uniform float uTwinkle;
uniform float uZoom;
uniform float uBgGlow;
uniform float uOpacity;
uniform float uMouseEnabled;
uniform float uMouseStrength;
uniform float uMouseRadius;

varying vec2 vUv;

vec3 palette(float h) {
  int count = uColorCount;
  if (count < 1) count = 1;
  int idx = int(floor(clamp(h, 0.0, 0.999999) * float(count)));
  if (idx <= 0) return uColor0;
  if (idx == 1) return uColor1;
  if (idx == 2) return uColor2;
  if (idx == 3) return uColor3;
  if (idx == 4) return uColor4;
  if (idx == 5) return uColor5;
  if (idx == 6) return uColor6;
  return uColor7;
}

vec3 tanhv(vec3 x) {
  vec3 e = exp(-2.0 * x);
  return (1.0 - e) / (1.0 + e);
}

vec2 sceneC(vec2 frag, vec2 r) {
  vec2 P = (frag + frag - r) / r.x;
  float z = 0.0;
  float d = 1e3;
  vec4 O = vec4(0.0);
  for (int k = 0; k < 39; k++) {
    if (d <= 1e-4) break;
    O = z * normalize(vec4(P, uZoom, 0.0)) - vec4(0.0, 4.0, 1.0, 0.0) / 4.5;
    d = 1.0 - sqrt(length(O * O));
    z += d;
  }
  return vec2(O.x, atan(O.z, O.y));
}

void mainImage(out vec4 o, vec2 C) {
  vec2 r = iResolution.xy;
  vec2 uv0 = (C + C - r) / r.x;
  float T = 0.1 * iTime * uSpeed + 9.0;
  float angRings = max(1.0, floor(6.28318530718 * max(uDensity, 0.05) + 0.5));
  vec2 Y = vec2(5e-3, 6.28318530718 / angRings);

  vec2 c0 = sceneC(C, r);
  vec2 cdx = sceneC(C + vec2(1.0, 0.0), r);
  vec2 cdy = sceneC(C + vec2(0.0, 1.0), r);
  vec2 dCx = cdx - c0;
  vec2 dCy = cdy - c0;
  dCx.y -= 6.28318530718 * floor(dCx.y / 6.28318530718 + 0.5);
  dCy.y -= 6.28318530718 * floor(dCy.y / 6.28318530718 + 0.5);
  vec2 fw = abs(dCx) + abs(dCy);
  C = c0;

  vec2 P = vec2(2.0, 1.0) * uv0 - (r / r.x) * vec2(0.0, 1.0);
  vec4 O = vec4(uBgColor * 90.0 * uBgGlow / (1e3 * dot(P, P) + 6.0), 0.0);

  float mGlow = 0.0;
  if (uMouseEnabled > 0.5) {
    vec2 mN = (iMouse + iMouse - r) / r.x;
    float md = length(uv0 - mN);
    mGlow = exp(-md * md / max(uMouseRadius * uMouseRadius, 1e-4)) * uMouseStrength;
    O.rgb += uMouseColor * mGlow * 0.25;
  }

  float zr = 5e-4 * uStreakWidth;
  vec2 rr = vec2(max(length(fw), 1e-5));
  float tail = 19.0 / max(uStreakLength, 0.05);

  for (int m = 0; m < 16; m++) {
    if (m >= uStreakCount) break;
    float jf = float(m) + 1.0;
    float ic = fract(sin(dot(vec2(jf, floor(C.x / Y.x + 0.5)), vec2(7.0, 11.0)) * 73.0));
    vec2 Pp = C - (T + T * ic) * vec2(0.0, 1.0);
    Pp -= floor(Pp / Y + 0.5) * Y;
    float h = fract(8663.0 * ic);
    vec3 col = palette(h);
    float weight = mix(1.5, 1.0 + sin(T + 7.0 * h + 4.0), uTwinkle);
    weight *= (1.0 + mGlow * 2.0);
    vec2 inner = vec2(length(max(Pp, vec2(-1.0, 0.0))), length(Pp) - zr) - zr;
    vec2 sm = vec2(1.0) - smoothstep(-rr, rr, inner);
    O.rgb += dot(sm, vec2(exp(tail * Pp.y), 3.0)) * col * weight;
    C.x += Y.x / 8.0;
  }

  vec3 colr = sqrt(tanhv(max(O.rgb * uGlow - vec3(0.04, 0.08, 0.02), 0.0)));
  o = vec4(colr, uOpacity);
}

void main() {
  vec4 color;
  mainImage(color, vUv * iResolution.xy);
  gl_FragColor = color;
}
`;
function Er({
  className: o,
  dpr: c,
  paused: p = !1,
  colors: u = ["#A6C8FF", "#5227FF", "#FF9FFC"],
  backgroundColor: a = "#0A29FF",
  speed: i = 0.5,
  streakCount: m = 2,
  streakWidth: h = 1,
  streakLength: f = 1,
  glow: s = 1,
  density: w = 0.6,
  twinkle: R = 1,
  zoom: g = 3,
  backgroundGlow: N = 0.5,
  opacity: v = 1,
  mouseInteraction: P = !0,
  mouseStrength: n = 0.5,
  mouseRadius: j = 1,
  mouseDampening: H = 0.15,
  mixBlendMode: q,
}) {
  const te = React.useRef(null),
    t = React.useRef(null),
    L = React.useRef(null),
    b = React.useRef(null),
    Y = React.useRef(null),
    M = React.useRef(null),
    C = React.useRef([0, 0]),
    I = React.useRef(0);
  return (
    React.useEffect(() => {
      const S = te.current;
      if (!S) return;
      let B = !1,
        _ = () => {};
      return (
        _e(
          async () => {
            const {
              Renderer: W,
              Program: Q,
              Mesh: y,
              Triangle: E,
            } = await import("../recovered/index-BT5qUmHl.js");
            return {
              Renderer: W,
              Program: Q,
              Mesh: y,
              Triangle: E,
            };
          },
          __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
        ).then(({ Renderer: W, Program: Q, Mesh: y, Triangle: E }) => {
          if (B) return;
          const $ = window.matchMedia("(prefers-reduced-motion: reduce)"),
            ie = window.matchMedia("(pointer: coarse)").matches,
            Z = c ?? (window.devicePixelRatio || 1),
            K = new W({
              dpr: Math.min(Z, ie ? 1 : 1.5),
              alpha: !0,
              antialias: !0,
            });
          M.current = K;
          const { gl: O } = K,
            { canvas: T } = O;
          ((T.style.width = "100%"),
            (T.style.height = "100%"),
            (T.style.display = "block"),
            (T.className = "lightfall-canvas"),
            (T.dataset.animationActive = "false"),
            S.appendChild(T));
          const { arr: V, count: ae, avg: ce } = Mr(u),
            X = {
              iResolution: {
                value: [O.drawingBufferWidth, O.drawingBufferHeight, 1],
              },
              iMouse: {
                value: [0, 0],
              },
              iTime: {
                value: 0,
              },
              uColor0: {
                value: V[0],
              },
              uColor1: {
                value: V[1],
              },
              uColor2: {
                value: V[2],
              },
              uColor3: {
                value: V[3],
              },
              uColor4: {
                value: V[4],
              },
              uColor5: {
                value: V[5],
              },
              uColor6: {
                value: V[6],
              },
              uColor7: {
                value: V[7],
              },
              uColorCount: {
                value: ae,
              },
              uBgColor: {
                value: Ve(a),
              },
              uMouseColor: {
                value: ce,
              },
              uSpeed: {
                value: i,
              },
              uStreakCount: {
                value: Math.max(1, Math.min(16, Math.round(m))),
              },
              uStreakWidth: {
                value: h,
              },
              uStreakLength: {
                value: f,
              },
              uGlow: {
                value: s,
              },
              uDensity: {
                value: w,
              },
              uTwinkle: {
                value: R,
              },
              uZoom: {
                value: g,
              },
              uBgGlow: {
                value: N,
              },
              uOpacity: {
                value: v,
              },
              uMouseEnabled: {
                value: P ? 1 : 0,
              },
              uMouseStrength: {
                value: n,
              },
              uMouseRadius: {
                value: j,
              },
            },
            ne = new Q(O, {
              vertex: Tr,
              fragment: Dr,
              uniforms: X,
            });
          L.current = ne;
          const oe = new E(O);
          Y.current = oe;
          const D = new y(O, {
            geometry: oe,
            program: ne,
          });
          b.current = D;
          let G = !1,
            J = !1,
            l = !1;
          const x = (F) => {
              if (((X.iTime.value = F * 0.001), H > 0)) {
                I.current || (I.current = F);
                const U = Math.min(0.05, Math.max(0, (F - I.current) / 1e3));
                I.current = F;
                const ee = Math.max(1e-4, H);
                let re = 1 - Math.exp(-U / ee);
                re > 1 && (re = 1);
                const le = C.current,
                  he = X.iMouse.value;
                ((he[0] += (le[0] - he[0]) * re),
                  (he[1] += (le[1] - he[1]) * re));
              } else I.current = F;
              K.render({
                scene: b.current,
              });
            },
            z = () => {
              const F = S.getBoundingClientRect();
              (K.setSize(F.width, F.height),
                (X.iResolution.value = [
                  O.drawingBufferWidth,
                  O.drawingBufferHeight,
                  1,
                ]),
                !J && G && L.current && b.current && x(performance.now()));
            };
          z();
          const k = new ResizeObserver(z);
          k.observe(S);
          const de = (F) => {
            const U = T.getBoundingClientRect(),
              ee = K.dpr || 1,
              re = (F.clientX - U.left) * ee,
              le = (U.height - (F.clientY - U.top)) * ee;
            ((C.current = [re, le]), H <= 0 && (X.iMouse.value = [re, le]));
          };
          P && T.addEventListener("pointermove", de);
          const Ne = (F) => {
              if (!(!J || l || !L.current || !b.current)) {
                try {
                  x(F);
                } catch (U) {
                  console.error(U);
                }
                t.current = requestAnimationFrame(Ne);
              }
            },
            Pe = () => {
              ((J = !1),
                (T.dataset.animationActive = "false"),
                t.current && cancelAnimationFrame(t.current),
                (t.current = null),
                (I.current = 0));
            },
            ue = () => {
              if (!(!l && !p && !$.matches && G && !document.hidden)) {
                (Pe(), G && L.current && b.current && x(performance.now()));
                return;
              }
              J ||
                ((J = !0),
                (T.dataset.animationActive = "true"),
                (t.current = requestAnimationFrame(Ne)));
            },
            Se = new IntersectionObserver(
              (F) => {
                ((G = F.some((U) => U.isIntersecting)), ue());
              },
              {
                threshold: 0.01,
              },
            ),
            ke = () => ue(),
            Fe = () => ue(),
            Ae = S.getBoundingClientRect();
          ((G = Ae.bottom > 0 && Ae.top < window.innerHeight),
            Se.observe(S),
            document.addEventListener("visibilitychange", ke),
            $.addEventListener?.("change", Fe),
            ue(),
            (_ = () => {
              ((l = !0),
                Pe(),
                P && T.removeEventListener("pointermove", de),
                document.removeEventListener("visibilitychange", ke),
                $.removeEventListener?.("change", Fe),
                Se.disconnect(),
                k.disconnect(),
                T.parentElement === S && S.removeChild(T));
              const F = (U, ee) => {
                U && typeof U[ee] == "function" && U[ee].call(U);
              };
              (F(L.current, "remove"),
                F(Y.current, "remove"),
                F(b.current, "remove"),
                F(M.current, "destroy"),
                (L.current = null),
                (Y.current = null),
                (b.current = null),
                (M.current = null),
                delete T.dataset.animationActive);
            }));
        }),
        () => {
          ((B = !0), _());
        }
      );
    }, [c, p, u, a, i, m, h, f, s, w, R, g, N, v, P, n, j, H]),
    (
      <div
        ref={te}
        className={`lightfall-container ${o ?? ""}`}
        style={{
          ...(q && {
            mixBlendMode: q,
          }),
        }}
      />
    )
  );
}
const Lr = (o = 0, c = []) =>
  Math.max(0, Number(o || 0) || 0, Array.isArray(c) ? c.length : 0);
async function loadCommunityProjects() {
  try {
    const response = await We({ limit: 96 });
    return response?.payload?.projects || [];
  } catch (error) {
    const response = await fetch(siteUrl("/data/community-projects.json")).catch(() => null);
    if (!response?.ok) throw error;
    const snapshot = await response.json().catch(() => null);
    if (!Array.isArray(snapshot?.projects)) throw error;
    return snapshot.projects;
  }
}

function Kr({
  pathname: o = "/projects",
  isLoggedIn: c = !1,
  userEmail: p = "",
}) {
  const u = React.useRef(null),
    [a, i] = React.useState(() => ({
      status: r.loading,
      projects: [],
      error: "",
    })),
    [m, h] = React.useState("all"),
    [f, s] = React.useState("");
  React.useEffect(() => {
    let n = !1;
    return (
      loadCommunityProjects()
        .then((projects) => {
          n ||
            i({
              status: r.ready,
              projects,
              error: "",
            });
        })
        .catch((j) => {
          n ||
            i({
              status: r.error,
              projects: [],
              error:
                j instanceof Error
                  ? j.message
                  : "Community projects could not load.",
            });
        }),
      () => {
        n = !0;
      }
    );
  }, []);
  const w = a.projects,
    R = React.useMemo(() => {
      const n = f.trim().toLowerCase();
      return w.filter((j) =>
        m !== "all" && j.contentKind !== m
          ? !1
          : n
            ? [
                j.projectTitle,
                j.projectDescription,
                j.ownerDisplayName,
                j.courseTitle,
                j.sectionTitle,
              ]
                .join(" ")
                .toLowerCase()
                .includes(n)
            : !0,
      );
    }, [m, w, f]),
    g = w.filter((n) => n.contentKind !== "tutorial").length,
    N = w.filter((n) => n.contentKind === "tutorial").length,
    v = new Set(
      w
        .map((n) => n.uid || n.ownerUserSlug || n.ownerDisplayName)
        .filter(Boolean),
    ).size,
    P = [
      {
        key: "all",
        label: "All",
        count: w.length,
      },
      {
        key: "course",
        label: "Courses",
        count: g,
      },
      {
        key: "tutorial",
        label: "Tutorials",
        count: N,
      },
    ];
  return (
    pe(u, ".animate-on-scroll", me),
    React.useEffect(() => {
      fe(o, {
        title: je("Community Projects", "DesignCode"),
        description:
          "Browse verified DesignCode homework projects from courses and tutorials, including source files, screenshots, and member profiles.",
        path: "/projects",
        image: "/og/curriculum.png",
        imageAlt: "DesignCode community projects",
      });
    }, [o]),
    (
      <div ref={u} className="page curriculum-page community-projects-page">
        <div className="app-shell">
          <De />
          <div className="background-grid" />
          {jsxRuntime.jsx(ye, {})}
          {jsxRuntime.jsx(xe, {
            pathname: o,
            isLoggedIn: c,
            userEmail: p,
            subNavKey: "projects",
          })}
          <main id="top">
            <section className="curriculum-section community-projects-section">
              <header className="community-projects-header animate-on-scroll">
                <p className="pricing-pill">{"Community Projects"}</p>
                <h1>{"Projects built by members"}</h1>
                <p>
                  {
                    "Verified homework submissions from DesignCode courses and tutorials."
                  }
                </p>
                <dl
                  className="community-projects-stats"
                  aria-label="Project community stats"
                >
                  <div>
                    <dt>{"Projects"}</dt>
                    <dd>{w.length}</dd>
                  </div>
                  <div>
                    <dt>{"Courses"}</dt>
                    <dd>{g}</dd>
                  </div>
                  <div>
                    <dt>{"Tutorials"}</dt>
                    <dd>{N}</dd>
                  </div>
                  <div>
                    <dt>{"Makers"}</dt>
                    <dd>{v}</dd>
                  </div>
                </dl>
              </header>
              <div className="community-projects-toolbar animate-on-scroll">
                <div
                  className="community-projects-filters"
                  role="group"
                  aria-label="Project filters"
                >
                  {P.map((n) => (
                    <button
                      key={n.key}
                      type="button"
                      className={m === n.key ? "is-active" : ""}
                      onClick={() => h(n.key)}
                    >
                      <span>{n.label}</span>
                      <em>{n.count}</em>
                    </button>
                  ))}
                </div>
                <label className="community-projects-search">
                  <A
                    icon="solar:magnifer-linear"
                    width={16}
                    height={16}
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={f}
                    onChange={(n) => s(n.target.value)}
                    placeholder="Search projects"
                  />
                </label>
              </div>
              {a.status === r.loading && (
                <article className="spotlight-card curriculum-empty-state community-projects-empty">
                  <p className="pricing-pill">{"Loading"}</p>
                  <h3>{"Loading projects."}</h3>
                  <p>{"Reading verified public homework projects."}</p>
                </article>
              )}
              {a.status === r.error && (
                <article className="spotlight-card curriculum-empty-state community-projects-empty">
                  <p className="pricing-pill">{"Projects"}</p>
                  <h3>{"Projects could not load."}</h3>
                  <p>{a.error}</p>
                </article>
              )}
              {a.status === r.ready && R.length > 0 && (
                <div className="community-project-grid">
                  {R.map((n) => (
                    <Je key={n.id} project={n} />
                  ))}
                </div>
              )}
              {a.status === r.ready && R.length === 0 && (
                <article className="spotlight-card curriculum-empty-state community-projects-empty">
                  <p className="pricing-pill">{"Projects"}</p>
                  <h3>{"No projects matched."}</h3>
                  <p>
                    {w.length
                      ? "Try another search or filter."
                      : "Verified homework projects will appear here when members publish them."}
                  </p>
                </article>
              )}
            </section>
            {jsxRuntime.jsx(ge, {})}
          </main>
        </div>
      </div>
    )
  );
}
function Gr({
  pathname: o = "/projects",
  projectId: c = "",
  isLoggedIn: p = !1,
  userEmail: u = "",
  currentUser: a = null,
}) {
  const i = React.useRef(null),
    m = be(c || ""),
    [h, f] = React.useState(() => ({
      status: r.loading,
      project: null,
      error: "",
    }));
  React.useEffect(() => {
    let M = !1;
    return m
      ? (Promise.resolve()
          .then(
            () => (
              M ||
                f((C) => ({
                  ...C,
                  status: r.loading,
                  error: "",
                })),
              Ke({
                projectId: m,
              })
            ),
          )
          .then((C) => {
            M ||
              f({
                status: r.ready,
                project: C?.payload?.project || null,
                error: "",
              });
          })
          .catch((C) => {
            M ||
              f({
                status: r.error,
                project: null,
                error:
                  C instanceof Error ? C.message : "Project could not load.",
              });
          }),
        () => {
          M = !0;
        })
      : (Promise.resolve().then(() => {
          M ||
            f({
              status: r.error,
              project: null,
              error: "Missing project id.",
            });
        }),
        () => {
          M = !0;
        });
  }, [m]);
  const s = h.project,
    w = rr(s || {}),
    R = sr(s || {}),
    g = tr(s || {}),
    N = Be(s?.verifiedAt || s?.submittedAt),
    v = ir(s || {}),
    P = s?.contentKind === "tutorial",
    n = s?.courseSlug || "",
    j = s?.sectionSlug || "",
    H = or(P ? "" : n),
    q = lr(P ? n : ""),
    te = ar(j),
    t = P ? q.tutorial : H.course,
    L = te.section,
    b = React.useMemo(() => L || (!t || !j ? null : cr(He(t), j)), [t, L, j]);
  (pe(i, ".animate-on-scroll", me),
    React.useEffect(() => {
      const M = s?.projectTitle || "Community Project";
      fe(o, {
        title: je(M, "Projects"),
        description: Ie(
          s?.projectDescription ||
            s?.verificationSummary ||
            "View a verified DesignCode community homework project.",
          "View a verified DesignCode community homework project.",
        ),
        path: s?.id ? nr(s) : o,
        image: s?.thumbnailUrl || "/og/curriculum.png",
        imageAlt: `${M} project`,
      });
    }, [o, s]));
  const Y = () => {
    if (h.status === r.loading)
      return (
        <article className="spotlight-card curriculum-empty-state community-projects-empty">
          <p className="pricing-pill">{"Project"}</p>
          <h1>{"Loading project."}</h1>
          <p>{"Reading the verified public project record."}</p>
        </article>
      );
    if (h.status === r.error || !s)
      return (
        <article className="spotlight-card curriculum-empty-state community-projects-empty">
          <p className="pricing-pill">{"Project"}</p>
          <h1>{"Project could not load."}</h1>
          <p>{h.error || "This project is unavailable."}</p>
          <a href="/projects" className="btn-primary">
            {"Back to projects"}
          </a>
        </article>
      );
    const M = s.projectTitle || "Homework project",
      C =
        s.projectDescription ||
        s.verificationSummary ||
        "Verified homework submission.",
      I = Pr(s),
      S = Sr(s),
      B = s.ownerDisplayName || "DesignCode Member",
      _ = Ce(B),
      W = s.score ? `${s.score}%` : "Passed",
      Q = s.sourceUrl
        ? "Source file"
        : s.projectUrl
          ? "Live project"
          : s.artifactUrl
            ? "Artifact"
            : s.repositoryUrl
              ? "Repository"
              : "Unavailable",
      y = Array.isArray(s.checklist) && s.checklist.length > 0;
    return jsxRuntime.jsxs(jsxRuntime.Fragment, {
      children: [
        <section className="hero-section templates-library-hero templates-detail-hero project-detail-hero">
          <div className="templates-detail-hero-layout">
            <div className="hero-copy templates-detail-hero-copy project-detail-hero-copy animate-on-scroll">
              <nav
                className="templates-detail-breadcrumb"
                aria-label="Project breadcrumb"
              >
                <a href="/projects">{"Projects"}</a>
                <A
                  icon="solar:alt-arrow-right-linear"
                  width={13}
                  height={13}
                  aria-hidden="true"
                />
                {g ? (
                  <a href={g}>{v.courseTitle}</a>
                ) : (
                  <span>{v.courseTitle}</span>
                )}
              </nav>
              <h1 className="hero-title">{M}</h1>
              <div
                className="templates-detail-product-meta project-detail-product-meta"
                aria-label="Project metadata"
              >
                {R ? (
                  <a href={R} className="templates-detail-product-author">
                    <span
                      className="templates-detail-product-avatar"
                      aria-hidden="true"
                    >
                      {s.ownerAvatarUrl
                        ? jsxRuntime.jsx(se, {
                            src: s.ownerAvatarUrl,
                            preferredWidth: 96,
                            sizes: "32px",
                            alt: "",
                            loading: "lazy",
                            decoding: "async",
                          })
                        : _}
                    </span>
                    <span>{B}</span>
                  </a>
                ) : (
                  <span className="templates-detail-product-author">
                    <span
                      className="templates-detail-product-avatar"
                      aria-hidden="true"
                    >
                      {s.ownerAvatarUrl
                        ? jsxRuntime.jsx(se, {
                            src: s.ownerAvatarUrl,
                            preferredWidth: 96,
                            sizes: "32px",
                            alt: "",
                            loading: "lazy",
                            decoding: "async",
                          })
                        : _}
                    </span>
                    <span>{B}</span>
                  </span>
                )}
                <span className="templates-detail-product-badge">{I}</span>
                <span>
                  <A
                    icon="solar:verified-check-linear"
                    width={14}
                    height={14}
                    aria-hidden="true"
                  />
                  {N || "Verified"}
                </span>
                <span>
                  <A
                    icon="solar:medal-ribbons-star-linear"
                    width={14}
                    height={14}
                    aria-hidden="true"
                  />
                  {W}
                </span>
              </div>
            </div>
            <div
              className="templates-detail-hero-actions project-detail-hero-actions animate-on-scroll"
              aria-label="Project actions"
            >
              {w ? (
                <a
                  href={w}
                  className="templates-detail-hero-action is-primary"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{"Open project"}</span>
                  <A
                    icon="solar:arrow-right-up-linear"
                    width={16}
                    height={16}
                    aria-hidden="true"
                  />
                </a>
              ) : null}
              {R ? (
                <a
                  href={R}
                  className="templates-detail-hero-action is-secondary"
                >
                  <A
                    icon="solar:user-linear"
                    width={16}
                    height={16}
                    aria-hidden="true"
                  />
                  <span>{"Maker"}</span>
                </a>
              ) : null}
              {g ? (
                <a
                  href={g}
                  className="templates-detail-hero-action is-secondary"
                >
                  <A
                    icon="solar:notebook-bookmark-linear"
                    width={16}
                    height={16}
                    aria-hidden="true"
                  />
                  <span>{"Section"}</span>
                </a>
              ) : null}
            </div>
          </div>
        </section>,
        <section
          id="project"
          className="templates-library-section project-detail-preview-section"
        >
          <article className="spotlight-card templates-detail-preview-card project-detail-preview-card animate-on-scroll">
            <div className="templates-detail-preview-toolbar project-detail-preview-toolbar">
              <div className="templates-detail-preview-status">
                <span
                  className="templates-detail-preview-dot"
                  aria-hidden="true"
                />
                <span>{I}</span>
              </div>
              <div className="project-detail-preview-context">
                <span>{Q}</span>
                {N ? <span>{N}</span> : null}
              </div>
            </div>
            <div className="project-detail-preview-stage">
              {jsxRuntime.jsx(kr, {
                project: s,
                className: "project-detail-preview-media",
                decorative: !1,
                alt: `${M} preview`,
              })}
            </div>
          </article>
        </section>,
        <section className="templates-library-section templates-detail-info-section project-detail-info-section">
          <div className="templates-detail-info-layout">
            <article className="spotlight-card templates-detail-about-card project-detail-about-card animate-on-scroll">
              <div className="templates-detail-about-copy">
                <p>{C}</p>
                {s.verificationSummary && s.verificationSummary !== C ? (
                  <p>{s.verificationSummary}</p>
                ) : null}
              </div>
            </article>
            <aside className="templates-detail-side-stack">
              <article className="spotlight-card templates-detail-author-card project-detail-maker-card animate-on-scroll">
                <p className="templates-detail-card-kicker">{"Maker"}</p>
                {R ? (
                  <a
                    href={R}
                    className="templates-detail-author-link"
                    aria-label={`View ${B} profile`}
                  >
                    <span className="templates-detail-author-identity">
                      <span
                        className="templates-detail-author-avatar"
                        aria-hidden="true"
                      >
                        {s.ownerAvatarUrl
                          ? jsxRuntime.jsx(se, {
                              src: s.ownerAvatarUrl,
                              preferredWidth: 160,
                              sizes: "44px",
                              alt: "",
                              loading: "lazy",
                              decoding: "async",
                            })
                          : _}
                      </span>
                      <span>
                        <strong>{B}</strong>
                        <small>{"Community project"}</small>
                      </span>
                    </span>
                    <A
                      icon="solar:arrow-right-up-linear"
                      width={14}
                      height={14}
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <span className="templates-detail-author-identity">
                    <span
                      className="templates-detail-author-avatar"
                      aria-hidden="true"
                    >
                      {s.ownerAvatarUrl
                        ? jsxRuntime.jsx(se, {
                            src: s.ownerAvatarUrl,
                            preferredWidth: 160,
                            sizes: "44px",
                            alt: "",
                            loading: "lazy",
                            decoding: "async",
                          })
                        : _}
                    </span>
                    <span>
                      <strong>{B}</strong>
                      <small>{"Community project"}</small>
                    </span>
                  </span>
                )}
              </article>
              <article className="spotlight-card templates-detail-spec-card project-detail-spec-card animate-on-scroll">
                <p className="templates-detail-card-kicker">{"Information"}</p>
                <dl className="templates-detail-meta-grid project-detail-meta-grid">
                  <div>
                    <dt>{"Type"}</dt>
                    <dd>{I}</dd>
                  </div>
                  <div>
                    <dt>{S}</dt>
                    <dd>{v.label || "DesignCode lesson"}</dd>
                  </div>
                  <div>
                    <dt>{"Verified"}</dt>
                    <dd>{N || "Verified"}</dd>
                  </div>
                  <div>
                    <dt>{"Score"}</dt>
                    <dd>{W}</dd>
                  </div>
                  <div>
                    <dt>{"Source"}</dt>
                    <dd>
                      {w ? (
                        <a
                          className="project-detail-meta-link"
                          href={w}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {Q}
                        </a>
                      ) : (
                        Q
                      )}
                    </dd>
                  </div>
                </dl>
              </article>
            </aside>
          </div>
        </section>,
        (s.verificationSummary || y || v.hasContext) && (
          <section className="templates-library-section project-detail-verification-section">
            <div className="templates-detail-section-head">
              <div>
                <h2>{"Submission review"}</h2>
              </div>
            </div>
            <div className="project-detail-verification-layout">
              {v.hasContext ? (
                <Fr
                  course={t}
                  lesson={b}
                  href={g}
                  courseContext={v}
                  sectionLabel={S}
                />
              ) : null}
              {s.verificationSummary || y ? (
                <article className="spotlight-card project-detail-verification-card animate-on-scroll">
                  <div>
                    <p className="templates-detail-card-kicker">
                      {"Verification"}
                    </p>
                    {s.verificationSummary ? (
                      <p>{s.verificationSummary}</p>
                    ) : (
                      <p>
                        {"This project passed the required homework checks."}
                      </p>
                    )}
                  </div>
                  {y ? (
                    <ul>
                      {s.checklist.map((E, $) => (
                        <li key={`${E.label || "check"}-${$}`}>
                          <A
                            icon={
                              E.passed
                                ? "solar:check-circle-bold"
                                : "solar:danger-triangle-linear"
                            }
                            width={16}
                            height={16}
                            aria-hidden="true"
                          />
                          <span>{E.label || "Project requirement"}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ) : null}
            </div>
          </section>
        ),
        <section className="templates-library-section templates-detail-comments-section project-detail-comments-section">
          <Rr
            contentKind="project"
            parent={s}
            section={s}
            isLoggedIn={p}
            currentUser={a}
            onRequestLogin={() => we(o)}
          />
        </section>,
      ],
    });
  };
  return (
    <div
      ref={i}
      className="page templates-library-page templates-detail-page project-detail-page"
    >
      <div className="app-shell">
        <div className="background-grid" />
        {jsxRuntime.jsx(ye, {})}
        {jsxRuntime.jsx(xe, {
          pathname: o,
          isLoggedIn: p,
          userEmail: u,
          subNavKey: "projectDetail",
        })}
        <main id="top">
          {Y()}
          {jsxRuntime.jsx(ge, {})}
        </main>
      </div>
    </div>
  );
}
const Or = (o = "") => {
    const c = be(o).replace(/^\/+|\/+$/g, "");
    return c ? Ar(c) : "";
  },
  Br = (o = {}) =>
    !o || o.sourceType !== "author"
      ? ""
      : Or(o.docId || o.id || o.contentfulId || o.slug || o.userSlug || ""),
  Hr = ({
    authorId: o = "",
    isFollowable: c = !1,
    currentUser: p = null,
    initialFollowersCount: u = 0,
  } = {}) => {
    const [a, i] = React.useState(() => ({
      status: r.ready,
      following: !1,
      followersCount: Math.max(0, Number(u || 0) || 0),
      error: "",
    }));
    return (
      React.useEffect(() => {
        let m = !1;
        const h = Math.max(0, Number(u || 0) || 0);
        return !c || !o
          ? (Promise.resolve().then(() => {
              m ||
                i({
                  status: r.ready,
                  following: !1,
                  followersCount: h,
                  error: "",
                });
            }),
            () => {
              m = !0;
            })
          : !p?.uid || !Re
            ? (Promise.resolve().then(() => {
                m ||
                  i({
                    status: r.ready,
                    following: !1,
                    followersCount: h,
                    error: "",
                  });
              }),
              () => {
                m = !0;
              })
            : (Promise.resolve()
                .then(
                  () => (
                    m ||
                      i((f) => ({
                        ...f,
                        status: r.loading,
                        followersCount: h,
                        error: "",
                      })),
                    Ye(Qe(Re, "users", p.uid, "following", o))
                  ),
                )
                .then((f) => {
                  m ||
                    i({
                      status: r.ready,
                      following: f.exists(),
                      followersCount: h,
                      error: "",
                    });
                })
                .catch((f) => {
                  m ||
                    i({
                      status: r.error,
                      following: !1,
                      followersCount: h,
                      error:
                        f instanceof Error
                          ? f.message
                          : "Follow status could not load.",
                    });
                }),
              () => {
                m = !0;
              });
      }, [o, p?.uid, u, c]),
      [a, i]
    );
  },
  Ir = (o = "", c = !1) => {
    const [p, u] = React.useState(() => ({
      status: c ? r.loading : r.ready,
      followers: [],
      error: "",
    }));
    return (
      React.useEffect(() => {
        let a = !1;
        return !c || !o
          ? (Promise.resolve().then(() => {
              a ||
                u({
                  status: r.ready,
                  followers: [],
                  error: "",
                });
            }),
            () => {
              a = !0;
            })
          : (Promise.resolve()
              .then(
                () => (
                  a ||
                    u((i) => ({
                      ...i,
                      status: r.loading,
                      error: "",
                    })),
                  Ze({
                    authorId: o,
                  })
                ),
              )
              .then((i) => {
                const m = Array.isArray(i?.payload?.followers)
                  ? i.payload.followers
                  : [];
                a ||
                  u({
                    status: r.ready,
                    followers: m,
                    error: "",
                  });
              })
              .catch((i) => {
                a ||
                  u({
                    status: r.error,
                    followers: [],
                    error:
                      i instanceof Error
                        ? i.message
                        : "Followers could not load.",
                  });
              }),
            () => {
              a = !0;
            });
      }, [o, c]),
      p
    );
  },
  zr = ({ isLoggedIn: o = !1, currentUser: c = null } = {}) => {
    const [p, u] = React.useState(() => ({
      status: o ? r.loading : r.ready,
      following: [],
      courses: [],
      error: "",
    }));
    return (
      React.useEffect(() => {
        let a = !1;
        return !o || !c?.uid
          ? (Promise.resolve().then(() => {
              a ||
                u({
                  status: r.ready,
                  following: [],
                  courses: [],
                  error: "",
                });
            }),
            () => {
              a = !0;
            })
          : (Promise.resolve()
              .then(
                () => (
                  a ||
                    u((i) => ({
                      ...i,
                      status: r.loading,
                      error: "",
                    })),
                  qe()
                ),
              )
              .then((i) => {
                const m = i?.payload || {};
                a ||
                  u({
                    status: r.ready,
                    following: Array.isArray(m.following) ? m.following : [],
                    courses: Array.isArray(m.courses) ? m.courses : [],
                    error: "",
                  });
              })
              .catch((i) => {
                a ||
                  u({
                    status: r.error,
                    following: [],
                    courses: [],
                    error:
                      i instanceof Error
                        ? i.message
                        : "Your following feed could not load.",
                  });
              }),
            () => {
              a = !0;
            });
      }, [c?.uid, o]),
      p
    );
  };
function Ur({ follower: o = {} }) {
  const c = ze(o, "DesignCode Member"),
    p = Ue(o),
    u = $e(o),
    a = p ? `/u/${ve(p)}` : "",
    i = jsxRuntime.jsxs(jsxRuntime.Fragment, {
      children: [
        <span className="user-profile-follower-avatar" aria-hidden="true">
          {u
            ? jsxRuntime.jsx(se, {
                src: u,
                preferredWidth: 160,
                sizes: "44px",
                alt: "",
                loading: "lazy",
                decoding: "async",
              })
            : Ce(c)}
        </span>,
        <span>
          <strong>{c}</strong>
          <em>{p ? `@${p}` : "DesignCode Member"}</em>
        </span>,
      ],
    });
  return a ? (
    <a href={a} className="user-profile-follower-card">
      {i}
    </a>
  ) : (
    <article className="user-profile-follower-card">{i}</article>
  );
}
function qr({
  pathname: o = "/u",
  profileSlug: c = "",
  section: p = "authored",
  isLoggedIn: u = !1,
  userEmail: a = "",
  currentUser: i = null,
}) {
  const m = React.useRef(null),
    h = be(c || ""),
    f = dr(h),
    s = ur(),
    w = o.split("/").filter(Boolean).at(-1) || "",
    R =
      w === "favorites" ||
      w === "certificates" ||
      w === "followers" ||
      w === "projects"
        ? w
        : p,
    g =
      R === "favorites" ||
      R === "certificates" ||
      R === "followers" ||
      R === "projects"
        ? R
        : "authored",
    N = g === "certificates",
    v = g === "followers",
    P = g === "projects",
    [n, j] = React.useState(() => ({
      status: r.ready,
      certificates: [],
      error: "",
    })),
    [H, q] = React.useState(() => ({
      status: r.ready,
      projects: [],
      error: "",
    })),
    t = React.useMemo(
      () =>
        f.profile ? f.profile : s.status !== r.ready ? null : hr(h, s.courses),
      [s.courses, s.status, h, f.profile],
    ),
    L = t ? Br(t) : "",
    b = !!(L && t?.sourceType === "author"),
    [Y, M] = React.useState(!1),
    [C, I] = Hr({
      authorId: L,
      isFollowable: b,
      currentUser: i,
      initialFollowersCount: t?.followersCount || 0,
    }),
    S = Ir(L, !!b),
    B = React.useMemo(
      () => (t ? s.courses.filter((l) => pr(l, t)) : []),
      [s.courses, t],
    ),
    _ = React.useMemo(
      () => (t ? s.courses.filter((l) => mr(l, t)) : []),
      [s.courses, t],
    ),
    W = g === "favorites" ? _ : N || v || P ? [] : B,
    Q = Ee(W),
    y = t ? ze(t) : fr(h || "Member"),
    E = t ? Ue(t) : jr(h),
    $ = t ? $e(t) : "",
    ie =
      (t && xr(t)) ||
      "Courses, notes, and favorite workflows from the DesignCode library.",
    Z = t ? gr(t) : "",
    K = t ? vr(t) : "",
    O = `/u/${ve(E || h)}`,
    T = n.certificates,
    V = H.projects,
    ae = n.status === r.loading ? "..." : T.length,
    ce = H.status === r.loading ? "..." : V.length,
    X = b && C.status === r.loading ? "..." : Lr(C.followersCount, S.followers),
    ne = B.reduce((l, x) => l + He(x).length, 0),
    oe = yr(B.reduce((l, x) => l + (Number(x.hoursOfVideo) || 0), 0)),
    D = f.status === r.loading || (s.status === r.loading && !t),
    G = !D && f.status !== r.error && s.status === r.ready && !t && h,
    J = async () => {
      if (!b || Y) return;
      if (!u || !i?.uid) {
        we(o);
        return;
      }
      const l = !C.following,
        x = {
          id: t?.id || t?.docId || t?.contentfulId || L,
          docId: t?.docId || "",
          contentfulId: t?.contentfulId || "",
          slug: t?.slug || E || L,
          userSlug: E || t?.userSlug || "",
          username: t?.username || E || "",
          displayName: y,
          name: y,
          avatarUrl: $,
        };
      (M(!0),
        I((z) => ({
          ...z,
          error: "",
        })));
      try {
        const k =
          (
            await Xe({
              authorId: L,
              follow: l,
              author: x,
            })
          )?.payload || {};
        I((de) => ({
          status: r.ready,
          following: !!k.following,
          followersCount: Math.max(
            0,
            Number(k.followersCount ?? de.followersCount) || 0,
          ),
          error: "",
        }));
      } catch (z) {
        I((k) => ({
          ...k,
          status: r.error,
          error:
            z instanceof Error ? z.message : "Follow could not be updated.",
        }));
      } finally {
        M(!1);
      }
    };
  return (
    React.useEffect(() => {
      let l = !1;
      const x = (t?.sourceType === "user" && (t.uid || t.id)) || "",
        z = x ? "" : E || h;
      return !x && !z
        ? (Promise.resolve().then(() => {
            l ||
              j({
                status: r.ready,
                certificates: [],
                error: "",
              });
          }),
          () => {
            l = !0;
          })
        : (Promise.resolve()
            .then(
              () => (
                l ||
                  j((k) => ({
                    ...k,
                    status: r.loading,
                    error: "",
                  })),
                wr({
                  uid: x,
                  profileSlug: z,
                  displayName: y,
                })
              ),
            )
            .then((k) => {
              l ||
                j({
                  status: r.ready,
                  certificates: k,
                  error: "",
                });
            })
            .catch((k) => {
              l ||
                j({
                  status: r.error,
                  certificates: [],
                  error:
                    k instanceof Error
                      ? k.message
                      : "Profile certificates could not load.",
                });
            }),
          () => {
            l = !0;
          });
    }, [h, t?.id, t?.sourceType, t?.uid, E, y]),
    React.useEffect(() => {
      let l = !1;
      const x = (t?.sourceType === "user" && (t.uid || t.id)) || "",
        z = x ? "" : E || h;
      return !x && !z
        ? (Promise.resolve().then(() => {
            l ||
              q({
                status: r.ready,
                projects: [],
                error: "",
              });
          }),
          () => {
            l = !0;
          })
        : (Promise.resolve()
            .then(
              () => (
                l ||
                  q((k) => ({
                    ...k,
                    status: r.loading,
                    error: "",
                  })),
                Ge({
                  uid: x,
                  profileSlug: z,
                  displayName: y,
                })
              ),
            )
            .then((k) => {
              l ||
                q({
                  status: r.ready,
                  projects: k?.payload?.projects || [],
                  error: "",
                });
            })
            .catch((k) => {
              l ||
                q({
                  status: r.error,
                  projects: [],
                  error:
                    k instanceof Error
                      ? k.message
                      : "Profile projects could not load.",
                });
            }),
          () => {
            l = !0;
          });
    }, [h, t?.id, t?.sourceType, t?.uid, E, y]),
    pe(m, ".spotlight-card", me),
    React.useEffect(() => {
      if (!t) return;
      const l = je(`${y} Profile`, "Courses"),
        x = Ie(
          ie,
          `Browse courses authored or favorited by ${y} on DesignCode.`,
        );
      fe(o, {
        title: l,
        description: x,
        path: O,
        image: $ || "/og/curriculum.png",
        imageAlt: `${y} profile`,
        structuredData: {
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          name: l,
          description: x,
          url: Me(O),
          mainEntity: {
            "@type": "Person",
            name: y,
            ...($
              ? {
                  image: Me($),
                }
              : {}),
            ...(Z
              ? {
                  url: Z,
                }
              : {}),
          },
        },
      });
    }, [o, t, $, O, ie, y, Z]),
    (
      <div ref={m} className="page curriculum-page user-profile-page">
        <div className="app-shell">
          <div className="user-profile-lightfall" aria-hidden="true">
            <Er
              colors={["#A6C8FF", "#5227FF", "#442451"]}
              backgroundColor="#050716"
              speed={0.5}
              streakCount={1}
              streakWidth={0.2}
              streakLength={0.6}
              glow={1}
              density={0.6}
              twinkle={1}
              zoom={3}
              backgroundGlow={0.5}
              opacity={1}
              mouseInteraction={!1}
            />
          </div>
          {jsxRuntime.jsx(xe, {
            pathname: o,
            isLoggedIn: u,
            userEmail: a,
            subNavKey: "userProfile",
          })}
          <main id="top">
            <section className="curriculum-section user-profile-section">
              <header
                className="user-profile-hero animate-on-scroll"
                style={{
                  animationDelay: "0.06s",
                }}
              >
                <div className="user-profile-avatar" aria-hidden="true">
                  {$
                    ? jsxRuntime.jsx(se, {
                        src: $,
                        preferredWidth: 160,
                        sizes: "64px",
                        alt: "",
                        loading: "eager",
                        decoding: "async",
                      })
                    : Ce(y)}
                </div>
                <div className="user-profile-copy">
                  <h1>{y}</h1>
                  <p className="user-profile-handle">
                    {E ? `@${E}` : "DesignCode Member"}
                  </p>
                  <p>{ie}</p>
                  {(Z || K) && (
                    <div className="user-profile-links">
                      {Z && (
                        <a href={Z} target="_blank" rel="noreferrer">
                          <A
                            icon="solar:global-linear"
                            width={14}
                            height={14}
                            aria-hidden="true"
                          />
                          {"Website"}
                        </a>
                      )}
                      {K && (
                        <a href={br(K)} target="_blank" rel="noreferrer">
                          <A
                            icon="simple-icons:x"
                            width={13}
                            height={13}
                            aria-hidden="true"
                          />
                          {K.startsWith("@") ? K : "Social"}
                        </a>
                      )}
                    </div>
                  )}
                  {t?.sourceType === "user" &&
                    i?.uid &&
                    (t.uid || t.id) === i.uid && (
                      <div className="user-profile-actions">
                        <a
                          className="user-profile-follow-button"
                          href="/account/settings"
                        >
                          <A
                            icon="mdi:account-edit-outline"
                            width={15}
                            height={15}
                            aria-hidden="true"
                          />
                          {"Edit profile and account"}
                        </a>
                      </div>
                    )}
                  {b && (
                    <div className="user-profile-actions">
                      <button
                        type="button"
                        className={`user-profile-follow-button ${C.following ? "is-following" : ""}`}
                        onClick={J}
                        disabled={Y || C.status === r.loading}
                      >
                        <A
                          icon={
                            C.following
                              ? "mdi:account-check-outline"
                              : "mdi:account-plus-outline"
                          }
                          width={15}
                          height={15}
                          aria-hidden="true"
                        />
                        <span>
                          {Y ? "Saving" : C.following ? "Following" : "Follow"}
                        </span>
                      </button>
                      {C.error && (
                        <span className="user-profile-follow-message">
                          {C.error}
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <dl
                  className="user-profile-stats"
                  aria-label={`${y} course stats`}
                >
                  <div>
                    <dt>{"Authored"}</dt>
                    <dd>{B.length}</dd>
                  </div>
                  <div>
                    <dt>{"Favorites"}</dt>
                    <dd>{_.length}</dd>
                  </div>
                  {b && (
                    <div>
                      <dt>{"Followers"}</dt>
                      <dd>{X}</dd>
                    </div>
                  )}
                  <div>
                    <dt>{"Certificates"}</dt>
                    <dd>{ae}</dd>
                  </div>
                  <div>
                    <dt>{"Projects"}</dt>
                    <dd>{ce}</dd>
                  </div>
                  <div>
                    <dt>{"Lessons"}</dt>
                    <dd>{ne}</dd>
                  </div>
                  {oe && (
                    <div>
                      <dt>{"Runtime"}</dt>
                      <dd>{oe.replace(" of video", "")}</dd>
                    </div>
                  )}
                </dl>
              </header>
              <nav
                className="user-profile-tabs animate-on-scroll"
                aria-label="Profile courses"
                style={{
                  animationDelay: "0.08s",
                }}
              >
                <a
                  href={O}
                  className={g === "authored" ? "is-active" : ""}
                  aria-current={g === "authored" ? "page" : void 0}
                >
                  <A
                    icon="solar:notebook-bookmark-linear"
                    width={14}
                    height={14}
                    aria-hidden="true"
                  />
                  <span>{"Authored"}</span>
                  <em>{B.length}</em>
                </a>
                {b && (
                  <a
                    href={`${O}/followers`}
                    className={v ? "is-active" : ""}
                    aria-current={v ? "page" : void 0}
                  >
                    <A
                      icon="mdi:account-multiple-outline"
                      width={14}
                      height={14}
                      aria-hidden="true"
                    />
                    <span>{"Followers"}</span>
                    <em>{X}</em>
                  </a>
                )}
                <a
                  href={`${O}/favorites`}
                  className={g === "favorites" ? "is-active" : ""}
                  aria-current={g === "favorites" ? "page" : void 0}
                >
                  <A
                    icon="solar:star-linear"
                    width={14}
                    height={14}
                    aria-hidden="true"
                  />
                  <span>{"Favorites"}</span>
                  <em>{_.length}</em>
                </a>
                <a
                  href={`${O}/certificates`}
                  className={N ? "is-active" : ""}
                  aria-current={N ? "page" : void 0}
                >
                  <A
                    icon="mdi:certificate-outline"
                    width={14}
                    height={14}
                    aria-hidden="true"
                  />
                  <span>{"Certificates"}</span>
                  <em>{ae}</em>
                </a>
                <a
                  href={`${O}/projects`}
                  className={P ? "is-active" : ""}
                  aria-current={P ? "page" : void 0}
                >
                  <A
                    icon="solar:folder-with-files-linear"
                    width={14}
                    height={14}
                    aria-hidden="true"
                  />
                  <span>{"Projects"}</span>
                  <em>{ce}</em>
                </a>
              </nav>
              {D && <Le />}
              {f.status === r.error && s.status !== r.ready && (
                <article className="spotlight-card curriculum-empty-state user-profile-empty-state">
                  <p className="pricing-pill">{"Profile"}</p>
                  <h3>{"Profile could not load."}</h3>
                  <p>{f.error}</p>
                </article>
              )}
              {s.status === r.error && !N && !v && !P && (
                <article className="spotlight-card curriculum-empty-state user-profile-empty-state">
                  <p className="pricing-pill">{"Courses"}</p>
                  <h3>{"Courses could not load."}</h3>
                  <p>{s.error}</p>
                </article>
              )}
              {!D && t && N && n.status === r.loading && (
                <article className="spotlight-card curriculum-empty-state user-profile-empty-state">
                  <p className="pricing-pill">{"Certificates"}</p>
                  <h3>{"Loading certificates."}</h3>
                  <p>{"Reading public certificate records from Firebase."}</p>
                </article>
              )}
              {!D && t && N && n.status === r.error && (
                <article className="spotlight-card curriculum-empty-state user-profile-empty-state">
                  <p className="pricing-pill">{"Certificates"}</p>
                  <h3>{"Certificates could not load."}</h3>
                  <p>{n.error}</p>
                </article>
              )}
              {!D && !G && P && H.status === r.loading && (
                <article className="spotlight-card curriculum-empty-state user-profile-empty-state">
                  <p className="pricing-pill">{"Projects"}</p>
                  <h3>{"Loading projects."}</h3>
                  <p>{"Reading verified homework projects from Firebase."}</p>
                </article>
              )}
              {!D && !G && P && H.status === r.error && (
                <article className="spotlight-card curriculum-empty-state user-profile-empty-state">
                  <p className="pricing-pill">{"Projects"}</p>
                  <h3>{"Projects could not load."}</h3>
                  <p>{H.error}</p>
                </article>
              )}
              {!D && t && v && !b && (
                <article className="spotlight-card curriculum-empty-state user-profile-empty-state">
                  <p className="pricing-pill">{"Followers"}</p>
                  <h3>{"This profile cannot be followed."}</h3>
                  <p>{"Only published author profiles have follower lists."}</p>
                </article>
              )}
              {!D && t && v && b && S.status === r.loading && (
                <article className="spotlight-card curriculum-empty-state user-profile-empty-state">
                  <p className="pricing-pill">{"Followers"}</p>
                  <h3>{"Loading followers."}</h3>
                  <p>{"Reading the public follower list for this author."}</p>
                </article>
              )}
              {!D && t && v && b && S.status === r.error && (
                <article className="spotlight-card curriculum-empty-state user-profile-empty-state">
                  <p className="pricing-pill">{"Followers"}</p>
                  <h3>{"Followers could not load."}</h3>
                  <p>{S.error}</p>
                </article>
              )}
              {!D &&
                t &&
                v &&
                b &&
                S.status === r.ready &&
                S.followers.length > 0 && (
                  <div className="user-profile-follower-grid">
                    {S.followers.map((l) => (
                      <Ur key={l.uid || l.id} follower={l} />
                    ))}
                  </div>
                )}
              {G && (
                <article className="spotlight-card curriculum-empty-state user-profile-empty-state">
                  <p className="pricing-pill">{"Profile"}</p>
                  <h3>{"No profile found."}</h3>
                  <p>
                    {
                      "Check the username or open a creator from a course card once their profile is published."
                    }
                  </p>
                </article>
              )}
              {!D &&
                t &&
                !N &&
                !v &&
                !P &&
                s.status === r.ready &&
                W.length > 0 && (
                  <div className="curriculum-roadmap-grid contentful-course-grid user-profile-course-grid">
                    {W.map((l) => (
                      <Oe
                        key={l.contentfulId || l.id || l.slug}
                        course={l}
                        authorProfiles={Q}
                      />
                    ))}
                  </div>
                )}
              {!D && !G && P && H.status === r.ready && V.length > 0 && (
                <div className="user-profile-project-grid">
                  {V.map((l) => (
                    <Cr key={l.id} project={l} />
                  ))}
                </div>
              )}
              {!D && t && N && n.status === r.ready && T.length > 0 && (
                <div className="account-certificate-grid user-profile-certificate-grid">
                  {T.map((l) => {
                    const x = Nr(l);
                    return (
                      <a
                        key={x}
                        className="account-certificate-card"
                        href={`/certificates/${ve(x)}`}
                      >
                        <span
                          className="account-certificate-seal"
                          aria-hidden="true"
                        >
                          <A
                            icon="mdi:certificate-outline"
                            width={24}
                            height={24}
                          />
                        </span>
                        <span className="account-certificate-kicker brand-case">
                          {"DesignCode Certificate"}
                        </span>
                        <strong>{l.courseTitle || "Course"}</strong>
                        <span>{l.learnerName || y}</span>
                        <dl>
                          <div>
                            <dt>{"Score"}</dt>
                            <dd>
                              {l.score || 0}
                              {"%"}
                            </dd>
                          </div>
                          <div>
                            <dt>{"Issued"}</dt>
                            <dd>{Be(l.issuedAt) || "Ready"}</dd>
                          </div>
                        </dl>
                        <em>{l.verificationCode || x}</em>
                      </a>
                    );
                  })}
                </div>
              )}
              {!D &&
                t &&
                v &&
                b &&
                S.status === r.ready &&
                S.followers.length === 0 && (
                  <article className="spotlight-card curriculum-empty-state user-profile-empty-state">
                    <p className="pricing-pill">{"Followers"}</p>
                    <h3>{"No followers yet."}</h3>
                    <p>
                      {
                        "Followers will appear here when members follow this author."
                      }
                    </p>
                  </article>
                )}
              {!D &&
                t &&
                !N &&
                !v &&
                !P &&
                s.status === r.ready &&
                W.length === 0 && (
                  <article className="spotlight-card curriculum-empty-state user-profile-empty-state">
                    <p className="pricing-pill">
                      {g === "favorites" ? "Favorites" : "Authored"}
                    </p>
                    <h3>
                      {g === "favorites"
                        ? "No favorite courses yet."
                        : "No authored courses yet."}
                    </h3>
                    <p>
                      {g === "favorites"
                        ? "Saved courses will appear here when this profile has public favorites."
                        : "Courses will appear here when the catalog links this profile as an author."}
                    </p>
                  </article>
                )}
              {!D && !G && P && H.status === r.ready && V.length === 0 && (
                <article className="spotlight-card curriculum-empty-state user-profile-empty-state">
                  <p className="pricing-pill">{"Projects"}</p>
                  <h3>{"No projects yet."}</h3>
                  <p>
                    {
                      "Verified lesson homework projects will appear here when they are shared publicly."
                    }
                  </p>
                </article>
              )}
              {!D && t && N && n.status === r.ready && T.length === 0 && (
                <article className="spotlight-card curriculum-empty-state user-profile-empty-state">
                  <p className="pricing-pill">{"Certificates"}</p>
                  <h3>{"No certificates yet."}</h3>
                  <p>
                    {
                      "Passed course completion certificates will appear here when they are public."
                    }
                  </p>
                </article>
              )}
            </section>
            {jsxRuntime.jsx(ge, {})}
          </main>
        </div>
      </div>
    )
  );
}
function Yr({
  pathname: o = "/following",
  isLoggedIn: c = !1,
  userEmail: p = "",
  currentUser: u = null,
}) {
  const a = React.useRef(null),
    i = zr({
      isLoggedIn: c,
      currentUser: u,
    }),
    m = Ee(i.courses),
    h = i.following.length;
  return (
    pe(a, ".spotlight-card", me),
    React.useEffect(() => {
      fe(o, {
        title: je("Following Feed", "Courses"),
        description:
          "Browse the latest visible courses from DesignCode authors you follow.",
        path: "/following",
        image: "/og/curriculum.png",
        imageAlt: "DesignCode following feed",
      });
    }, [o]),
    (
      <div ref={a} className="page curriculum-page following-feed-page">
        <div className="app-shell">
          <De />
          <div className="background-grid" />
          {jsxRuntime.jsx(ye, {})}
          {jsxRuntime.jsx(xe, {
            pathname: o,
            isLoggedIn: c,
            userEmail: p,
            subNavKey: "following",
          })}
          <main id="top">
            <section
              id="following-feed"
              className="curriculum-section curriculum-catalog-section following-feed-section"
            >
              <div
                className="curriculum-catalog-heading animate-on-scroll word-stagger-container"
                style={{
                  animationDelay: "0.06s",
                }}
              >
                <p className="pricing-pill">{"Following"}</p>
                <h1>
                  <span className="word-stagger">
                    {er(
                      "Courses from authors you follow.",
                      "following-feed-title",
                    )}
                  </span>
                </h1>
                <p data-reveal={!0}>
                  {
                    "Keep up with the authors you care about across the DesignCode course library."
                  }
                </p>
              </div>
              {!c && (
                <article className="spotlight-card curriculum-empty-state following-feed-empty-state">
                  <p className="pricing-pill">{"Member Feed"}</p>
                  <h3>{"Sign in to see followed authors."}</h3>
                  <p>
                    {"Your following feed is tied to your DesignCode account."}
                  </p>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => we(o)}
                  >
                    {"Sign in"}
                  </button>
                </article>
              )}
              {c && i.status === r.loading && <Le />}
              {c && i.status === r.error && (
                <article className="spotlight-card curriculum-empty-state following-feed-empty-state">
                  <p className="pricing-pill">{"Feed"}</p>
                  <h3>{"Following feed could not load."}</h3>
                  <p>{i.error}</p>
                </article>
              )}
              {c && i.status === r.ready && h === 0 && (
                <article className="spotlight-card curriculum-empty-state following-feed-empty-state">
                  <p className="pricing-pill">{"No authors followed"}</p>
                  <h3>{"Follow an author to build this feed."}</h3>
                  <p>
                    {
                      "Open an author profile from a course card and use Follow to start collecting their courses here."
                    }
                  </p>
                  <a href="/courses" className="btn-primary">
                    {"Browse courses"}
                  </a>
                </article>
              )}
              {c && i.status === r.ready && h > 0 && i.courses.length === 0 && (
                <article className="spotlight-card curriculum-empty-state following-feed-empty-state">
                  <p className="pricing-pill">
                    {h}
                    {" followed"}
                  </p>
                  <h3>{"No visible courses yet."}</h3>
                  <p>
                    {
                      "Courses from followed authors appear here when they are published and visible to your account."
                    }
                  </p>
                </article>
              )}
              {c &&
                i.status === r.ready &&
                i.courses.length > 0 &&
                jsxRuntime.jsxs(jsxRuntime.Fragment, {
                  children: [
                    <div className="following-feed-summary">
                      <span>
                        <A
                          icon="mdi:account-multiple-outline"
                          width={15}
                          height={15}
                          aria-hidden="true"
                        />
                        {h} {h === 1 ? "author" : "authors"}
                        {" followed"}
                      </span>
                      <span>
                        <A
                          icon="solar:notebook-bookmark-linear"
                          width={15}
                          height={15}
                          aria-hidden="true"
                        />
                        {i.courses.length}
                        {" visible "}
                        {i.courses.length === 1 ? "course" : "courses"}
                      </span>
                    </div>,
                    <div className="curriculum-roadmap-grid contentful-course-grid following-feed-grid">
                      {i.courses.map((f) => (
                        <Oe
                          key={f.contentfulId || f.id || f.slug}
                          course={f}
                          authorProfiles={m}
                        />
                      ))}
                    </div>,
                  ],
                })}
            </section>
            {jsxRuntime.jsx(ge, {})}
          </main>
        </div>
      </div>
    )
  );
}
export {
  Kr as CommunityProjectsPage,
  Yr as FollowingFeedPage,
  Gr as ProjectDetailPage,
  qr as UserProfilePage,
};
