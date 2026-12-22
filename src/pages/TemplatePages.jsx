import { r as React, j as jsxRuntime } from "../recovered/runtime.js";
import {
  am as dt,
  I as J,
} from "../recovered/FooterEngravedTerrain-DzLRD0X5.js";
import { S as _t } from "../recovered/SectionDiscussion-xRr6b4-w.js";
import { C as Ot } from "../recovered/CourseCatalogInkFlowGate-D7OQQDQH.js";
import {
  c1 as Bt,
  c2 as De,
  c3 as me,
  N as Q,
  c4 as ke,
  c5 as Ge,
  c6 as Xe,
  c7 as Ut,
  O as Vt,
  c8 as pt,
  bV as mt,
  c9 as zt,
  ca as Wt,
  c as Ht,
  cb as qt,
  S as he,
  g as ue,
  bU as fe,
  W as Le,
  I as Ie,
  cc as _e,
  h as Gt,
  cd as Xt,
  af as Oe,
  ce as Yt,
  y as Jt,
  cf as Kt,
  cg as ht,
  ch as ut,
  ci as Zt,
  b as gt,
  cj as ft,
  ck as yt,
  cl as xt,
  r as $e,
  cm as Ye,
  cn as Je,
  co as Qt,
  bc as H,
  cp as ye,
  cq as es,
  aq as ts,
  cr as wt,
  cs as Se,
  ct as ss,
  cu as as,
  cv as Pe,
  cw as Ke,
  cx as vt,
  cy as rs,
} from "../recovered/site.jsx";
import {
  BoxGeometry as Ee,
  Vector3 as ve,
  WebGLRenderer as ls,
  PCFSoftShadowMap as is,
  SRGBColorSpace as Fe,
  ACESFilmicToneMapping as ns,
  Scene as os,
  PerspectiveCamera as cs,
  HemisphereLight as ds,
  DirectionalLight as Ze,
  Group as Te,
  Vector2 as Ce,
  MathUtils as ie,
  TextureLoader as ps,
  MeshPhysicalMaterial as ms,
  MeshStandardMaterial as ce,
  DoubleSide as Re,
  Mesh as ae,
  CylinderGeometry as hs,
  PlaneGeometry as be,
  MeshBasicMaterial as us,
  Shape as gs,
  ShapeGeometry as fs,
  CanvasTexture as ys,
  RepeatWrapping as Qe,
} from "../recovered/three.module-DK_4hUQZ.js";
import {
  t as xs,
  a as ws,
  b as bt,
  f as jt,
} from "../recovered/templateCategories-USODDNyP.js";
const Nt = /\.(jsx?|tsx?)$/i,
  vs = /\.(png|jpe?g|gif|svg|webp|avif|ico|bmp|woff2?|ttf|eot)$/i,
  Be = (t = "") =>
    String(t || "")
      .trim()
      .replace(/\\/g, "/")
      .replace(/^\/+/, ""),
  kt = (t) => {
    if (!t) return null;
    if (typeof t == "object") return t;
    if (typeof t != "string") return null;
    try {
      return JSON.parse(t);
    } catch {
      return null;
    }
  },
  Tt = (t = {}) =>
    [
      ...(Array.isArray(t?.artifactFiles) ? t.artifactFiles : []),
      ...(Array.isArray(t?.files) ? t.files : []),
      t?.artifacts?.reactProjectFiles,
      t?.artifacts?.publishedArtifact,
      t?.artifacts?.published_artifact,
    ].filter(Boolean),
  ge = (t = []) => {
    const s = [];
    return (
      t.forEach((r) => {
        if (!r || typeof r != "object") return;
        if (Array.isArray(r.children)) {
          s.push(...ge(r.children));
          return;
        }
        const a = Be(r.path || r.name || r.filePath || r.file_path),
          n = typeof r.content == "string" ? r.content : "";
        a &&
          n &&
          !vs.test(a) &&
          s.push({
            path: a,
            content: n,
            name: a.split("/").pop() || a,
          });
      }),
      s
    );
  },
  et = (t) => {
    const s = kt(t);
    return Array.isArray(s)
      ? ge(s)
      : !s || typeof s != "object"
        ? []
        : Array.isArray(s.files)
          ? ge(s.files)
          : Array.isArray(s.snapshotFiles)
            ? ge(s.snapshotFiles)
            : Array.isArray(s.snapshot_files)
              ? ge(s.snapshot_files)
              : ge(
                  Object.entries(s).map(([r, a]) => ({
                    path: r,
                    content: typeof a == "string" ? a : "",
                  })),
                );
  },
  tt = (t) => {
    const s = kt(t);
    if (!s || typeof s != "object") return null;
    const r = s.modules && typeof s.modules == "object" ? s.modules : null,
      a = typeof s.mainModule == "string" ? s.mainModule : "";
    if (!r || !a) return null;
    const n = Object.fromEntries(
      Object.entries(r)
        .filter(([l, o]) => typeof l == "string" && typeof o == "string")
        .map(([l, o]) => [Be(l) || l, o]),
    );
    return Object.keys(n).length
      ? {
          modules: n,
          mainModule: a,
          externalImports: Array.isArray(s.externalImports)
            ? s.externalImports.filter((l) => typeof l == "string")
            : [],
        }
      : null;
  },
  St = (t = {}) => {
    const s = tt(
      t?.publishedReactArtifact ||
        t?.publishedArtifact ||
        t?.published_artifact ||
        t?.reactPublishedArtifact ||
        t?.react_published_artifact,
    );
    if (s) return s;
    const r = Tt(t).find((a) => {
      const n = String(a?.type || "").toLowerCase(),
        l = String(a?.name || a?.path || "").toLowerCase();
      return (
        n === "react_published_artifact" || l === "published-artifact.json"
      );
    });
    return tt(r?.content || r?.value || r);
  },
  Ue = (t = {}) => {
    const s = et(
      t?.reactProjectFiles ||
        t?.react_project_files ||
        t?.snapshotFiles ||
        t?.snapshot_files ||
        t?.source?.snapshotFiles ||
        t?.source?.snapshot_files,
    );
    if (s.length) return s;
    for (const a of Tt(t)) {
      const n = String(a?.type || "").toLowerCase(),
        l = String(a?.name || a?.path || "").toLowerCase();
      if (n !== "react_project_snapshot" && l !== "react-project-files.json")
        continue;
      const o = et(a?.content || a?.value || a);
      if (o.length) return o;
    }
    const r = typeof t?.reactSource == "string" ? t.reactSource.trim() : "";
    return r
      ? [
          {
            path: "src/App.jsx",
            name: "App.jsx",
            content: r,
          },
        ]
      : [];
  },
  Mt = (t = []) => {
    const s = new Set(t.map((a) => a.path));
    return (
      [
        "src/App.jsx",
        "src/App.tsx",
        "src/App.js",
        "src/App.ts",
        "App.jsx",
        "App.tsx",
        "src/pages/Home.jsx",
        "src/pages/Home.tsx",
      ].find((a) => s.has(a)) ||
      t.find((a) => Nt.test(a.path))?.path ||
      ""
    );
  },
  bs =
    /(?:import\s+[^'"]*?\s+from\s+|import\s*\(\s*|require\s*\(\s*)["']([^"']+)["']/g,
  js = (t = {}) => {
    const s = new Set();
    return (
      Object.entries(t).forEach(([r, a]) => {
        if (!(!Nt.test(r) || typeof a != "string"))
          for (const n of a.matchAll(bs)) {
            const l = n[1];
            l &&
              !l.startsWith(".") &&
              !l.startsWith("/") &&
              !l.startsWith("http://") &&
              !l.startsWith("https://") &&
              s.add(l);
          }
      }),
      [...s]
    );
  },
  Ns = (t = {}) => {
    const s = Ue(t);
    if (!s.length) return null;
    const r = Object.fromEntries(s.map((n) => [Be(n.path), n.content])),
      a = Mt(s);
    return !a || !r[a]
      ? null
      : {
          modules: r,
          mainModule: a,
          externalImports: js(r),
          precompiled: !1,
          sourceLabel: "React source snapshot",
        };
  },
  ks = (t = {}) => {
    const s = St(t);
    return s
      ? {
          modules: s.modules,
          mainModule: s.mainModule,
          externalImports: s.externalImports || [],
          precompiled: !0,
          sourceLabel: "Published runtime artifact",
        }
      : Ns(t);
  },
  Ts = (t = {}) => Ue(t),
  Ss = (t = {}) => {
    const s = Ue(t),
      r = Mt(s),
      a = s.find((o) => o.path === r);
    if (a?.content) return a.content;
    const n = typeof t?.reactSource == "string" ? t.reactSource.trim() : "";
    if (n) return n;
    const l = St(t);
    return l ? JSON.stringify(l, null, 2) : "";
  },
  Ms = (t) => {
    if (!t) return "missing";
    const s = Object.keys(t.modules || {})
      .sort()
      .join("|");
    return `${t.precompiled ? "artifact" : "snapshot"}:${t.mainModule}:${s}`;
  },
  Ps = "/template-react-preview-sandbox.html";
function Cs({
  template: t = {},
  refreshKey: s = 0,
  title: r = "React template preview",
}) {
  const a = React.useRef(null),
    n = React.useMemo(() => ks(t), [t]),
    l = React.useMemo(() => Ms(n), [n]),
    o = `${l}-${s}`,
    [p, d] = React.useState({
      key: o,
      status: n ? "loading" : "missing",
      error: "",
    }),
    c = p.key === o,
    g = c ? p.status : n ? "loading" : "missing",
    h = c ? p.error : "";
  React.useEffect(() => {
    const f = (i) => {
      if (i.source !== a.current?.contentWindow) return;
      const x = i.data || {};
      if (x.type === "SANDBOX_READY") {
        n &&
          a.current?.contentWindow &&
          a.current.contentWindow.postMessage(
            {
              type: "UPDATE_MODULES",
              modules: n.modules,
              mainModule: n.mainModule,
              externalImports: n.externalImports,
              precompiled: n.precompiled,
            },
            "*",
          );
        return;
      }
      if (x.type === "RENDER_SUCCESS" || x.type === "RENDER_COMPLETE") {
        (a.current &&
          x.diagnostics &&
          (a.current.dataset.previewDiagnostics = JSON.stringify(
            x.diagnostics,
          )),
          d({
            key: o,
            status: "ready",
            error: "",
          }));
        return;
      }
      x.type === "RENDER_ERROR" &&
        (a.current && delete a.current.dataset.previewDiagnostics,
        d({
          key: o,
          status: "error",
          error: x.error || x.message || "Unknown React preview error.",
        }));
    };
    return (
      window.addEventListener("message", f),
      () => window.removeEventListener("message", f)
    );
  }, [o, n]);
  const m = () => {
    !n ||
      !a.current?.contentWindow ||
      (delete a.current.dataset.previewDiagnostics,
      d({
        key: o,
        status: "loading",
        error: "",
      }),
      a.current.contentWindow.postMessage(
        {
          type: "UPDATE_MODULES",
          modules: n.modules,
          mainModule: n.mainModule,
          externalImports: n.externalImports,
          precompiled: n.precompiled,
        },
        "*",
      ));
  };
  return n ? (
    <div className="template-react-preview-shell">
      <iframe
        key={`${l}-${s}`}
        ref={a}
        src={Ps}
        title={r}
        sandbox="allow-scripts allow-forms allow-popups allow-modals"
        loading="lazy"
        onLoad={m}
      />
      {g === "loading" ? (
        <div className="template-react-preview-overlay" aria-live="polite">
          <span className="template-react-preview-spinner" aria-hidden="true" />
          <span>{"Loading React preview"}</span>
        </div>
      ) : null}
      {g === "error" ? (
        <div className="template-react-preview-message is-error" role="status">
          <span>{n.sourceLabel}</span>
          <h3>{"Unable to render this React project."}</h3>
          <pre>{h}</pre>
        </div>
      ) : null}
    </div>
  ) : (
    <div className="template-react-preview-shell is-missing">
      {t.img ? <img src={t.img} alt="" aria-hidden="true" /> : null}
      <div className="template-react-preview-message">
        <span>{"React preview"}</span>
        <h3>{"Preview artifact unavailable."}</h3>
        <p>
          {
            "This template has React metadata, but no runtime artifact or source snapshot is attached."
          }
        </p>
      </div>
    </div>
  );
}
const Rs = "#030304",
  st = "236,234,228";
function je(t, s) {
  let r = Math.imul(t | 0, 374761393) ^ Math.imul(s | 0, 668265263);
  return (
    (r = Math.imul(r ^ (r >>> 13), 1274126177)),
    ((r ^ (r >>> 16)) >>> 0) / 4294967296
  );
}
function As(t, s) {
  const r = Math.floor(t),
    a = Math.floor(s),
    n = t - r,
    l = s - a,
    o = n * n * (3 - 2 * n),
    p = l * l * (3 - 2 * l),
    d = je(r, a),
    c = je(r + 1, a),
    g = je(r, a + 1),
    h = je(r + 1, a + 1);
  return d + (c - d) * o + (g - d) * p + (d - c - g + h) * o * p;
}
function Ae(t, s, r) {
  const a = Math.max(0, Math.min(1, (r - t) / (s - t)));
  return a * a * (3 - 2 * a);
}
const Ls = [
  [-3.25, 3.75, 2.55, 2.25, 2.05, 1.05],
  [3.35, 3.9, 2.65, 2.35, 2.12, 1.05],
  [-6.7, 5.75, 3.4, 2.9, 1.58, 1.12],
  [6.85, 5.95, 3.45, 2.95, 1.62, 1.12],
  [-10.2, 8.4, 4.4, 3.55, 1.32, 1.2],
  [10.4, 8.65, 4.5, 3.6, 1.36, 1.2],
  [-14.6, 11.35, 5.4, 3.9, 1.05, 1.3],
  [14.9, 11.45, 5.4, 3.9, 1.08, 1.3],
];
function $s(t, s) {
  let r = 0,
    a = 1,
    n = 1,
    l = 0;
  for (let o = 0; o < 5; o += 1) {
    const p = 1 - Math.abs(As(t * 0.92 * n + 13.7, s * 0.62 * n + 4.3) * 2 - 1);
    ((r += Math.pow(p, 1.28) * a), (l += a), (a *= 0.52), (n *= 2.03));
  }
  return r / l;
}
function Es(t, s) {
  let r = 0;
  for (const [h, m, f, i, x, y] of Ls) {
    const k = (t - h) / f,
      v = (s - m) / i,
      S = k * k + v * v;
    S < 1 && (r += x * Math.pow(1 - S, y));
  }
  const a = $s(t, s),
    n = Math.pow(a, 1.68),
    l = Ae(1.9, 4.1, s),
    o = Math.abs(t),
    p = Ae(0.6 + s * 0.035, 2.75 + s * 0.12, o),
    d = 0.08 + p * 0.92,
    c = Math.pow(p, 1.45) * (0.12 + 0.16 * l);
  return (
    (r * (0.42 + 0.88 * n) + a * a * 0.3 * l + c) *
    d *
    (1 - 0.2 * Ae(8.5, 14, s))
  );
}
function Fs() {
  const t = React.useRef(null);
  return (
    React.useEffect(() => {
      const s = t.current,
        r = s?.closest(".templates-library-pricing-hero") || s?.parentElement,
        a = s?.getContext("2d");
      if (!s || !r || !a) return;
      const n = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        l = {
          fov: 44,
          height: 0.62,
          horizon: 0.93,
          near: 1.9,
          far: 13.5,
          depthPower: 0.91,
          spanPadding: 1.18,
        };
      let o = 1,
        p = 1,
        d = 1,
        c = 0,
        g = 0,
        h = 180,
        m = 72,
        f = 1,
        i = new Float32Array(1),
        x = new Float32Array(1),
        y = new Float32Array(h),
        k = new Float32Array(h),
        v = 0,
        S = 0,
        j = Number.NaN,
        $ = !0,
        V = !1,
        R = 0,
        P = 0,
        _ = 0;
      const Y = (L) => {
          const B = (L * 0.5) | 0;
          return B < 0 || B >= f ? Number.POSITIVE_INFINITY : i[B];
        },
        Z = (L, B, I, D) => {
          for (let N = 0; N < I - 1; N += 1) {
            let q = L[N] * 0.5,
              z = B[N],
              W = L[N + 1] * 0.5,
              K = B[N + 1];
            W < q && (([q, W] = [W, q]), ([z, K] = [K, z]));
            let G = Math.max(0, Math.ceil(q));
            const ne = Math.min(f - 1, Math.floor(W));
            if (ne < G) continue;
            const oe = W - q,
              de = K - z;
            if (oe < 1e-6) {
              const se = Math.min(z, K);
              se < i[G] && ((i[G] = se), (x[G] = D));
              continue;
            }
            for (; G <= ne; G += 1) {
              const se = z + de * ((G - q) / oe);
              se < i[G] && ((i[G] = se), (x[G] = D));
            }
          }
        },
        ee = () => {
          const L = s.getBoundingClientRect(),
            B = Math.min(1.75, window.devicePixelRatio || 1);
          ((o = Math.max(1, Math.round(L.width * B))),
            (p = Math.max(1, Math.round(L.height * B))),
            (s.width = o),
            (s.height = p),
            (d = (p * 0.5) / Math.tan((l.fov * Math.PI) / 360)),
            (c = o * 0.5),
            (g = p * l.horizon),
            (m = Math.max(58, Math.min(112, Math.round(p * 0.24)))),
            (h = Math.max(160, Math.min(320, Math.round(o / 7)))),
            (y = new Float32Array(h)),
            (k = new Float32Array(h)),
            (f = (o >> 1) + 1),
            (i = new Float32Array(f)),
            (x = new Float32Array(f)),
            (j = Number.NaN));
        },
        U = () => {
          (a.setTransform(1, 0, 0, 1, 0, 0),
            a.clearRect(0, 0, o, p),
            i.fill(Number.POSITIVE_INFINITY),
            x.fill(0),
            (a.lineCap = "round"),
            (a.lineJoin = "round"),
            (a.lineWidth = Math.max(
              0.8,
              Math.min(1.45, window.devicePixelRatio || 1),
            )));
          const L = 1 / l.near,
            B = 1 / l.far,
            I = o * 0.5;
          for (let N = 0; N < m; N += 1) {
            const q = N / (m - 1),
              z = 1 / (L + (B - L) * Math.pow(q, l.depthPower)),
              W = d / z,
              K = (I / d) * z * l.spanPadding,
              G = v - K,
              ne = (2 * K) / (h - 1);
            for (let w = 0; w < h; w += 1) {
              const T = G + ne * w,
                te = Es(T, z);
              ((y[w] = c + (T - v) * W), (k[w] = g - (te - l.height) * W));
            }
            const oe = Math.pow(
                Math.max(0, (l.far - z) / (l.far - l.near)),
                0.9,
              ),
              de = 0.04 + 0.48 * oe;
            a.beginPath();
            let se = !1,
              b = !1,
              E = 0,
              X = 0;
            for (let w = 0; w < h; w += 1) {
              const T = y[w],
                te = k[w],
                xe = te < Y(T) - 0.5;
              (xe
                ? se
                  ? a.lineTo(T, te)
                  : (w > 0 && !b
                      ? a.moveTo((E + T) * 0.5, (X + te) * 0.5)
                      : a.moveTo(T, te),
                    (se = !0))
                : se && (a.lineTo((E + T) * 0.5, (X + te) * 0.5), (se = !1)),
                (b = xe),
                (E = T),
                (X = te));
            }
            ((a.strokeStyle = `rgba(${st},${de.toFixed(3)})`),
              a.stroke(),
              Z(y, k, h, oe));
          }
          const D = 6;
          a.lineWidth = Math.max(
            0.9,
            Math.min(1.55, (window.devicePixelRatio || 1) * 0.85),
          );
          for (let N = 0; N < D; N += 1) {
            a.beginPath();
            let q = !1;
            for (let W = 0; W < f; W += 1) {
              const K = i[W],
                G = Math.min(D - 1, ((1 - x[W]) * D) | 0);
              if (K > p + 2 || G !== N) {
                q = !1;
                continue;
              }
              q ? a.lineTo(W * 2, K) : (a.moveTo(W * 2, K), (q = !0));
            }
            const z = 0.045 + 0.5 * Math.pow(1 - N / (D - 1), 1.35);
            ((a.strokeStyle = `rgba(${st},${z.toFixed(3)})`), a.stroke());
          }
          ((a.globalCompositeOperation = "destination-over"),
            a.beginPath(),
            a.moveTo(-2, p + 2));
          for (let N = 0; N < f; N += 1) {
            const q = i[N];
            a.lineTo(N * 2, q > p + 2 ? p + 2 : q);
          }
          (a.lineTo(o + 2, p + 2),
            a.closePath(),
            (a.fillStyle = Rs),
            a.fill(),
            (a.globalCompositeOperation = "source-over"));
        },
        M = (L) => {
          if (!$) {
            V = !1;
            return;
          }
          if (L - P >= 32) {
            P = L;
            const B = Math.sin(L * 8e-5) * 0.035;
            ((v += (S + B - v) * 0.065),
              Math.abs(v - j) * (d / 5.2) < 0.2 || ((j = v), U()));
          }
          R = window.requestAnimationFrame(M);
        },
        A = () => {
          V || n || !$ || ((V = !0), (R = window.requestAnimationFrame(M)));
        },
        O = (L) => {
          const B = r.getBoundingClientRect();
          ((S =
            -(((L.clientX - B.left) / Math.max(1, B.width)) * 2 - 1) * 0.18),
            A());
        },
        re = () => {
          (window.clearTimeout(_),
            (_ = window.setTimeout(() => {
              (ee(), U(), A());
            }, 100)));
        };
      (ee(), U());
      const C = new ResizeObserver(re);
      C.observe(s);
      const F = new IntersectionObserver(
        ([L]) => {
          (($ = !!L?.isIntersecting),
            $ ? A() : R && (window.cancelAnimationFrame(R), (R = 0), (V = !1)));
        },
        {
          threshold: 0,
        },
      );
      return (
        F.observe(r),
        n ||
          (r.addEventListener("pointermove", O, {
            passive: !0,
          }),
          A()),
        () => {
          (window.clearTimeout(_),
            R && window.cancelAnimationFrame(R),
            C.disconnect(),
            F.disconnect(),
            r.removeEventListener("pointermove", O));
        }
      );
    }, []),
    (
      <div className="horizon-drift-header" aria-hidden="true">
        <canvas ref={t} className="horizon-drift-header-canvas" />
        <span className="horizon-drift-header-grain" />
      </div>
    )
  );
}
const we = new ve();
function le(t, s, r, a, n, l) {
  const o = (2 * Math.PI * n) / 4,
    p = Math.max(l - 2 * n, 0),
    d = Math.PI / 4;
  (we.copy(s), (we[a] = 0), we.normalize());
  const c = (0.5 * o) / (o + p),
    g = 1 - we.angleTo(t) / d;
  return Math.sign(we[r]) === 1 ? g * c : p / (o + p) + c + c * (1 - g);
}
class pe extends Ee {
  constructor(s = 1, r = 1, a = 1, n = 2, l = 0.1) {
    const o = n * 2 + 1;
    if (
      ((l = Math.min(s / 2, r / 2, a / 2, l)),
      super(1, 1, 1, o, o, o),
      (this.type = "RoundedBoxGeometry"),
      (this.parameters = {
        width: s,
        height: r,
        depth: a,
        segments: n,
        radius: l,
      }),
      o === 1)
    )
      return;
    const p = this.toNonIndexed();
    ((this.index = null),
      (this.attributes.position = p.attributes.position),
      (this.attributes.normal = p.attributes.normal),
      (this.attributes.uv = p.attributes.uv));
    const d = new ve(),
      c = new ve(),
      g = new ve(s, r, a).divideScalar(2).subScalar(l),
      h = this.attributes.position.array,
      m = this.attributes.normal.array,
      f = this.attributes.uv.array,
      i = h.length / 6,
      x = new ve(),
      y = 0.5 / o;
    for (let k = 0, v = 0; k < h.length; k += 3, v += 2)
      switch (
        (d.fromArray(h, k),
        c.copy(d),
        (c.x -= Math.sign(c.x) * y),
        (c.y -= Math.sign(c.y) * y),
        (c.z -= Math.sign(c.z) * y),
        c.normalize(),
        (h[k + 0] = g.x * Math.sign(d.x) + c.x * l),
        (h[k + 1] = g.y * Math.sign(d.y) + c.y * l),
        (h[k + 2] = g.z * Math.sign(d.z) + c.z * l),
        (m[k + 0] = c.x),
        (m[k + 1] = c.y),
        (m[k + 2] = c.z),
        Math.floor(k / i))
      ) {
        case 0:
          (x.set(1, 0, 0),
            (f[v + 0] = le(x, c, "z", "y", l, a)),
            (f[v + 1] = 1 - le(x, c, "y", "z", l, r)));
          break;
        case 1:
          (x.set(-1, 0, 0),
            (f[v + 0] = 1 - le(x, c, "z", "y", l, a)),
            (f[v + 1] = 1 - le(x, c, "y", "z", l, r)));
          break;
        case 2:
          (x.set(0, 1, 0),
            (f[v + 0] = 1 - le(x, c, "x", "z", l, s)),
            (f[v + 1] = le(x, c, "z", "x", l, a)));
          break;
        case 3:
          (x.set(0, -1, 0),
            (f[v + 0] = 1 - le(x, c, "x", "z", l, s)),
            (f[v + 1] = 1 - le(x, c, "z", "x", l, a)));
          break;
        case 4:
          (x.set(0, 0, 1),
            (f[v + 0] = 1 - le(x, c, "x", "y", l, s)),
            (f[v + 1] = 1 - le(x, c, "y", "x", l, r)));
          break;
        case 5:
          (x.set(0, 0, -1),
            (f[v + 0] = le(x, c, "x", "y", l, s)),
            (f[v + 1] = 1 - le(x, c, "y", "x", l, r)));
          break;
      }
  }
  static fromJSON(s) {
    return new pe(s.width, s.height, s.depth, s.segments, s.radius);
  }
}
const Ds = "6ef16625e670b0285bb689bdebffc1d728c6deb1",
  Ve = (t, s, r = 512) => {
    const a = document.createElement("canvas");
    ((a.width = r), (a.height = r));
    const n = a.getContext("2d");
    s(n, r);
    const l = new ys(a);
    return (
      (l.colorSpace = Fe),
      (l.anisotropy = Math.min(8, t.capabilities.getMaxAnisotropy())),
      (l.wrapS = Qe),
      (l.wrapT = Qe),
      (l.needsUpdate = !0),
      l
    );
  },
  Is = (t) =>
    Ve(
      t,
      (s, r) => {
        ((s.fillStyle = "#141518"),
          s.fillRect(0, 0, r, r),
          (s.globalAlpha = 0.18));
        for (let a = 0; a < r; a += 4)
          ((s.strokeStyle = a % 8 === 0 ? "#85888d" : "#050506"),
            s.beginPath(),
            s.moveTo(a, 0),
            s.lineTo(a, r),
            s.stroke(),
            s.beginPath(),
            s.moveTo(0, a),
            s.lineTo(r, a),
            s.stroke());
        s.globalAlpha = 0.08;
        for (let a = 0; a < 900; a += 1) {
          const n = 120 + Math.floor(Math.random() * 60);
          ((s.fillStyle = `rgb(${n} ${n} ${n})`),
            s.fillRect(Math.random() * r, Math.random() * r, 1, 1));
        }
      },
      256,
    ),
  _s = (t) =>
    Ve(
      t,
      (s, r) => {
        ((s.fillStyle = "#d4d0c7"), s.fillRect(0, 0, r, r));
        for (let a = 1; a < r; a += 3) {
          const n = 0.08 + Math.random() * 0.13;
          ((s.strokeStyle = `rgba(63, 58, 52, ${n})`),
            (s.lineWidth = Math.random() > 0.93 ? 1.5 : 0.65),
            s.beginPath(),
            s.moveTo(0, a + Math.random()),
            s.bezierCurveTo(r * 0.3, a - 1, r * 0.72, a + 1, r, a),
            s.stroke());
        }
        s.globalAlpha = 0.08;
        for (let a = 0; a < 500; a += 1)
          ((s.fillStyle = a % 2 ? "#fff" : "#594f46"),
            s.fillRect(Math.random() * r, Math.random() * r, 1, 1));
      },
      512,
    ),
  Os = (t) =>
    Ve(
      t,
      (s, r) => {
        ((s.fillStyle = "#d7d3ca"), s.fillRect(0, 0, r, r));
        for (let a = -r; a < r * 2; a += 18)
          ((s.strokeStyle = "#22252a"),
            (s.lineWidth = 9),
            s.beginPath(),
            s.moveTo(a, r),
            s.lineTo(a + r, 0),
            s.stroke());
      },
      128,
    ),
  Ne = (t, s, r) => {
    const a = new gs(),
      n = Math.min(t, s) * 0.035;
    (a.moveTo(-t / 2 + n, -s / 2),
      a.lineTo(t / 2 - n, -s / 2),
      a.quadraticCurveTo(t / 2, -s / 2, t / 2, -s / 2 + n),
      a.lineTo(t / 2, s / 2 - n),
      a.quadraticCurveTo(t / 2, s / 2, t / 2 - n, s / 2),
      a.lineTo(-t / 2 + n, s / 2),
      a.quadraticCurveTo(-t / 2, s / 2, -t / 2, s / 2 - n),
      a.lineTo(-t / 2, -s / 2 + n),
      a.quadraticCurveTo(-t / 2, -s / 2, -t / 2 + n, -s / 2));
    const l = new fs(a),
      o = l.attributes.position,
      p = l.attributes.uv;
    for (let d = 0; d < o.count; d += 1)
      p.setXY(d, (o.getX(d) + t / 2) / t, (o.getY(d) + s / 2) / s);
    return ((p.needsUpdate = !0), new ae(l, r));
  },
  Bs = (t, s) => {
    const r = t.attributes.position;
    for (let a = 0; a < r.count; a += 1) {
      const n = r.getX(a),
        o = (1 - ie.clamp((n + s / 2) / s, 0, 1)) ** 3 * 0.012;
      r.setZ(a, r.getZ(a) * (1 - o));
    }
    return ((r.needsUpdate = !0), t.computeVertexNormals(), t);
  },
  Us = (t) => {
    t.traverse((s) => {
      (s.geometry?.dispose?.(),
        (Array.isArray(s.material) ? s.material : [s.material])
          .filter(Boolean)
          .forEach((a) => {
            (Object.values(a).forEach((n) => {
              n?.isTexture && n.dispose();
            }),
              a.dispose?.());
          }));
    });
  },
  Vs = ({ coverTexture: t, renderer: s }) => {
    const f = 0.20400000000000001,
      i = new Te(),
      x = Is(s),
      y = _s(s),
      k = Os(s);
    (y.repeat.set(1.25, 4), k.repeat.set(4, 1));
    const v = new ms({
        color: 1447706,
        map: x,
        bumpMap: x,
        bumpScale: 0.006,
        roughness: 0.82,
        metalness: 0.02,
        sheen: 0.3,
        sheenColor: 8226194,
        sheenRoughness: 0.86,
      }),
      S = new ce({
        color: 14144457,
        roughness: 0.92,
      }),
      j = new ce({
        color: 14078406,
        map: y,
        bumpMap: y,
        bumpScale: 0.008,
        roughness: 0.94,
      }),
      $ = new ce({
        color: 2434602,
        roughness: 0.9,
        side: Re,
      }),
      V = new ce({
        color: 16777215,
        map: t,
        roughness: 0.7,
        metalness: 0.01,
        side: Re,
      }),
      R = Bs(new pe(1.706, 1.267, f, 3, 0.0025), 1.706),
      P = new ae(R, S);
    ((P.castShadow = !0),
      (P.receiveShadow = !0),
      (P.position.x = 0.012),
      i.add(P));
    const _ = new Te();
    _.position.set(-1.78 * 0.5, 0, -0.23 * 0.5 - 0.032 * 0.5);
    const Y = new ae(new pe(1.78, 1.335, 0.032, 3, 0.0045), v);
    ((Y.position.x = 1.78 * 0.5),
      (Y.castShadow = !0),
      (Y.receiveShadow = !0),
      _.add(Y),
      i.add(_));
    const Z = new Te();
    Z.position.set(-1.78 * 0.5, 0, 0.23 * 0.5 + 0.032 * 0.5);
    const ee = new ae(new pe(1.78, 1.335, 0.032, 3, 0.0045), v);
    ((ee.position.x = 1.78 * 0.5),
      (ee.castShadow = !0),
      (ee.receiveShadow = !0),
      Z.add(ee));
    const U = Ne(1.78 - 0.035, 1.335 - 0.035, V);
    (U.position.set(1.78 * 0.5, 0, 0.032 * 0.55), Z.add(U));
    const M = Ne(1.78 - 0.045, 1.335 - 0.045, $);
    (M.position.set(1.78 * 0.5, 0, -0.032 * 0.55),
      (M.rotation.y = Math.PI),
      Z.add(M));
    const A = Ne(1.78 - 0.045, 1.335 - 0.045, $);
    (A.position.set(1.78 * 0.5, 0, 0.032 * 0.55), _.add(A), i.add(Z));
    const O = new ae(
      new pe(0.014, 1.335 - 0.012, 0.23 + 0.032 * 1.88, 2, 0.0015),
      v,
    );
    ((O.position.x = -1.78 * 0.5 - 0.014 * 0.35),
      (O.castShadow = !0),
      i.add(O));
    const re = new ae(
      new pe(
        0.082 * 0.68,
        1.335 - 0.056,
        Math.max(0.045, f - 0.008),
        2,
        0.0025,
      ),
      new ce({
        color: 7367779,
        roughness: 0.95,
      }),
    );
    ((re.position.x = -1.78 * 0.5 + 0.082 * 0.38), i.add(re));
    const C = new ce({
      color: 526602,
      roughness: 0.84,
    });
    [-1, 1].forEach((D) => {
      const N = new ae(new Ee(0.024, 1.265, 0.012), C);
      (N.position.set(-1.78 * 0.5 + 0.018, 0, D * (0.23 * 0.5 + 0.032 * 0.5)),
        i.add(N));
    });
    const F = new ce({
      color: 16777215,
      map: k,
      roughness: 0.78,
    });
    [-1, 1].forEach((D) => {
      const N = new ae(new hs(0.012, 0.012, f * 0.88, 20), F);
      ((N.rotation.x = Math.PI / 2),
        N.position.set(-1.706 * 0.5 + 0.046, D * (1.267 * 0.5 - 0.004), 0),
        i.add(N));
    });
    const L = Ne(
      0.034,
      1.267 * 0.76,
      new ce({
        color: 6365995,
        roughness: 0.72,
      }),
    );
    (L.position.set(-1.706 * 0.5 + 0.1, -0.07, 0.23 * 0.5 + 0.004),
      (L.rotation.z = -0.025),
      i.add(L));
    for (let D = 0; D < 6; D += 1) {
      const N = new ae(
        new Ee(0.008, 1.242, 0.006),
        new ce({
          color: D % 2 ? 13091512 : 15657697,
          roughness: 0.92,
        }),
      );
      (N.position.set(1.706 * 0.5 + 0.013, 0, -f * 0.42 + (D * f * 0.84) / 5),
        i.add(N));
    }
    const B = new ae(new be(f - 0.01, 1.267 - 0.024), j);
    ((B.rotation.y = Math.PI / 2),
      (B.position.x = 1.706 * 0.5 + 0.018),
      i.add(B),
      [-1, 1].forEach((D) => {
        const N = new ae(new be(1.681, f - 0.012), j);
        ((N.rotation.x = -Math.PI / 2),
          (N.position.y = D * (1.267 * 0.5 + 0.006)),
          D < 0 && (N.rotation.z = Math.PI),
          i.add(N));
      }));
    for (let D = 0; D < 5; D += 1) {
      const N = new ae(
        new be(1.681, 1.242),
        new ce({
          color: 14802388,
          roughness: 0.96,
          side: Re,
        }),
      );
      (N.position.set(0.01, 0, f * 0.5 + 0.002 + D * 0.0015),
        (N.rotation.z = (D - 2) * 0.0015),
        i.add(N));
    }
    const I = new ae(
      new be(1.78 * 1.28, 1.335 * 0.84),
      new us({
        color: 0,
        transparent: !0,
        opacity: 0.28,
        depthWrite: !1,
      }),
    );
    return (
      I.position.set(0.06, -1.335 * 0.58, -0.38),
      (I.rotation.x = -Math.PI / 2),
      i.add(I),
      {
        root: i,
        frontPivot: Z,
        textures: [x, y, k],
      }
    );
  };
function zs({ coverUrl: t = "", title: s = "Agent skill" }) {
  const r = React.useRef(null),
    a = React.useRef(null),
    n = React.useRef(() => {}),
    [l, o] = React.useState("loading"),
    p = (d) => {
      const c = {
        ArrowLeft: {
          yaw: -Math.PI / 8,
        },
        ArrowRight: {
          yaw: Math.PI / 8,
        },
        ArrowUp: {
          pitch: -0.12,
        },
        ArrowDown: {
          pitch: 0.12,
        },
      }[d.key];
      c && (d.preventDefault(), n.current(c));
    };
  return (
    React.useEffect(() => {
      const d = r.current,
        c = a.current;
      if (!d || !c || !t) return;
      let g = !1;
      queueMicrotask(() => {
        g || o("loading");
      });
      let h;
      try {
        h = new ls({
          canvas: c,
          alpha: !0,
          antialias: !0,
          powerPreference: "high-performance",
        });
      } catch {
        queueMicrotask(() => o("fallback"));
        return;
      }
      (h.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6)),
        (h.shadowMap.enabled = !0),
        (h.shadowMap.type = is),
        (h.outputColorSpace = Fe),
        (h.toneMapping = ns),
        (h.toneMappingExposure = 1.05));
      const m = new os(),
        f = new cs(31, 1, 0.1, 20);
      (f.position.set(0.1, 0.1, 4.2),
        f.lookAt(0, 0, 0),
        m.add(new ds(16053488, 1513760, 1.8)));
      const i = new Ze(16777215, 3.1);
      (i.position.set(2.8, 4.2, 4.7),
        (i.castShadow = !0),
        i.shadow.mapSize.set(1024, 1024),
        m.add(i));
      const x = new Ze(11450570, 1.65);
      (x.position.set(-4, 1.4, -1.8), m.add(x));
      const y = new Te();
      (y.rotation.set(-0.17, -0.3, -0.025), (y.position.y = 0.02), m.add(y));
      const k = new Ce(),
        v = new Ce(),
        S = new Ce(-0.17, -0.3);
      let j = 0,
        $ = !0,
        V = !document.hidden,
        R = !1,
        P = null,
        _ = 0,
        Y = 0,
        Z = 0,
        ee = 0,
        U = 0,
        M = 0,
        A = 0,
        O = null,
        re = null,
        C = !1;
      const F = window.matchMedia("(prefers-reduced-motion: reduce)"),
        L = () => {
          const { width: b, height: E } = d.getBoundingClientRect();
          if (!b || !E) return;
          (h.setSize(b, E, !1), (f.aspect = b / E), f.updateProjectionMatrix());
          const X = b < 660;
          f.position.z = X ? 4.8 : 4.2;
        },
        B = (b = 0) => {
          if (((j = 0), !O)) return;
          const E = !F.matches,
            X = A ? Math.min((b - A) / 16.667, 3) : 1;
          ((A = b),
            !R && E
              ? ((S.y += U * X),
                (S.x = ie.clamp(S.x + M * X, -1.05, 1.05)),
                (U *= 0.925 ** X),
                (M *= 0.89 ** X),
                Math.abs(U) < 8e-5 && (U = 0),
                Math.abs(M) < 8e-5 && (M = 0))
              : E || ((U = 0), (M = 0)),
            k.lerp(v, E ? 0.075 : 1));
          const w = E && !R ? Math.sin(b * 55e-5) : 0,
            T = E && !R ? k.y * 0.055 : 0,
            te = E && !R ? k.x * 0.075 : 0,
            xe = R || !E ? 0.24 : 0.14;
          ((y.rotation.x = ie.lerp(y.rotation.x, S.x + T + w * 0.012, xe)),
            (y.rotation.y = ie.lerp(y.rotation.y, S.y + te, xe)),
            (y.position.y =
              0.02 + (E && !R ? Math.sin(b * 72e-5) * 0.018 : 0)));
          const It = Math.abs(v.x) + Math.abs(v.y) > 0.04,
            qe = ie.clamp(Math.abs(U) * 0.85, 0, 0.11);
          ((O.frontPivot.rotation.y = ie.lerp(
            O.frontPivot.rotation.y,
            E && (R || qe > 0.004) ? -0.04 - qe : It ? -0.085 : -0.025,
            0.07,
          )),
            h.render(m, f),
            C || ((C = !0), o("ready")),
            $ && V && E && (j = requestAnimationFrame(B)));
        },
        I = () => {
          !j && O && $ && V && (j = requestAnimationFrame(B));
        };
      ((n.current = ({ yaw: b = 0, pitch: E = 0, reset: X = !1 } = {}) => {
        (S.set(X ? -0.17 : ie.clamp(S.x + E, -1.05, 1.05), X ? -0.3 : S.y + b),
          (U = 0),
          (M = 0),
          I());
      }),
        new ps().load(
          t,
          (b) => {
            if (g) {
              b.dispose();
              return;
            }
            ((re = b),
              (b.colorSpace = Fe),
              (b.anisotropy = Math.min(8, h.capabilities.getMaxAnisotropy())),
              (O = Vs({
                coverTexture: b,
                renderer: h,
              })),
              y.add(O.root),
              L(),
              I());
          },
          void 0,
          () => {
            g || o("fallback");
          },
        ));
      const N = (b) => {
          if (R && b.pointerId === P) {
            const X = performance.now(),
              w = b.clientX - _,
              T = b.clientY - Y,
              te = Math.max(8, X - Z);
            ((ee += Math.hypot(w, T)),
              (S.y += w * 0.009),
              (S.x = ie.clamp(S.x + T * 0.006, -1.05, 1.05)),
              (U = ie.clamp((w * 0.0028 * 16.667) / te, -0.11, 0.11)),
              (M = ie.clamp((T * 0.0015 * 16.667) / te, -0.055, 0.055)),
              (_ = b.clientX),
              (Y = b.clientY),
              (Z = X),
              I());
            return;
          }
          const E = d.getBoundingClientRect();
          (v.set(
            ie.clamp(((b.clientX - E.left) / E.width) * 2 - 1, -1, 1),
            ie.clamp(-(((b.clientY - E.top) / E.height) * 2 - 1), -1, 1),
          ),
            I());
        },
        q = (b) => {
          b.button !== 0 ||
            P !== null ||
            ((R = !0),
            (P = b.pointerId),
            (_ = b.clientX),
            (Y = b.clientY),
            (Z = performance.now()),
            (ee = 0),
            (U = 0),
            (M = 0),
            v.set(0, 0),
            (d.dataset.dragging = "true"),
            c.setPointerCapture?.(b.pointerId),
            I());
        },
        z = (b, E = !1) => {
          if (P === null || (b?.pointerId != null && b.pointerId !== P)) return;
          const X = P;
          ((R = !1),
            (P = null),
            c.hasPointerCapture?.(X) && c.releasePointerCapture(X),
            (d.dataset.dragging = "false"),
            v.set(0, 0));
          const w = b?.pointerType === "touch" ? 12 : 8;
          ((E || F.matches || ee < w) && ((U = 0), (M = 0)), I());
        },
        W = (b) => z(b, !0),
        K = () => {
          R || (v.set(0, 0), I());
        },
        G = () => z(null, !0),
        ne = () => {
          ((V = !document.hidden),
            V ? I() : (z(null, !0), j && cancelAnimationFrame(j)),
            (j = 0));
        },
        oe = (b) => {
          (b.preventDefault(),
            j && cancelAnimationFrame(j),
            (j = 0),
            o("fallback"));
        },
        de = new ResizeObserver(L);
      de.observe(d);
      const se = new IntersectionObserver(
        ([b]) => {
          (($ = b.isIntersecting),
            $ ? I() : j && cancelAnimationFrame(j),
            $ || (j = 0));
        },
        {
          rootMargin: "100px",
        },
      );
      return (
        se.observe(d),
        c.addEventListener("pointerdown", q),
        d.addEventListener("pointermove", N, {
          passive: !0,
        }),
        d.addEventListener("pointerleave", K, {
          passive: !0,
        }),
        c.addEventListener("pointerup", z),
        c.addEventListener("pointercancel", W),
        c.addEventListener("lostpointercapture", z),
        window.addEventListener("blur", G),
        document.addEventListener("visibilitychange", ne),
        c.addEventListener("webglcontextlost", oe, !1),
        F.addEventListener?.("change", I),
        L(),
        () => {
          if (
            ((g = !0),
            (n.current = () => {}),
            j && cancelAnimationFrame(j),
            P !== null && c.hasPointerCapture?.(P))
          ) {
            const b = P;
            ((P = null), c.releasePointerCapture(b));
          }
          (c.removeEventListener("pointerdown", q),
            d.removeEventListener("pointermove", N),
            d.removeEventListener("pointerleave", K),
            c.removeEventListener("pointerup", z),
            c.removeEventListener("pointercancel", W),
            c.removeEventListener("lostpointercapture", z),
            window.removeEventListener("blur", G),
            document.removeEventListener("visibilitychange", ne),
            c.removeEventListener("webglcontextlost", oe),
            F.removeEventListener?.("change", I),
            de.disconnect(),
            se.disconnect(),
            O &&
              (y.remove(O.root),
              Us(O.root),
              O.textures.forEach((b) => b.dispose())),
            re?.dispose(),
            h.dispose(),
            m.clear());
        }
      );
    }, [t]),
    (
      <figure
        ref={r}
        className={`skill-book-showcase is-${l}`}
        aria-label={`${s} skill cover presented as a 3D book`}
        data-source-commit={Ds}
      >
        <img
          className="skill-book-showcase__poster"
          src={t}
          alt={`${s} skill cover`}
        />
        <canvas
          ref={a}
          className="skill-book-showcase__canvas"
          role="img"
          tabIndex={0}
          aria-label={`${s} interactive 3D book. Drag to rotate it in 360 degrees.`}
          aria-describedby="skill-book-showcase-instructions"
          onKeyDown={p}
        />
        <span
          id="skill-book-showcase-instructions"
          className="skill-book-showcase__instructions"
        >
          {
            "Drag the book to inspect every side. Use the arrow keys to rotate it, or reset the view."
          }
        </span>
        <button
          type="button"
          className="skill-book-showcase__reset"
          aria-label="Reset 3D book rotation"
          onClick={() =>
            n.current({
              reset: !0,
            })
          }
        >
          {"Reset view"}
        </button>
      </figure>
    )
  );
}
const Ws = 3,
  Pt = (t = {}) => {
    const s =
      t?.publishedAt ||
      t?.published_at ||
      t?.createdAt ||
      t?.created_at ||
      t?.updatedAt ||
      t?.updated_at ||
      t?.source?.publishedAt ||
      t?.source?.published_at ||
      t?.source?.createdAt ||
      t?.source?.created_at ||
      t?.source?.updatedAt ||
      t?.source?.updated_at;
    if (!s) return 0;
    if (typeof s.toDate == "function") return s.toDate().getTime();
    if (typeof s.seconds == "number") return s.seconds * 1e3;
    const r = new Date(s);
    return Number.isNaN(r.getTime()) ? 0 : r.getTime();
  },
  Ct = (t) => {
    const s = new Date(t);
    return (s.setMonth(s.getMonth() - Ws), s.getTime());
  },
  Rt = (t, s) =>
    t
      .map((r, a) => ({
        template: r,
        index: a,
        views: Number(r?.views || 0),
        dateValue: Pt(r),
      }))
      .filter(s)
      .sort(
        (r, a) =>
          a.dateValue - r.dateValue || a.views - r.views || r.index - a.index,
      )
      .map(({ template: r }) => r),
  Hs = (t = [], s = new Date()) => {
    const r = Ct(s);
    return Rt(t, ({ dateValue: a }) => a >= r);
  },
  qs = (t = [], s = new Date()) => {
    const r = Ct(s),
      a = Rt(t, ({ template: l, dateValue: o }) => o >= r || xs(l, "skills")),
      n = new Set();
    return a.filter((l) => {
      const o = [l.slug, l.id, l.docId, l.templateId, l.template_id]
          .map((d) =>
            String(d || "")
              .trim()
              .toLowerCase(),
          )
          .filter(Boolean),
        p = o.some((d) => n.has(d));
      return (o.forEach((d) => n.add(d)), !p);
    });
  },
  Gs = Object.freeze([
    {
      key: "idle",
      label: "Copy",
    },
    {
      key: "copied",
      label: "Copied",
    },
    {
      key: "error",
      label: "Retry",
    },
  ]),
  Xs = Object.freeze({
    "webgl-landing-steering":
      "/images/skill-covers/variants/webgl-landing-steering-800w.webp",
    "skill-webgl-landing-steering":
      "/images/skill-covers/variants/webgl-landing-steering-800w.webp",
    "unicorn-studio": "/images/skill-covers/variants/unicorn-studio-800w.webp",
    "skill-unicorn-studio-no-code-webgl-scenes-embed-sdk":
      "/images/skill-covers/variants/unicorn-studio-800w.webp",
    threejs: "/images/skill-covers/variants/threejs-800w.webp",
    "skill-three-js-webgl-3d-scenes":
      "/images/skill-covers/variants/threejs-800w.webp",
    "technical-wireframe-info-layout":
      "/images/skill-covers/technical-wireframe-info-layout.webp",
    "skill-technical-wireframe-info-layout":
      "/images/skill-covers/technical-wireframe-info-layout.webp",
    "tech-green-dark-mode-modern":
      "/images/skill-covers/variants/tech-green-dark-mode-modern-800w.webp",
    "skill-tech-green-dark-mode-modern":
      "/images/skill-covers/variants/tech-green-dark-mode-modern-800w.webp",
    tailwindcss: "/images/skill-covers/variants/tailwindcss-800w.webp",
    "skill-tailwind-css-utility-first-styling":
      "/images/skill-covers/variants/tailwindcss-800w.webp",
    "ui-design-system":
      "/images/skill-covers/variants/ui-design-system-800w.webp",
    "skill-ui-design-system":
      "/images/skill-covers/variants/ui-design-system-800w.webp",
    "tailwind-design-system":
      "/images/skill-covers/variants/tailwind-design-system-v4-800w.webp",
    "skill-tailwind-design-system-v4":
      "/images/skill-covers/variants/tailwind-design-system-v4-800w.webp",
    "threejs-animation":
      "/images/skill-covers/variants/three-js-animation-800w.webp",
    "skill-three-js-animation":
      "/images/skill-covers/variants/three-js-animation-800w.webp",
    copywriting: "/images/skill-covers/copywriting.webp",
    "skill-copywriting": "/images/skill-covers/copywriting.webp",
    "web-interface-guidelines":
      "/images/skill-covers/web-interface-guidelines.webp",
    "skill-web-interface-guidelines":
      "/images/skill-covers/web-interface-guidelines.webp",
    "cinematic-gsap-lenis-motion-system":
      "/images/skill-covers/cinematic-gsap-lenis-motion-system.webp",
    "skill-cinematic-gsap-lenis-motion-system":
      "/images/skill-covers/cinematic-gsap-lenis-motion-system.webp",
    "background-grid-webgl": "/images/skill-covers/background-grid-webgl.webp",
    "skill-background-grid-webgl":
      "/images/skill-covers/background-grid-webgl.webp",
    "operational-enterprise-ai":
      "/images/skill-covers/operational-enterprise-ai.webp",
    "skill-operational-enterprise-ai":
      "/images/skill-covers/operational-enterprise-ai.webp",
  }),
  At = (t = {}) =>
    (me(t) &&
      ke(t)
        .map((s) => {
          const r = Xs[s];
          return (
            r ||
            `/images/skill-covers/variants/${s.replace(/^skill-/, "")}-800w.webp`
          );
        })
        .find(Boolean)) ||
    "",
  at = (t = "") =>
    String(t || "")
      .replace(/^---[\s\S]*?---\s*/u, "")
      .replace(/```[\s\S]*?```/gu, " ")
      .replace(/!\[[^\]]*\]\([^)]*\)/gu, " ")
      .replace(/\[([^\]]+)\]\([^)]*\)/gu, "$1")
      .replace(/^#{1,6}\s+.*$/gmu, " ")
      .replace(/^\s*[-*+]\s+/gmu, "")
      .replace(/[`*_>|]/gu, " ")
      .replace(/\s+/gu, " ")
      .trim(),
  Ys = (t = "", s = 260) => {
    const r = String(t || "").trim();
    return r.length <= s
      ? r
      : `${r
          .slice(0, s - 1)
          .replace(/\s+\S*$/u, "")
          .trim()}…`;
  },
  Js = (t = {}) => {
    const s = ye([
        t?.markdownExcerpt,
        t?.markdown_excerpt,
        t?.markdownSource,
        t?.markdown_source,
        t?.markdown,
      ]),
      r = String(s || "")
        .replace(/^---[\s\S]*?---\s*/u, "")
        .replace(/```[\s\S]*?```/gu, " ")
        .split(/\n\s*\n/gu)
        .map(at)
        .find((n) => n.length >= 48),
      a = at(ye([t?.summary, t?.description, t?.subtitle]));
    return Ys(
      r ||
        a ||
        "Reusable instructions for a focused creative and technical workflow.",
    );
  };
function Ks({ template: t = {} }) {
  return (
    <div className="templates-library-gallery-book-page" aria-hidden="true">
      <span className="templates-library-gallery-book-page-kicker">
        {"Inside the skill"}
      </span>
      <div className="templates-library-gallery-book-page-copy">
        <span className="templates-library-gallery-book-page-rule" />
        <h3>{t.title || "Agent Skill"}</h3>
        <p>{Js(t)}</p>
        <span className="templates-library-gallery-book-page-rule" />
      </div>
      <span className="templates-library-gallery-book-page-folio">
        {"SKILL.MD · 001"}
      </span>
    </div>
  );
}
function ze({ index: t = 0 }) {
  return (
    <article
      className="templates-library-gallery-card templates-library-gallery-placeholder"
      aria-hidden="true"
    >
      <div className="templates-library-gallery-placeholder-surface">
        <H
          cells={18}
          rows={2}
          phase={t * 2}
          className="templates-library-gallery-placeholder-glyphs"
        />
        <span className="templates-library-gallery-placeholder-line" />
        <span className="templates-library-gallery-placeholder-line is-short" />
      </div>
    </article>
  );
}
function Zs() {
  return (
    <span className="templates-library-gallery-copy-visual" aria-hidden="true">
      <span className="templates-library-gallery-copy-icon">
        <J
          icon="solar:copy-linear"
          width={14}
          height={14}
          className="templates-library-gallery-copy-icon-glyph is-idle"
        />
        <J
          icon="solar:check-circle-linear"
          width={14}
          height={14}
          className="templates-library-gallery-copy-icon-glyph is-copied"
        />
        <J
          icon="solar:restart-linear"
          width={14}
          height={14}
          className="templates-library-gallery-copy-icon-glyph is-error"
        />
        <span className="templates-library-gallery-copy-confirm-ring" />
        <span className="templates-library-gallery-copy-spark is-one" />
        <span className="templates-library-gallery-copy-spark is-two" />
        <span className="templates-library-gallery-copy-spark is-three" />
      </span>
      <span className="templates-library-gallery-copy-text">
        {Gs.map(({ key: t, label: s }) => (
          <span
            key={t}
            className={`templates-library-gallery-copy-word is-${t}`}
          >
            {[...s].map((r, a) => (
              <span
                key={`${t}-${r}-${a}`}
                className="templates-library-gallery-copy-letter"
                style={{
                  "--copy-letter-index": a,
                }}
              >
                {r}
              </span>
            ))}
          </span>
        ))}
      </span>
    </span>
  );
}
function Qs({ title: t = "" }) {
  const s = String(t || "").trim(),
    r = s.split(/\s+/).filter(Boolean);
  return (
    <p className="templates-library-gallery-hover-title" aria-label={s}>
      {r.map((a, n) => (
        <span
          key={`${a}-${n}`}
          className="templates-library-gallery-title-word"
          style={{
            "--gallery-word-index": n,
          }}
          aria-hidden="true"
        >
          {a}
        </span>
      ))}
    </p>
  );
}
const We = (t = {}) =>
    ye([
      t.previewVideoUrl,
      t.preview_video_url,
      t.videoPreviewUrl,
      t.video_preview_url,
    ]),
  Lt = (t = {}) => `${Se(t)}/source`,
  $t = (t = {}, s = null) => {
    const r = String(t?.title || "this template").trim(),
      a = Qt(t),
      n = typeof s?.source == "string" ? s.source.trim() : "";
    if (n) {
      const d = String(s?.language || a || "text")
        .trim()
        .toLowerCase();
      return `Use the "${r}" template as the starting point. Preserve its layout, responsive behavior, and interactions, then adapt it to my request.

<template-source language="${d}">
${n}
</template-source>`;
    }
    const l = typeof window < "u" ? window.location.origin : "",
      o = /^https?:\/\/(?:www\.)?designcode\.io$/i.test(l)
        ? l
        : "https://designcode.io",
      p = new URL(Lt(t), o).toString();
    return `Use the "${r}" template as the starting point. Read the linked plain-text ${a} source, preserve its layout, responsive behavior, and interactions, then adapt it to my request.

${p}`;
  },
  Et = async (t = "") => {
    if (navigator.clipboard?.writeText)
      try {
        return (await navigator.clipboard.writeText(t), !0);
      } catch {}
    const s = document.createElement("textarea");
    ((s.value = t),
      s.setAttribute("readonly", ""),
      (s.style.position = "fixed"),
      (s.style.opacity = "0"),
      document.body.appendChild(s),
      s.select());
    try {
      return document.execCommand("copy");
    } catch {
      return !1;
    } finally {
      s.remove();
    }
  };
function ea({
  template: t,
  isActive: s = !1,
  shouldLoad: r = !1,
  isAgentSkill: a = !1,
  skillCoverUrl: n = "",
  onSkillCoverError: l = void 0,
}) {
  const o = React.useRef(null),
    [p, d] = React.useState(""),
    c = We(t),
    g = !!c && p === c,
    h = !!c && r;
  return (
    React.useEffect(() => {
      const m = o.current;
      if (!m) return;
      const f = window.matchMedia?.(
        "(prefers-reduced-motion: reduce)",
      )?.matches;
      if (!s || f) {
        (m.pause(), (m.currentTime = 0));
        return;
      }
      if (!g) return;
      const i = m.play();
      return (
        i?.catch && i.catch(() => {}),
        () => {
          (m.pause(), (m.currentTime = 0));
        }
      );
    }, [s, g, c]),
    (
      <div
        className={`templates-library-gallery-video-preview${s ? " is-active" : ""}${g ? " is-ready" : ""}`}
        aria-label={`${c ? "Video" : "Image"} preview of ${t.title}`}
        aria-busy={h && !g}
        data-preview-loading={h && !g ? "true" : "false"}
        data-preview-ready={g ? "true" : "false"}
      >
        {n ? (
          jsxRuntime.jsx(fe, {
            src: n,
            preferredWidth: 800,
            maxSrcSetWidth: 800,
            sizes: "(max-width: 559px) 92vw, (max-width: 767px) 46vw, 33vw",
            alt: t.title,
            loading: "eager",
            decoding: "async",
            onError: l,
          })
        ) : a ? (
          <div
            className="templates-library-gallery-skill-cover-fallback"
            aria-hidden="true"
          >
            <span>{"DesignCode Skill Library"}</span>
            <strong>{t.title || "Agent Skill"}</strong>
            <div className="templates-library-gallery-skill-cover-fallback-ui">
              <i />
              <i />
              <i />
            </div>
          </div>
        ) : (
          jsxRuntime.jsx(vt, {
            template: t,
            preferredWidth: 800,
            sizes: "(max-width: 559px) 92vw, (max-width: 767px) 46vw, 33vw",
            loading: "eager",
          })
        )}
        {h ? (
          <video
            ref={o}
            src={c}
            muted={!0}
            playsInline={!0}
            loop={!0}
            preload="auto"
            tabIndex={-1}
            aria-hidden="true"
            onLoadedData={() => d(c)}
            onCanPlay={() => d(c)}
            onError={() => d("")}
          />
        ) : null}
      </div>
    )
  );
}
function He({
  template: t,
  index: s = 0,
  hasMemberAccess: r = !1,
  onRequestMemberAccess: a,
}) {
  const n = React.useRef(null),
    l = React.useRef(null),
    o = !!We(t),
    p = me(t),
    d = At(t),
    [c, g] = React.useState(""),
    h = !!d && c !== d,
    [m, f] = React.useState("idle"),
    [i, x] = React.useState(!1),
    [y, k] = React.useState(
      () => typeof window < "u" && !("IntersectionObserver" in window) && o,
    );
  (React.useEffect(() => {
    const S = n.current;
    if (!S || !o || !("IntersectionObserver" in window)) return;
    const j = new IntersectionObserver(
      ([$]) => {
        $?.isIntersecting && (k(!0), j.disconnect());
      },
      {
        rootMargin: "280px 0px",
        threshold: 0,
      },
    );
    return (j.observe(S), () => j.disconnect());
  }, [o]),
    React.useEffect(
      () => () => {
        l.current && window.clearTimeout(l.current);
      },
      [],
    ));
  const v = async (S) => {
    if ((S.preventDefault(), S.stopPropagation(), !r)) {
      a?.(Se(t));
      return;
    }
    let j = "";
    try {
      const V = await dt(t.slug);
      j = $t(t, V);
    } catch {
      (f("error"),
        l.current && window.clearTimeout(l.current),
        (l.current = window.setTimeout(() => f("idle"), 1800)));
      return;
    }
    const $ = await Et(j);
    (f($ ? "copied" : "error"),
      l.current && window.clearTimeout(l.current),
      (l.current = window.setTimeout(() => f("idle"), 1800)));
  };
  return (
    <article
      ref={n}
      className={`spotlight-card templates-library-gallery-card animate-on-scroll${p ? " has-skill-cover" : ""}`}
      style={{
        animationDelay: `${0.14 + s * 0.04}s`,
      }}
      data-template-views={Number(t?.views || 0)}
      data-template-date={Pt(t)}
      data-template-preview={o ? "video" : "image"}
      data-template-preview-active={i ? "true" : "false"}
      onMouseEnter={() => x(!0)}
      onMouseLeave={() => x(!1)}
    >
      <a
        href={Se(t)}
        className="templates-library-gallery-link"
        aria-label={`Open ${t.title}`}
      />
      {jsxRuntime.jsx(ea, {
        template: t,
        isActive: i,
        shouldLoad: y,
        isAgentSkill: p,
        skillCoverUrl: h ? d : "",
        onSkillCoverError: () => g(d),
      })}
      {p ? <Ks template={t} /> : null}
      <div className="templates-library-gallery-meta">
        {jsxRuntime.jsx(ss, {
          template: t,
        })}
        <div className="templates-library-gallery-meta-copy">
          <span>{me(t) ? "Skill" : "Template"}</span>
          <Qs title={t.title} />
        </div>
      </div>
      <Le
        type="button"
        size="sm"
        radius={10}
        lineColor="#ffffff"
        baseColor="#525866"
        intensity={1.15}
        shineSize={10}
        shineFade={42}
        thickness={0.9}
        speed={0.3}
        proximity={180}
        autoAnimate={!0}
        className={`templates-library-gallery-copy${m === "copied" ? " is-copied" : ""}${m === "error" ? " is-error" : ""}`}
        onClick={v}
        data-agent-source={Lt(t)}
        aria-label={`Copy agent prompt for ${t.title}`}
        title="Copy prompt and source link"
      >
        <Zs />
        <span className="sr-only" aria-live="polite">
          {m === "copied"
            ? `Copied agent prompt for ${t.title}`
            : m === "error"
              ? `Could not copy the agent prompt for ${t.title}. Retry.`
              : ""}
        </span>
      </Le>
    </article>
  );
}
function Sa({
  pathname: t = "/templates",
  isLoggedIn: s = !1,
  hasMemberAccess: r = !1,
  onRequestMemberAccess: a,
  userEmail: n = "",
  contentCacheScope: l = "",
}) {
  const o = React.useRef(null),
    p = De(l),
    d = p.templates,
    [c, g] = React.useState(""),
    [h, m] = React.useState("all"),
    [f, i] = React.useState(1),
    x = p.status === Q.loading,
    y = React.useMemo(() => qs(d), [d]),
    k = React.useMemo(() => bt(y), [y]),
    v = React.useMemo(() => jt(y, c, h), [y, h, c]),
    S = ht(v.length),
    j = wt(f, S),
    $ = React.useMemo(() => ut(v, j), [v, j]),
    V = !!(c.trim() || h !== "all"),
    R = React.useRef(null),
    P = React.useRef(null);
  gt(o, ".spotlight-card", ft);
  const _ = (M) => {
      const A = P.current;
      if (!A) return;
      const O = A.getBoundingClientRect();
      (A.style.setProperty("--flashlight-x", `${M.clientX - O.left}px`),
        A.style.setProperty("--flashlight-y", `${M.clientY - O.top}px`));
    },
    Y = (M) => {
      (R.current?.classList.add("is-flashlight-active"), _(M));
    },
    Z = () => {
      const M = R.current,
        A = P.current;
      (M?.classList.remove("is-flashlight-active"),
        A &&
          (A.style.setProperty("--flashlight-x", "50%"),
          A.style.setProperty("--flashlight-y", "50%")));
    },
    ee = (M) => {
      (g(M.target.value), i(1));
    },
    U = (M = "all") => {
      (m(M), i(1));
    };
  return (
    <div ref={o} className="page templates-library-page">
      <div className="app-shell">
        <div className="background-grid" />
        <Ie />
        {jsxRuntime.jsx(he, {
          pathname: t,
          isLoggedIn: s,
          userEmail: n,
          subNavKey: "templates",
          subNavCreate: "template",
        })}
        <main id="top">
          <section
            id="templates"
            ref={R}
            className="included-pricing-section page-heading-section page-heading-tight templates-library-pricing-hero"
            onPointerMove={_}
            onPointerEnter={Y}
            onPointerLeave={Z}
          >
            <div className="course-ink-flow-layer" aria-hidden="true">
              <Ot
                regionSelector=".templates-library-pricing-hero"
                baseColor={null}
              />
            </div>
            <Fs />
            <div
              ref={P}
              className="pricing-bg-word"
              aria-hidden="true"
              style={{
                "--flashlight-x": "50%",
                "--flashlight-y": "50%",
              }}
            >
              {"superpowers"}
            </div>
            <div
              className="pricing-intro section-title centered animate-on-scroll word-stagger-container"
              style={{
                animationDelay: "0.1s",
              }}
            >
              <h1>
                <span className="word-stagger">
                  {$e(
                    "Templates, skills, and prompts",
                    "templates-heading-title-1",
                  )}
                </span>
                <span className="pricing-headline-break word-stagger">
                  {$e("ready to ship.", "templates-heading-title-2")}
                </span>
              </h1>
              <p className="pricing-intro-note" data-reveal={!0}>
                {
                  "Production-ready landing pages, skills, shaders, and Three.js scenes you can copy, adapt, and ship."
                }
              </p>
            </div>
          </section>
          <div className="templates-library-content-surface">
            <section
              id="gallery"
              className="templates-library-section templates-library-section-last"
            >
              {p.status === Q.ready &&
                y.length > 0 &&
                jsxRuntime.jsx(yt, {
                  searchTerm: c,
                  selectedFilter: h,
                  totalCount: y.length,
                  filterOptions: k,
                  onSearchChange: ee,
                  onFilterSelect: U,
                })}
              <div
                className="templates-library-gallery"
                aria-busy={x}
                data-catalog-source={p.source || ""}
                data-catalog-refreshing={p.refreshing ? "true" : "false"}
              >
                {x && (
                  <p className="sr-only" role="status">
                    {"Loading templates"}
                  </p>
                )}
                {x &&
                  Array.from({
                    length: 8,
                  }).map((M, A) =>
                    jsxRuntime.jsx(
                      ze,
                      {
                        index: A,
                      },
                      `template-gallery-placeholder-${A}`,
                    ),
                  )}
                {p.status === Q.ready &&
                  $.map((M, A) => (
                    <He
                      key={M.slug || `${M.title}-${A}`}
                      template={M}
                      index={A}
                      hasMemberAccess={r}
                      onRequestMemberAccess={a}
                    />
                  ))}
              </div>
              {p.status === Q.ready && y.length > 0 && v.length === 0 && (
                <article className="spotlight-card curriculum-empty-state templates-library-empty-state">
                  <p className="pricing-pill">{"No results"}</p>
                  <h3>{"No templates matched."}</h3>
                  <p>
                    {V
                      ? "Try another keyword or template type."
                      : "The template library is ready."}
                  </p>
                </article>
              )}
              {p.status === Q.ready &&
                v.length > 0 &&
                jsxRuntime.jsx(xt, {
                  currentPage: j,
                  totalCount: v.length,
                  onPageChange: i,
                })}
            </section>
          </div>
          {jsxRuntime.jsx(ue, {})}
        </main>
      </div>
    </div>
  );
}
const ta = ({
  isLoggedIn: t = !1,
  authReady: s = !0,
  subscriptionReady: r = !0,
  hasMemberAccess: a = !1,
  userEmail: n = "",
  children: l,
  title: o = "Members-only content",
  subtitle: p = "Log in to unlock files and implementation details.",
  loginHref: d = "/login",
  pricingHref: c = "/pricing",
}) => {
  const g = !!(t && a),
    m = !s || (t && !r) ? "Checking access" : t ? "Plan required" : "Locked",
    f = as(d),
    i = t
      ? "Choose Pro or Lifetime to unlock source files, prompts, and implementation details."
      : p;
  return (
    <article
      className={`spotlight-card templates-locked-shell ${g ? "is-unlocked" : "is-locked"}`}
    >
      <div className="templates-locked-content">{l}</div>
      {!g && (
        <div className="templates-locked-overlay">
          <p className="templates-lock-kicker">{m}</p>
          <h3>{o}</h3>
          <p>{i}</p>
          <div className="templates-lock-actions">
            {t ? (
              <a href={c} className="btn-primary">
                {"View plans"}
              </a>
            ) : (
              <button
                type="button"
                className="btn-primary"
                onClick={() => Oe(f)}
              >
                {"Log in to unlock"}
              </button>
            )}
            {!t && (
              <a href={c} className="btn-secondary">
                {"View plans"}
              </a>
            )}
          </div>
        </div>
      )}
      {g && n && (
        <span className="templates-locked-status">
          {"Unlocked for "}
          {n}
        </span>
      )}
    </article>
  );
};
function Ma({
  pathname: t = "/templates/collection",
  collectionKey: s = "",
  isLoggedIn: r = !1,
  authReady: a = !0,
  subscriptionReady: n = !0,
  hasMemberAccess: l = !1,
  onRequestMemberAccess: o,
  userEmail: p = "",
  contentCacheScope: d = "",
}) {
  const c = React.useRef(null),
    g = Yt(s, d),
    h = De(d),
    m = g.collection,
    [f, i] = React.useState(""),
    [x, y] = React.useState(() => ws(s)),
    [k, v] = React.useState(1),
    S = h.status === Q.loading,
    j = Jt(h.error),
    $ = React.useMemo(
      () => (m ? h.templates.filter((C) => Kt(C, m)) : []),
      [m, h.templates],
    ),
    V = React.useMemo(() => (s === "agent-skills" ? $ : Hs($)), [s, $]),
    R = React.useMemo(() => bt(V), [V]),
    P = React.useMemo(() => jt(V, f, x), [V, x, f]),
    _ = ht(P.length),
    Y = wt(k, _),
    Z = React.useMemo(() => ut(P, Y), [P, Y]),
    ee = !!(f.trim() || x !== "all"),
    U = React.useMemo(
      () => h.collections.filter((C) => C.key !== m?.key),
      [m?.key, h.collections],
    ),
    A = `${Zt(m)} for designers and developers`;
  gt(c, ".spotlight-card", ft);
  const O = (C) => {
      (i(C.target.value), v(1));
    },
    re = (C = "all") => {
      (y(C), v(1));
    };
  return g.status === Q.loading ? (
    <div ref={c} className="page templates-library-page">
      <div className="app-shell">
        <div className="background-grid" />
        {jsxRuntime.jsx(he, {
          pathname: t,
          isLoggedIn: r,
          userEmail: p,
          subNavKey: "templatesCollection",
        })}
        <main id="top">
          <section className="hero-section templates-library-hero">
            <div className="hero-copy">
              <div className="eyebrow">
                <span className="dot" />
                {"Loading collection"}
              </div>
              <h1 className="hero-title">{"Opening this collection."}</h1>
              <p className="hero-subtitle">
                {"Preparing the file list and member resources."}
              </p>
            </div>
          </section>
          {jsxRuntime.jsx(ue, {})}
        </main>
      </div>
    </div>
  ) : g.status === Q.error || !m ? (
    <div ref={c} className="page templates-library-page">
      <div className="app-shell">
        <div className="background-grid" />
        {jsxRuntime.jsx(he, {
          pathname: t,
          isLoggedIn: r,
          userEmail: p,
          subNavKey: "templatesCollection",
        })}
        <main id="top">
          <section className="hero-section templates-library-hero">
            <div className="hero-copy">
              <div className="eyebrow">
                <span className="dot" />
                {"Collection not found"}
              </div>
              <h1 className="hero-title">
                {"This collection is unavailable."}
              </h1>
              <p className="hero-subtitle">
                {g.error ||
                  "Go back to the Templates library and choose another collection."}
              </p>
              <div className="hero-actions">
                <a href="/templates" className="btn-primary">
                  {"Back to templates"}
                </a>
              </div>
            </div>
          </section>
          {jsxRuntime.jsx(ue, {})}
        </main>
      </div>
    </div>
  ) : (
    <div ref={c} className="page templates-library-page templates-detail-page">
      <div className="app-shell">
        <div className="background-grid" />
        <Ie />
        {jsxRuntime.jsx(he, {
          pathname: t,
          isLoggedIn: r,
          userEmail: p,
          subNavKey: "templatesCollection",
        })}
        <main id="top">
          <section className="included-pricing-section page-heading-section templates-library-pricing-hero templates-collection-hero">
            <div
              className="pricing-bg-word templates-collection-bg-word"
              aria-hidden="true"
            >
              {m.title}
            </div>
            <div
              className="pricing-intro section-title centered animate-on-scroll word-stagger-container templates-collection-hero-copy"
              style={{
                animationDelay: "0.1s",
              }}
            >
              <p className="pricing-pill">{A}</p>
              <h1>{m.title}</h1>
              <p className="pricing-intro-note" data-reveal={!0}>
                {m.description}
              </p>
            </div>
          </section>
          <div className="templates-library-content-surface templates-collection-content-surface">
            <section id="gallery" className="templates-library-section">
              {h.status === Q.ready &&
                jsxRuntime.jsx(yt, {
                  searchTerm: f,
                  selectedFilter: x,
                  totalCount: V.length,
                  filterOptions: R,
                  onSearchChange: O,
                  onFilterSelect: re,
                })}
              <div className="templates-library-gallery" aria-busy={S}>
                {S && (
                  <p className="sr-only" role="status">
                    {"Loading templates"}
                  </p>
                )}
                {S &&
                  Array.from({
                    length: 8,
                  }).map((C, F) =>
                    jsxRuntime.jsx(
                      ze,
                      {
                        index: F,
                      },
                      `template-collection-gallery-placeholder-${F}`,
                    ),
                  )}
                {h.status === Q.ready &&
                  Z.map((C, F) => (
                    <He
                      key={C.slug || `${C.title}-${F}`}
                      template={C}
                      index={F}
                      hasMemberAccess={l}
                      onRequestMemberAccess={o}
                    />
                  ))}
              </div>
              {h.status === Q.error && (
                <article className="spotlight-card curriculum-empty-state">
                  <p className="pricing-pill">{"Library"}</p>
                  {j && !r
                    ? jsxRuntime.jsxs(jsxRuntime.Fragment, {
                        children: [
                          <h3>{"Log in to browse this template type."}</h3>,
                          <p>
                            {
                              "Member templates stay locked until you sign in. Free previews and collection browsing open after login."
                            }
                          </p>,
                          <div className="hero-actions">
                            <button
                              type="button"
                              className="btn-primary"
                              onClick={() => Oe(t)}
                            >
                              {"Log In"}
                            </button>
                            <a href="/pricing" className="btn-secondary">
                              {"View Plans"}
                            </a>
                          </div>,
                        ],
                      })
                    : jsxRuntime.jsxs(jsxRuntime.Fragment, {
                        children: [
                          <h3>{"Templates could not load."}</h3>,
                          <p>{h.error}</p>,
                        ],
                      })}
                </article>
              )}
              {h.status === Q.ready && $.length > 0 && P.length === 0 && (
                <article className="spotlight-card curriculum-empty-state templates-library-empty-state">
                  <p className="pricing-pill">{"No results"}</p>
                  <h3>{"No templates matched."}</h3>
                  <p>
                    {ee
                      ? "Try another keyword or template type."
                      : "This collection is ready."}
                  </p>
                </article>
              )}
              {h.status === Q.ready && $.length === 0 && (
                <article className="spotlight-card curriculum-empty-state">
                  <p className="pricing-pill">{"No results"}</p>
                  <h3>
                    {"No "}
                    {m.title.toLowerCase()}
                    {" are published yet."}
                  </h3>
                  <p>
                    {
                      "This page is ready for any template whose type, tags, source, or collection key matches "
                    }
                    {m.title.toLowerCase()}
                    {"."}
                  </p>
                </article>
              )}
              {h.status === Q.ready &&
                P.length > 0 &&
                jsxRuntime.jsx(xt, {
                  currentPage: Y,
                  totalCount: P.length,
                  onPageChange: v,
                })}
            </section>
            <section id="collections" className="templates-library-section">
              <div
                className="section-title animate-on-scroll word-stagger-container"
                style={{
                  animationDelay: "0.1s",
                }}
              >
                <h2>
                  <span className="word-stagger">
                    {$e("More template types", `${m.key}-collections-title`)}
                  </span>
                </h2>
                <p data-reveal={!0}>
                  {
                    "Switch between dedicated filtered pages for each template format."
                  }
                </p>
              </div>
              <div className="templates-library-grid">
                {S &&
                  Array.from({
                    length: 3,
                  }).map((C, F) => (
                    <article
                      key={`template-collection-related-placeholder-${F}`}
                      className="spotlight-card templates-library-card animate-on-scroll"
                      style={{
                        animationDelay: `${0.16 + F * 0.06}s`,
                      }}
                    >
                      <Ye variant={Je[F % Je.length]} figLabel={`0.${F + 1}`} />
                      <header className="templates-library-card-head">
                        <span className="templates-library-card-icon">
                          <J
                            icon="solar:folder-open-linear"
                            width={18}
                            height={18}
                            aria-hidden="true"
                          />
                        </span>
                        <h3>{"Loading type"}</h3>
                      </header>
                      <p>{"Preparing the template library."}</p>
                    </article>
                  ))}
                {h.status === Q.ready &&
                  U.map((C, F) => (
                    <a
                      key={C.key}
                      href={pt(C)}
                      className="spotlight-card templates-library-card templates-library-card-link animate-on-scroll"
                      style={{
                        animationDelay: `${0.16 + F * 0.06}s`,
                      }}
                    >
                      <Ye
                        variant={C.illustration || "stack"}
                        figLabel={`0.${F + 1}`}
                      />
                      <header className="templates-library-card-head">
                        <span className="templates-library-card-icon">
                          <J
                            icon={C.icon}
                            width={18}
                            height={18}
                            aria-hidden="true"
                          />
                        </span>
                        <h3>{C.title}</h3>
                      </header>
                      <p>{C.description}</p>
                      <ul className="templates-library-doc-list">
                        {C.docs.map((L) => (
                          <li key={`${C.key}-${L}`}>{L}</li>
                        ))}
                      </ul>
                      <span className="templates-library-card-open">
                        {r
                          ? "Open collection"
                          : "Open collection · members content locked"}
                      </span>
                    </a>
                  ))}
              </div>
            </section>
            <section
              id="member-files"
              className="templates-library-section templates-library-section-last"
            >
              <div className="section-title">
                <h2>{"Member files"}</h2>
                <p>
                  {
                    "Full resources, examples, and implementation docs are unlocked for active members."
                  }
                </p>
              </div>
              {jsxRuntime.jsx(ta, {
                isLoggedIn: r,
                authReady: a,
                subscriptionReady: n,
                hasMemberAccess: l,
                userEmail: p,
                title: `${m.title} member vault`,
                subtitle:
                  "Log in to access full walkthroughs, examples, and download files.",
                loginHref: `/login?next=${encodeURIComponent(t)}`,
                children: (
                  <ul className="templates-members-list">
                    {m.lockedResources.map((C) => (
                      <li key={`collection-locked-${m.key}-${C}`}>{C}</li>
                    ))}
                  </ul>
                ),
              })}
            </section>
          </div>
          {jsxRuntime.jsx(ue, {})}
        </main>
      </div>
    </div>
  );
}
const Ft = [
    {
      key: "desktop",
      label: "Desktop",
      icon: "solar:window-frame-linear",
    },
    {
      key: "tablet",
      label: "Tablet",
      icon: "solar:tablet-linear",
    },
    {
      key: "mobile",
      label: "Mobile",
      icon: "solar:smartphone-2-linear",
    },
  ],
  sa = [
    {
      key: "preview",
      label: "Preview",
      icon: "solar:eye-linear",
    },
    {
      key: "code",
      label: "Code",
      icon: "solar:code-square-linear",
    },
  ],
  rt = {
    video: {
      label: "Video preview",
      description:
        "Recorded preview available before unlocking the template source.",
    },
    html: {
      label: "HTML preview",
      description: "Live HTML preview rendered from the template source.",
    },
    react: {
      label: "React preview",
      description: "Live React preview compiled from the component source.",
    },
    markdown: {
      label: "Markdown preview",
      description:
        "Rendered Markdown with tables, dividers, lists, and highlighted code.",
    },
    pdf: {
      label: "PDF preview",
      description: "Embedded PDF document preview from the template file.",
    },
    image: {
      label: "Image reference",
      description: "Visual reference from the template gallery.",
    },
  },
  lt = (t = "image") => rt[t] || rt.image,
  aa = (t = "image") => t === "html" || t === "react",
  ra = (t = {}, s = "image") => {
    const r = rs(t);
    return s === "react"
      ? r === "tsx" || r === "typescript"
        ? "tsx"
        : "jsx"
      : s === "markdown"
        ? "markdown"
        : "html";
  },
  it = (t = "", s = "text") => {
    const r =
      String(t || "")
        .split("?")[0]
        .split("#")[0]
        .split(".")
        .pop()
        ?.toLowerCase() || "";
    return (
      {
        cjs: "javascript",
        css: "css",
        html: "html",
        htm: "html",
        js: "javascript",
        json: "json",
        jsx: "jsx",
        less: "css",
        md: "markdown",
        mjs: "javascript",
        sass: "css",
        scss: "css",
        ts: "typescript",
        tsx: "tsx",
        yml: "yaml",
        yaml: "yaml",
      }[r] || s
    );
  },
  la = (t = []) => {
    const s = new Set(t.map((a) => a.path));
    return (
      [
        "src/App.jsx",
        "src/App.tsx",
        "src/App.js",
        "src/App.ts",
        "src/main.jsx",
        "src/main.tsx",
        "src/main.js",
        "src/main.ts",
        "App.jsx",
        "App.tsx",
      ].find((a) => s.has(a)) ||
      t.find((a) => /\.(jsx?|tsx?)$/i.test(a.path))?.path ||
      t[0]?.path ||
      ""
    );
  },
  ia = (t = {}) => {
    const s = Me(t.title || "PDF template"),
      r = Me(t.pdfUrl || "");
    return r
      ? `<iframe
  src="${r}"
  title="PDF preview of ${s}"
  loading="lazy"
></iframe>
<a href="${r}" target="_blank" rel="noreferrer">
  Open PDF
</a>`
      : "";
  },
  na = (t = {}) => {
    const s = Me(t.img || ""),
      r = Me(t.title || "Template preview");
    return s
      ? `<img
  src="${s}"
  alt="${r}"
  loading="lazy"
/>`
      : "";
  },
  oa = (t = {}, s = "image") =>
    s === "html"
      ? t.htmlSource || ""
      : s === "react"
        ? Ss(t)
        : s === "markdown"
          ? t.markdownSource || ""
          : s === "pdf"
            ? ia(t)
            : na(t),
  nt = (t = {}) =>
    ye([
      t?.sourceUrl,
      t?.source_url,
      t?.metadata?.sourceUrl,
      t?.source?.sourceUrl,
    ]),
  Dt = (t = {}) => {
    const s = ye([
      t?.markdownSource,
      t?.markdown_source,
      t?.markdownExcerpt,
      t?.markdown_excerpt,
      t?.markdown,
      t?.code,
    ]);
    if (!s) {
      const n = String(t?.title || t?.headline || "Agent skill").trim(),
        l = String(
          t?.summary ||
            t?.description ||
            "Skill instructions are not available yet.",
        ).trim();
      return `# ${n}

${l}`;
    }
    const r = s.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
    if (!r) return s;
    const a = r[1]
      .split(/\r?\n/)
      .map((n) => {
        const l = n.indexOf(":");
        if (l <= 0) return null;
        const o = n.slice(0, l).trim(),
          p = n
            .slice(l + 1)
            .trim()
            .replace(/^\[|\]$/g, "")
            .replace(/\|/g, "\\|");
        return !o || !p ? null : `| **${o}** | ${p} |`;
      })
      .filter(Boolean);
    return a.length
      ? [
          "| Property | Value |",
          "| --- | --- |",
          ...a,
          "",
          s.slice(r[0].length),
        ].join(`
`)
      : s.slice(r[0].length);
  },
  Me = (t = "") =>
    String(t || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
function ca({ option: t, active: s = !1, onClick: r }) {
  return (
    <button
      type="button"
      className={`templates-detail-device-button${s ? " is-active" : ""}`}
      onClick={r}
      title={t.label}
      aria-label={`${t.label} preview`}
      aria-pressed={s}
    >
      <J icon={t.icon} width={15} height={15} aria-hidden="true" />
    </button>
  );
}
function da({ option: t, active: s = !1, onClick: r }) {
  return (
    <button
      type="button"
      className={`templates-detail-mode-button${s ? " is-active" : ""}`}
      onClick={r}
      aria-label={`${t.label} mode`}
      aria-pressed={s}
    >
      <J icon={t.icon} width={14} height={14} aria-hidden="true" />
      <span>{t.label}</span>
    </button>
  );
}
function pa({
  deviceMode: t = "desktop",
  mode: s = "preview",
  onModeChange: r,
  onDeviceModeChange: a,
  onCopy: n,
  copyState: l = "idle",
  previewLabel: o = "Image reference",
  supportsDeviceFrame: p = !1,
  hasSourceAccess: d = !0,
}) {
  const c = s === "preview";
  return (
    <div className="templates-detail-preview-toolbar">
      <div className="templates-detail-preview-status">
        <span className="templates-detail-preview-dot" aria-hidden="true" />
        <span title={o}>{o}</span>
      </div>
      {d ? (
        <div
          className="templates-detail-preview-controls"
          aria-label="Preview controls"
        >
          <button
            type="button"
            className={`templates-detail-copy-button${l === "copied" ? " is-copied" : ""}${l === "error" ? " is-error" : ""}`}
            onClick={n}
            aria-label="Copy template prompt and source link"
            aria-live="polite"
            title="Copy prompt and source link"
          >
            <J
              icon={
                l === "copied"
                  ? "solar:check-circle-linear"
                  : "solar:copy-linear"
              }
              width={14}
              height={14}
              aria-hidden="true"
            />
            <span>
              {l === "copied" ? "Copied" : l === "error" ? "Retry" : "Copy"}
            </span>
          </button>
          <span
            className="templates-detail-preview-divider is-primary"
            aria-hidden="true"
          />
          <div
            className="templates-detail-mode-switcher"
            role="group"
            aria-label="Preview mode"
          >
            {sa.map((g) =>
              jsxRuntime.jsx(
                da,
                {
                  option: g,
                  active: s === g.key,
                  onClick: () => r(g.key),
                },
                g.key,
              ),
            )}
          </div>
          {p &&
            c &&
            jsxRuntime.jsxs(jsxRuntime.Fragment, {
              children: [
                <span
                  className="templates-detail-preview-divider is-secondary"
                  aria-hidden="true"
                />,
                <div
                  className="templates-detail-device-switcher"
                  role="group"
                  aria-label="Preview device"
                >
                  {Ft.map((g) =>
                    jsxRuntime.jsx(
                      ca,
                      {
                        option: g,
                        active: t === g.key,
                        onClick: () => a(g.key),
                      },
                      g.key,
                    ),
                  )}
                </div>,
              ],
            })}
        </div>
      ) : (
        <div
          className="templates-detail-preview-access"
          aria-label="Pro source access required"
        >
          <span className="templates-detail-preview-access-label">
            <J
              icon="solar:lock-keyhole-linear"
              width={14}
              height={14}
              aria-hidden="true"
            />
            <span>{"Video preview · Pro source"}</span>
          </span>
          <button
            type="button"
            className="templates-detail-copy-button"
            onClick={n}
            aria-label="Copy template prompt and source link"
            title="Copy prompt and source link"
          >
            <J
              icon="solar:copy-linear"
              width={14}
              height={14}
              aria-hidden="true"
            />
            <span>{"Copy"}</span>
          </button>
        </div>
      )}
    </div>
  );
}
function ma({ template: t = {}, previewKind: s = "image" }) {
  const r = oa(t, s),
    a = ra(t, s),
    n = Pe(`language-${a}`),
    l = React.useMemo(() => (s === "react" ? Ts(t) : []), [s, t]),
    o = React.useMemo(() => la(l), [l]),
    [p, d] = React.useState(o);
  if (
    (React.useEffect(() => {
      d(o);
    }, [o]),
    s === "react" && l.length > 1)
  ) {
    const c =
        l.find((m) => m.path === p) || l.find((m) => m.path === o) || l[0],
      g = it(c?.path, a),
      h = Pe(`language-${g}`);
    return (
      <div
        className={`templates-detail-preview-stage templates-detail-source-stage is-source is-${s}`}
      >
        <div className="templates-detail-source-browser">
          <aside
            className="templates-detail-source-nav"
            aria-label="React project files"
          >
            <div className="templates-detail-source-nav-head">
              <span>{"Files"}</span>
              <small>{l.length}</small>
            </div>
            <div className="templates-detail-source-file-list">
              {l.map((m) => {
                const f = it(m.path, a),
                  i = m.path === c?.path;
                return (
                  <button
                    key={m.path}
                    type="button"
                    className={`templates-detail-source-file${i ? " is-active" : ""}`}
                    onClick={() => d(m.path)}
                    aria-current={i ? "true" : void 0}
                    title={m.path}
                  >
                    <J
                      icon="solar:file-text-linear"
                      width={14}
                      height={14}
                      aria-hidden="true"
                    />
                    <span>{m.path}</span>
                    <small>{Pe(`language-${f}`)}</small>
                  </button>
                );
              })}
            </div>
          </aside>
          <div className="templates-detail-source-editor">
            <div className="templates-detail-source-editor-head">
              <span>{c?.path}</span>
              <small>{h}</small>
            </div>
            <Ke>
              <code className={`language-${g}`}>{c?.content || ""}</code>
            </Ke>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div
      className={`templates-detail-preview-stage templates-detail-source-stage is-source is-${s}`}
    >
      {r ? (
        <Ke>
          <code className={`language-${a}`}>{r}</code>
        </Ke>
      ) : (
        <article className="templates-detail-source-empty">
          <J
            icon="solar:code-square-linear"
            width={18}
            height={18}
            aria-hidden="true"
          />
          <p>
            {"No "}
            {n.toLowerCase()}
            {" source is attached to this template yet."}
          </p>
        </article>
      )}
    </div>
  );
}
function ot({
  template: t = {},
  previewKind: s = "image",
  deviceMode: r = "desktop",
  previewMode: a = "preview",
  previewRefreshKey: n = 0,
}) {
  const l = Ft.find((o) => o.key === r)?.label || "Desktop";
  if (a === "code")
    return jsxRuntime.jsx(ma, {
      template: t,
      previewKind: s,
    });
  if (s === "video") {
    const o = ye([t.detailPreviewVideoUrl, We(t)]);
    return (
      <div className="templates-detail-preview-stage is-video">
        {o ? (
          <video
            src={o}
            poster={t.img || void 0}
            autoPlay={!0}
            controls={!0}
            loop={!0}
            muted={!0}
            playsInline={!0}
            preload="metadata"
            aria-label={`Video preview of ${t.title}`}
          />
        ) : (
          jsxRuntime.jsx(fe, {
            src: t.img,
            preferredWidth: 1600,
            sizes: "(max-width: 900px) 92vw, 1040px",
            alt: t.title,
            loading: "lazy",
            decoding: "async",
          })
        )}
      </div>
    );
  }
  if (s === "react") {
    const o = lt(s).label;
    return (
      <div className={`templates-detail-preview-stage is-${s} is-${r}`}>
        <Cs
          key={`${t.slug}-${s}-${r}-${n}`}
          template={t}
          refreshKey={n}
          title={`${l} ${o.toLowerCase()} of ${t.title}`}
        />
      </div>
    );
  }
  if (s === "html") {
    const o = t.htmlSource,
      p = lt(s).label;
    return (
      <div className={`templates-detail-preview-stage is-${s} is-${r}`}>
        <iframe
          key={`${t.slug}-${s}-${r}-${n}`}
          title={`${l} ${p.toLowerCase()} of ${t.title}`}
          srcDoc={o}
          sandbox="allow-scripts allow-forms allow-popups allow-modals"
          loading="lazy"
        />
      </div>
    );
  }
  return s === "markdown" ? (
    <div className="templates-detail-preview-stage is-markdown">
      <article className="templates-detail-markdown-preview curriculum-book-content">
        {jsxRuntime.jsx(_e, {
          children: me(t) ? Dt(t) : t.markdownSource,
        })}
      </article>
    </div>
  ) : s === "pdf" ? (
    <div className="templates-detail-preview-stage is-pdf">
      <iframe
        className="templates-detail-pdf-frame"
        src={t.pdfUrl}
        title={`PDF preview of ${t.title}`}
        loading="lazy"
      />
      <a
        className="templates-detail-pdf-link"
        href={t.pdfUrl}
        target="_blank"
        rel="noreferrer"
      >
        <J
          icon="solar:file-download-linear"
          width={14}
          height={14}
          aria-hidden="true"
        />
        <span>{"Open PDF"}</span>
      </a>
    </div>
  ) : (
    <div className="templates-detail-preview-stage is-image">
      {jsxRuntime.jsx(fe, {
        src: t.img,
        preferredWidth: 1600,
        sizes: "(max-width: 900px) 92vw, 1040px",
        alt: t.title,
        loading: "lazy",
        decoding: "async",
      })}
    </div>
  );
}
function ha({ template: t = {}, href: s = "" }) {
  const r = t.authorName || "DesignCode",
    a = t.authorAvatarUrl || "",
    n = mt(r),
    l = (
      <span className="templates-detail-author-identity">
        <span className="templates-detail-author-avatar" aria-hidden="true">
          {a
            ? jsxRuntime.jsx(fe, {
                src: a,
                preferredWidth: 160,
                sizes: "44px",
                alt: "",
                loading: "lazy",
                decoding: "async",
              })
            : n}
        </span>
        <span>
          <strong>{r}</strong>
          <small>{t.username ? `@${t.username}` : "Template author"}</small>
        </span>
      </span>
    );
  return (
    <aside className="spotlight-card templates-detail-author-card">
      <p className="templates-detail-card-kicker">{"Author"}</p>
      {s ? (
        <a
          href={s}
          className="templates-detail-author-link"
          aria-label={`View templates by ${r}`}
        >
          {l}
          <J
            icon="solar:arrow-right-up-linear"
            width={14}
            height={14}
            aria-hidden="true"
          />
        </a>
      ) : (
        l
      )}
      <p>
        {"Browse templates, source packs, and implementation notes from "}
        {r}
        {"."}
      </p>
    </aside>
  );
}
function ua({ template: t = {} }) {
  const s = At(t),
    r = String(t?.title || t?.headline || t?.name || "Agent skill").trim();
  return (
    <section
      className="templates-library-section agent-skill-document-section"
      aria-label="Skill instructions"
    >
      {s &&
        jsxRuntime.jsx(zs, {
          coverUrl: s,
          title: r,
        })}
      <article className="spotlight-card agent-skill-document templates-detail-markdown-preview curriculum-book-content">
        {jsxRuntime.jsx(_e, {
          children: Dt(t),
        })}
      </article>
    </section>
  );
}
function ga({ template: t = {}, index: s = 0 }) {
  return (
    <a href={Se(t)} className="spotlight-card templates-detail-relation-card">
      <div className="templates-detail-relation-media">
        {jsxRuntime.jsx(vt, {
          template: t,
          preferredWidth: 720,
          sizes: "(max-width: 720px) 88vw, 220px",
          loading: "lazy",
        })}
        <span>{t.templateId || String(s + 1).padStart(2, "0")}</span>
      </div>
      <div className="templates-detail-relation-body">
        <p>{t.tag}</p>
        <h3>{t.title}</h3>
        <small>{t.authorName}</small>
      </div>
    </a>
  );
}
function ct({
  title: t = "",
  description: s = "",
  templates: r = [],
  isLoading: a = !1,
  emptyMessage: n = "",
  ctaHref: l = "",
  ctaLabel: o = "",
  useGalleryCards: p = !1,
  hasMemberAccess: d = !1,
  onRequestMemberAccess: c,
}) {
  const g = `templates-detail-relation-grid${p ? " is-gallery-layout" : ""}`;
  return (
    <section className="templates-library-section templates-detail-relation-section">
      <div className="templates-detail-section-head">
        <div className="section-title">
          <h2>{t}</h2>
          {s && <p>{s}</p>}
        </div>
        {l && o && r.length > 0 && (
          <a href={l} className="templates-detail-section-link">
            <span>{o}</span>
            <J
              icon="solar:arrow-right-linear"
              width={14}
              height={14}
              aria-hidden="true"
            />
          </a>
        )}
      </div>
      {a ? (
        <div className={g} aria-hidden="true">
          {Array.from({
            length: p ? 6 : 5,
          }).map((h, m) =>
            p ? (
              jsxRuntime.jsx(
                ze,
                {
                  index: m,
                },
                `template-relation-gallery-placeholder-${m}`,
              )
            ) : (
              <article
                key={`template-relation-placeholder-${m}`}
                className="spotlight-card templates-detail-relation-card is-placeholder"
              >
                <span className="templates-detail-relation-media" />
                <span className="templates-detail-relation-placeholder-line is-short" />
                <span className="templates-detail-relation-placeholder-line" />
              </article>
            ),
          )}
        </div>
      ) : r.length > 0 ? (
        <div className={g}>
          {r.map((h, m) =>
            p ? (
              <He
                key={h.slug || `${t}-${h.title}-${m}`}
                template={h}
                index={m}
                hasMemberAccess={d}
                onRequestMemberAccess={c}
              />
            ) : (
              jsxRuntime.jsx(
                ga,
                {
                  template: h,
                  index: m,
                },
                h.slug || `${t}-${h.title}-${m}`,
              )
            ),
          )}
        </div>
      ) : (
        <article className="spotlight-card templates-detail-empty-card">
          <p>{n}</p>
        </article>
      )}
    </section>
  );
}
function fa({ items: t = [] }) {
  return t.length ? (
    <section className="templates-library-section templates-detail-faq-section templates-library-section-last">
      <div className="templates-detail-section-head">
        <div className="section-title">
          <h2>{"Template FAQ"}</h2>
          <p>
            {
              "Fast answers about previewing, downloading, and finding related templates."
            }
          </p>
        </div>
      </div>
      <div className="templates-detail-faq-grid">
        {t.map((s) => (
          <article
            key={s.question}
            className="spotlight-card templates-detail-faq-card"
          >
            <h3>{s.question}</h3>
            <p>{s.answer}</p>
          </article>
        ))}
      </div>
    </section>
  ) : null;
}
function ya({
  template: t = {},
  hasMemberAccess: s = !1,
  onLockedDownload: r = null,
}) {
  const a = React.useMemo(() => es(t), [t]);
  return a.length
    ? jsxRuntime.jsx(ts, {
        course: t,
        resources: a,
        id: "member-files",
        titleId: "template-member-files-title",
        eyebrow: "Member files",
        heading: "Template files",
        description:
          "Browse the template packages by format, then open the exact source, Xcode, Markdown, or asset file you need.",
        resourceAriaLabel: `${t.title || "Template"} member files`,
        canDownloadFiles: s,
        onLockedDownload: r,
        allLabel: "All files",
        sidebarTitle: "Template types",
        pathRootLabel: t.title || t.headline || "Template",
        className: "template-member-files-section",
        animateFinder: !1,
      })
    : null;
}
function xa() {
  return jsxRuntime.jsxs(jsxRuntime.Fragment, {
    children: [
      <section
        className="hero-section templates-library-hero templates-detail-hero templates-detail-placeholder-hero"
        aria-busy="true"
        aria-label="Loading template"
      >
        <p className="sr-only" role="status">
          {"Loading template"}
        </p>
        <div className="templates-detail-hero-layout" aria-hidden="true">
          <div className="hero-copy templates-detail-hero-copy templates-detail-placeholder-copy">
            <H
              cells={15}
              className="contentful-course-placeholder-pill templates-detail-placeholder-breadcrumb"
              phase={0}
            />
            <H
              cells={28}
              rows={2}
              className="contentful-course-placeholder-title templates-detail-placeholder-title"
              phase={1}
            />
            <H
              cells={18}
              className="contentful-course-placeholder-title contentful-course-placeholder-title-short templates-detail-placeholder-title-short"
              phase={2}
            />
            <span className="templates-detail-placeholder-meta">
              <span className="templates-detail-placeholder-avatar" />
              <H cells={8} phase={3} />
              <H cells={4} phase={4} />
              <H cells={7} phase={5} />
              <H cells={6} phase={6} />
            </span>
          </div>
        </div>
      </section>,
      <section
        className="templates-library-section templates-detail-preview-section templates-detail-placeholder-preview-section"
        aria-hidden="true"
      >
        <article className="spotlight-card templates-detail-preview-card templates-detail-placeholder-preview-card">
          <div className="templates-detail-preview-toolbar">
            <H
              cells={12}
              className="templates-detail-placeholder-toolbar-status"
              phase={9}
            />
            <span className="templates-detail-placeholder-toolbar-controls">
              <H cells={8} phase={10} />
              <H cells={6} phase={11} />
              <H cells={5} phase={12} />
            </span>
          </div>
          <div className="templates-detail-placeholder-stage">
            <div className="templates-detail-placeholder-browser">
              <span className="templates-detail-placeholder-browser-bar">
                <span className="templates-detail-placeholder-traffic-lights">
                  <i />
                  <i />
                  <i />
                </span>
                <H cells={16} phase={13} />
              </span>
              <span className="templates-detail-placeholder-browser-canvas">
                <H
                  cells={30}
                  rows={2}
                  className="templates-detail-placeholder-preview-glyphs"
                  phase={14}
                />
                <span className="templates-detail-placeholder-preview-panels">
                  <i />
                  <i />
                  <i />
                </span>
              </span>
            </div>
          </div>
        </article>
      </section>,
      <section
        className="templates-library-section templates-detail-info-section templates-detail-placeholder-info-section"
        aria-hidden="true"
      >
        <div className="section-title templates-detail-placeholder-section-title">
          <H
            cells={18}
            rows={2}
            className="contentful-course-placeholder-title contentful-course-placeholder-heading"
            phase={15}
          />
          <H
            cells={26}
            className="contentful-course-placeholder-line contentful-course-placeholder-line-mid"
            phase={16}
          />
        </div>
        <div className="templates-detail-info-layout">
          <article className="spotlight-card templates-detail-about-card templates-detail-placeholder-copy-card">
            <H
              cells={34}
              className="contentful-course-placeholder-line"
              phase={17}
            />
            <H
              cells={30}
              className="contentful-course-placeholder-line"
              phase={18}
            />
            <H
              cells={26}
              className="contentful-course-placeholder-line"
              phase={19}
            />
            <H
              cells={18}
              className="contentful-course-placeholder-line contentful-course-placeholder-line-short"
              phase={20}
            />
          </article>
          <aside className="templates-detail-side-stack">
            <article className="spotlight-card templates-detail-author-card templates-detail-placeholder-side-card">
              <span className="templates-detail-placeholder-avatar is-large" />
              <span>
                <H cells={10} phase={21} />
                <H cells={7} phase={22} />
              </span>
            </article>
            <article className="spotlight-card templates-detail-spec-card templates-detail-placeholder-side-card is-spec">
              {Array.from(
                {
                  length: 4,
                },
                (t, s) => (
                  <H
                    key={`template-detail-spec-placeholder-${s}`}
                    cells={9}
                    phase={23 + s}
                  />
                ),
              )}
            </article>
          </aside>
        </div>
      </section>,
    ],
  });
}
function Pa({
  pathname: t = "/templates/template",
  templateSlug: s = "",
  discussionSubjectKind: r = "",
  isLoggedIn: a = !1,
  authReady: n = !0,
  subscriptionReady: l = !0,
  hasMemberAccess: o = !1,
  currentUser: p = null,
  userEmail: d = "",
  contentCacheScope: c = "",
  onRequestDownloadAccess: g,
}) {
  const h = !!(n && l && o),
    m = Bt(s, c, h),
    f = De(c),
    i = m.template,
    x =
      typeof window < "u" &&
      new URLSearchParams(window.location.search).get("capture") === "preview",
    y = me(i || {}),
    k = h,
    v = !n || (a && !l) ? "Checking" : o ? "Unlocked" : "Locked",
    S = f.status === Q.loading,
    j = i?.slug || s || "",
    [$, V] = React.useState(() => ({
      identity: "",
      mode: "preview",
      device: "desktop",
    })),
    [R, P] = React.useState("idle"),
    _ = React.useRef(null),
    [Y, Z] = React.useState({
      key: "",
      count: null,
    }),
    ee =
      k &&
      typeof window < "u" &&
      new URLSearchParams(window.location.search).get("view") === "code"
        ? "code"
        : "preview",
    U = k ? ($.identity === j ? $.mode : ee) : "preview",
    M = $.identity === j ? $.device : "desktop",
    A = React.useMemo(() => {
      const w = new Map();
      return (
        [...f.templates, i].filter(Boolean).forEach((T) => {
          const te = ke(T)[0] || `${T.title}-${T.authorName}`;
          !te || w.has(te) || w.set(te, T);
        }),
        [...w.values()]
      );
    }, [i, f.templates]),
    O = React.useMemo(
      () =>
        i
          ? A.filter((w) => !Ge(w, i) && Xe(w, i) && (!y || me(w)))
              .sort((w, T) => (T.views || 0) - (w.views || 0))
              .slice(0, 5)
          : [],
      [y, A, i],
    ),
    re = React.useMemo(() => new Set(O.flatMap(ke)), [O]),
    C = React.useMemo(
      () =>
        i
          ? A.map((w) => ({
              item: w,
              score: Ut(w, i),
            }))
              .filter(
                ({ item: w, score: T }) =>
                  T > 0 &&
                  !Ge(w, i) &&
                  !Xe(w, i) &&
                  (!y || me(w)) &&
                  !re.has(ke(w)[0]),
              )
              .sort(
                (w, T) =>
                  T.score - w.score ||
                  (T.item.views || 0) - (w.item.views || 0),
              )
              .slice(0, 5)
              .map(({ item: w }) => w)
          : [],
      [y, A, re, i],
    ),
    F = i?.authorSlug ? `/u/${Vt(i.authorSlug)}` : "",
    L = i?.collectionKey
      ? pt({
          key: i.collectionKey,
        })
      : "/templates",
    B = i?.previewKind || "image",
    I = k ? B : "video",
    D = k && aa(B),
    N = "PRO",
    q = i?.authorName || "DesignCode",
    z = mt(q),
    W = React.useMemo(() => zt(i || {}, r), [r, i]),
    K = Number(i?.views || 0),
    G = i?.slug ? `${i.slug}:${K}` : "",
    ne = Y.key === G && Number.isFinite(Y.count) ? Y.count : K,
    oe = React.useCallback(
      (w) => {
        V((T) => ({
          identity: j,
          mode: w,
          device: T.identity === j ? T.device : "desktop",
        }));
      },
      [j],
    ),
    de = React.useCallback(
      (w) => {
        V((T) => ({
          identity: j,
          mode: T.identity === j ? T.mode : "preview",
          device: w,
        }));
      },
      [j],
    ),
    se = React.useCallback(async () => {
      if (!k) {
        g?.(t);
        return;
      }
      let w = "";
      try {
        w = $t(i, await dt(i.slug));
      } catch {
        (P("error"),
          _.current && window.clearTimeout(_.current),
          (_.current = window.setTimeout(() => P("idle"), 1800)));
        return;
      }
      const T = await Et(w);
      (P(T ? "copied" : "error"),
        _.current && window.clearTimeout(_.current),
        (_.current = window.setTimeout(() => P("idle"), 1800)));
    }, [k, g, t, i]),
    b = React.useMemo(() => (i ? Wt(i) : []), [i]),
    E = React.useCallback(() => {
      g?.(t);
    }, [g, t]);
  if (
    (React.useEffect(() => {
      if (
        !i ||
        !j ||
        typeof window > "u" ||
        new URLSearchParams(window.location.search).get("view") !== "code" ||
        !k
      )
        return;
      const T = window.setTimeout(() => {
        document.getElementById("template-preview")?.scrollIntoView({
          block: "start",
        });
      }, 80);
      return () => window.clearTimeout(T);
    }, [k, j, i]),
    React.useEffect(() => {
      if (!G) return;
      const w = setTimeout(() => {
        Z({
          key: G,
          count: K + 1,
        });
      }, 520);
      return () => clearTimeout(w);
    }, [K, G]),
    React.useEffect(
      () => () => {
        _.current && window.clearTimeout(_.current);
      },
      [],
    ),
    React.useEffect(() => {
      Ht(t, i ? qt(i, t) : {});
    }, [t, i]),
    m.status === Q.loading)
  )
    return x ? (
      <div
        className="template-preview-capture-page is-loading"
        data-preview-capture-status="loading"
      />
    ) : (
      <div className="page templates-library-page templates-detail-page">
        <div className="app-shell">
          <div className="background-grid" />
          {jsxRuntime.jsx(he, {
            pathname: t,
            isLoggedIn: a,
            userEmail: d,
            subNavKey: "templatesDetail",
          })}
          <main id="top">
            {jsxRuntime.jsx(xa, {})}
            {jsxRuntime.jsx(ue, {})}
          </main>
        </div>
      </div>
    );
  if (m.status === Q.error || !i)
    return x ? (
      <div
        className="template-preview-capture-page is-error"
        data-preview-capture-status="error"
      >
        <p>{m.error || "Template preview unavailable."}</p>
      </div>
    ) : (
      <div className="page templates-library-page">
        <div className="app-shell">
          <div className="background-grid" />
          {jsxRuntime.jsx(he, {
            pathname: t,
            isLoggedIn: a,
            userEmail: d,
            subNavKey: "templatesDetail",
          })}
          <main id="top">
            <section className="hero-section templates-library-hero">
              <div className="hero-copy">
                <div className="eyebrow">
                  <span className="dot" />
                  {"Template not found"}
                </div>
                <h1 className="hero-title">
                  {"This template is unavailable."}
                </h1>
                <p className="hero-subtitle">
                  {m.error ||
                    "Return to the Templates page and open another template."}
                </p>
                <div className="hero-actions">
                  <a href="/templates" className="btn-primary">
                    {"Back to templates"}
                  </a>
                </div>
              </div>
            </section>
            {jsxRuntime.jsx(ue, {})}
          </main>
        </div>
      </div>
    );
  if (x)
    return (
      <main
        className={`template-preview-capture-page is-${I}`}
        data-preview-capture-kind={I}
        data-preview-capture-status="ready"
      >
        {jsxRuntime.jsx(ot, {
          template: i,
          previewKind: I,
          deviceMode: "desktop",
          previewMode: "preview",
        })}
      </main>
    );
  const X = (
    <div className="templates-detail-hero-layout">
      <div className="hero-copy templates-detail-hero-copy">
        <nav
          className="templates-detail-breadcrumb"
          aria-label="Template breadcrumb"
        >
          <a href="/templates">{"Templates"}</a>
          <J
            icon="solar:alt-arrow-right-linear"
            width={13}
            height={13}
            aria-hidden="true"
          />
          <a href={L}>{i.tag}</a>
        </nav>
        <h1 className="hero-title">{i.headline}</h1>
        {y && (
          <p className="hero-subtitle agent-skill-detail-description">
            {i.summary || i.description}
          </p>
        )}
        <div
          className="templates-detail-product-meta"
          aria-label="Template metadata"
        >
          {F ? (
            <a href={F} className="templates-detail-product-author">
              <span
                className="templates-detail-product-avatar"
                aria-hidden="true"
              >
                {i.authorAvatarUrl
                  ? jsxRuntime.jsx(fe, {
                      src: i.authorAvatarUrl,
                      preferredWidth: 96,
                      sizes: "32px",
                      alt: "",
                      loading: "lazy",
                      decoding: "async",
                    })
                  : z}
              </span>
              <span>{q}</span>
            </a>
          ) : (
            <span className="templates-detail-product-author">
              <span
                className="templates-detail-product-avatar"
                aria-hidden="true"
              >
                {i.authorAvatarUrl
                  ? jsxRuntime.jsx(fe, {
                      src: i.authorAvatarUrl,
                      preferredWidth: 96,
                      sizes: "32px",
                      alt: "",
                      loading: "lazy",
                      decoding: "async",
                    })
                  : z}
              </span>
              <span>{q}</span>
            </span>
          )}
          <span className="templates-detail-product-badge">{N}</span>
          <span>
            <J
              icon="solar:eye-linear"
              width={14}
              height={14}
              aria-hidden="true"
            />
            {ne.toLocaleString()}
            {" views"}
          </span>
          <span>
            <J
              icon={
                y
                  ? "solar:code-circle-linear"
                  : "solar:lock-keyhole-unlocked-linear"
              }
              width={14}
              height={14}
              aria-hidden="true"
            />
            {y ? `${Number(i.forks || 0).toLocaleString()} uses` : v}
          </span>
        </div>
      </div>
      {y && (
        <div
          className="templates-detail-hero-actions"
          aria-label="Template actions"
        >
          {k && nt(i) && (
            <Le
              as="a"
              href={nt(i)}
              className="templates-detail-hero-action is-secondary"
              target="_blank"
              rel="noreferrer"
              size="sm"
              radius={12}
              tint="#ffffff"
              tintOpacity={0.035}
              textColor="rgba(255, 255, 255, 0.82)"
              baseColor="#4a4a4a"
              lineColor="#ffffff"
              intensity={1.05}
              thickness={1}
            >
              <J
                icon="solar:link-circle-linear"
                width={16}
                height={16}
                aria-hidden="true"
              />
              <span>{"Source"}</span>
            </Le>
          )}
          <Le
            type="button"
            className={`templates-detail-hero-action is-primary${R === "copied" ? " is-copied" : ""}${R === "error" ? " is-error" : ""}`}
            onClick={se}
            size="sm"
            radius={12}
            tint="#ffffff"
            tintOpacity={0.09}
            textColor="#f7f7f7"
            baseColor="#626262"
            lineColor="#ffffff"
            intensity={1.18}
            thickness={1}
            aria-live="polite"
          >
            <J
              icon={
                R === "copied"
                  ? "solar:check-circle-linear"
                  : "solar:copy-linear"
              }
              width={16}
              height={16}
              aria-hidden="true"
            />
            <span>
              {R === "copied"
                ? "Copied"
                : R === "error"
                  ? "Retry copy"
                  : "Copy prompt"}
            </span>
          </Le>
        </div>
      )}
    </div>
  );
  return (
    <div
      className={`page templates-library-page templates-detail-page${y ? " agent-skill-detail-page" : ""}`}
    >
      <div className="app-shell">
        <div className="background-grid" />
        <Ie />
        {jsxRuntime.jsx(he, {
          pathname: t,
          isLoggedIn: a,
          userEmail: d,
          subNavKey: "templatesDetail",
          subNavEdit: {
            template: i,
          },
        })}
        <main id="top">
          {y && (
            <section className="hero-section templates-library-hero templates-detail-hero agent-skill-detail-hero">
              {X}
            </section>
          )}
          {y
            ? jsxRuntime.jsx(ua, {
                template: i,
              })
            : jsxRuntime.jsxs(jsxRuntime.Fragment, {
                children: [
                  <section
                    id="template-preview"
                    className="templates-library-section templates-detail-preview-section"
                  >
                    <article
                      className={[
                        "spotlight-card templates-detail-preview-card",
                        `is-${I}-preview`,
                        `is-${U}-mode`,
                        D ? "is-framed-preview" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      {jsxRuntime.jsx(pa, {
                        deviceMode: M,
                        mode: U,
                        onModeChange: oe,
                        onDeviceModeChange: de,
                        onCopy: se,
                        copyState: R,
                        previewLabel: i.title,
                        supportsDeviceFrame: D,
                        hasSourceAccess: k,
                      })}
                      {jsxRuntime.jsx(ot, {
                        template: i,
                        previewKind: I,
                        deviceMode: M,
                        previewMode: U,
                      })}
                    </article>
                  </section>,
                  <section className="templates-library-section templates-detail-info-section">
                    <div className="templates-detail-hero">{X}</div>
                    <div className="templates-detail-info-layout">
                      <article className="spotlight-card templates-detail-about-card">
                        <div className="templates-detail-about-copy">
                          <p>{i.summary}</p>
                          {i.shortDescription &&
                            i.shortDescription !== i.summary && (
                              <p>{i.shortDescription}</p>
                            )}
                          {i.longDescription && (
                            <div className="templates-detail-markdown">
                              {jsxRuntime.jsx(_e, {
                                children: i.longDescription,
                              })}
                            </div>
                          )}
                        </div>
                        {i.tags.length > 0 && (
                          <ul
                            className="templates-detail-tag-list"
                            aria-label="Template tags"
                          >
                            {i.tags.map((w) => (
                              <li key={`${i.slug}-tag-${w}`}>{w}</li>
                            ))}
                          </ul>
                        )}
                      </article>
                      <aside className="templates-detail-side-stack">
                        {jsxRuntime.jsx(ha, {
                          template: i,
                          href: F,
                        })}
                        <article className="spotlight-card templates-detail-spec-card">
                          <p className="templates-detail-card-kicker">
                            {"Information"}
                          </p>
                          <dl className="templates-detail-meta-grid">
                            <div>
                              <dt>{"Created"}</dt>
                              <dd>
                                {Gt(
                                  Xt,
                                  i.createdAt || i.created_at || i.publishedAt,
                                  "Published",
                                )}
                              </dd>
                            </div>
                            <div>
                              <dt>{"Category"}</dt>
                              <dd>{i.tag}</dd>
                            </div>
                            <div>
                              <dt>{"Type"}</dt>
                              <dd>{i.templateType}</dd>
                            </div>
                            <div>
                              <dt>{"Pages"}</dt>
                              <dd>{i.pageCount}</dd>
                            </div>
                            <div>
                              <dt>{"Required plan"}</dt>
                              <dd>{N}</dd>
                            </div>
                            <div>
                              <dt>{"Views"}</dt>
                              <dd>{ne.toLocaleString()}</dd>
                            </div>
                            <div>
                              <dt>{"Member files"}</dt>
                              <dd>{i.lockedFiles.length}</dd>
                            </div>
                          </dl>
                        </article>
                      </aside>
                    </div>
                  </section>,
                  jsxRuntime.jsx(ya, {
                    template: i,
                    hasMemberAccess: o,
                    onLockedDownload: E,
                  }),
                ],
              })}
          <section
            id="comments"
            className="templates-library-section templates-detail-comments-section"
          >
            {jsxRuntime.jsx(_t, {
              contentKind: W.kind,
              fallbackContentKind: W.kind === "template" ? "" : "template",
              parent: i,
              section: i,
              subjectLabel: W.label,
              subjectTitle: W.title,
              isLoggedIn: a,
              currentUser: p,
              onRequestLogin: () => Oe(t),
            })}
          </section>
          {jsxRuntime.jsx(ct, {
            title: y
              ? `More skills from ${i.authorName}`
              : `More from ${i.authorName}`,
            description: y
              ? "More reusable Markdown workflows from the same author."
              : "Templates published by the same author.",
            templates: O,
            isLoading: S,
            emptyMessage: y
              ? `No other skills by ${i.authorName} are published yet.`
              : `No other templates by ${i.authorName} are published yet.`,
            ctaHref: F,
            ctaLabel: `View ${i.authorName}`,
            useGalleryCards: y,
            hasMemberAccess: o,
            onRequestMemberAccess: g,
          })}
          {jsxRuntime.jsx(ct, {
            title: y ? "Similar skills" : "Similar templates",
            description: y
              ? "More reusable agent workflows from the library."
              : `More ${i.tag} templates from the library.`,
            templates: C,
            isLoading: S,
            emptyMessage: y
              ? "No similar skills are published yet."
              : `No similar ${i.tag} templates are published yet.`,
            ctaHref: L,
            ctaLabel: y ? "Browse Agent Skills" : `Browse ${i.tag}`,
            useGalleryCards: y,
            hasMemberAccess: o,
            onRequestMemberAccess: g,
          })}
          {!y &&
            jsxRuntime.jsx(fa, {
              items: b,
            })}
          {jsxRuntime.jsx(ue, {})}
        </main>
      </div>
    </div>
  );
}
export {
  Pa as TemplateDetailPage,
  Ma as TemplatesCollectionDetailPage,
  Sa as TemplatesLibraryPage,
};
