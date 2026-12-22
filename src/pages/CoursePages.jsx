import { appPath } from "@site/paths";
const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/CursorTrailShader-8InNSO6Y.js",
      "assets/index-CceBtZNV.js",
      "assets/index-j3WDZxJh.css",
      "assets/Shader-DTtwyYxQ.js",
      "assets/DotGrid-CRGnBc3S.js",
      "assets/App-DfMEp0NB.js",
      "assets/FooterEngravedTerrain-DzLRD0X5.js",
      "assets/FooterEngravedTerrain-Cf8F6sdm.css",
      "assets/App-7Xed-Anv.css",
      "assets/CursorRipples-30_FIA83.js",
      "assets/FilmGrain-BC4hvHUx.js",
      "assets/LinearGradient-gftdy-Dv.js",
      "assets/AffiliateLivingNetworkBackground-DHAV3Uxa.js",
      "assets/AffiliateLivingNetworkBackground-B3tnveyM.css",
      "assets/NoemaBloomBackground-DZoEbMvD.js",
      "assets/TidecrestHero-B1i6FtJy.js",
      "assets/tidecrestVariants-L4VwfaIA.js",
      "assets/TidecrestHero-CNQcgSby.css",
      "assets/jspdf.es.min-Cr47Ks23.js",
    ]),
) => i.map((i) => d[i]);
import {
  r as React,
  j as jsxRuntime,
  l as ye,
  _ as oe,
} from "../recovered/runtime.js";
import {
  I as y,
  ad as Qe,
} from "../recovered/FooterEngravedTerrain-DzLRD0X5.js";
import {
  d as Xe,
  N as g,
  aI as ws,
  c as ae,
  aJ as Ze,
  aK as Ge,
  S as ie,
  aL as bs,
  g as ce,
  aM as Le,
  b as me,
  aN as vs,
  aO as ys,
  aP as Cs,
  I as ge,
  O as es,
  v as Ns,
  w as Ke,
  aQ as ks,
  U as ss,
  aR as Ss,
  x as Ps,
  aS as Rs,
  aT as Ts,
  aU as As,
  aV as Is,
  aW as Ve,
  aX as He,
  aY as Ds,
  aZ as te,
  z as ts,
  B as Es,
  a_ as rs,
  D as Ls,
  E as Ms,
  F as $s,
  u as qs,
  G as Fs,
  H as Os,
  J as _s,
  K as Bs,
  e as Qs,
  L as Gs,
  M as Ie,
  y as De,
  a$ as Ks,
  b0 as Vs,
  b1 as Hs,
  b2 as ns,
  b3 as Us,
  aB as os,
  b4 as zs,
  b5 as Ws,
  b6 as Ys,
  b7 as je,
  b8 as Js,
  b9 as Xs,
  ba as Zs,
  r as ve,
  W as Ue,
  X as ze,
  bb as We,
  bc as Re,
  bd as et,
  Y as st,
  $ as tt,
  be as rt,
  bf as nt,
  bg as ot,
  ae as at,
  ag as it,
  bh as ct,
  ah as as,
  bi as Ye,
  bj as lt,
  ai as ut,
  aj as dt,
  ak as ht,
  al as mt,
  am as gt,
  an as pt,
  ao as ft,
  ap as xt,
  aq as jt,
  ar as wt,
  as as bt,
  l as Te,
  bk as vt,
  bl as we,
  bm as yt,
  bn as Ct,
  au as Nt,
  aw as kt,
  ax as St,
  ay as Pt,
  az as Rt,
  bo as Tt,
  aA as At,
  aC as It,
  af as Ae,
  aD as Dt,
  aE as Et,
  aF as Lt,
  aG as Mt,
} from "../recovered/site.jsx";
import {
  C as $t,
  L as qt,
  a as Ft,
} from "../recovered/CrtMonitorChrome-DL2YV6Da.js";
import { S as Ot } from "../recovered/SectionDiscussion-xRr6b4-w.js";
import { C as _t } from "../recovered/CourseCatalogInkFlowGate-D7OQQDQH.js";
function Bt(r, h = "800px 0px") {
  const [f, u] = React.useState(null),
    [j, o] = React.useState(null),
    m = j === r || typeof IntersectionObserver > "u",
    L = React.useCallback(() => o(r), [r]);
  return (
    React.useEffect(() => {
      if (!f || m) return;
      const S = new IntersectionObserver(
        (p) => {
          p.some((n) => n.isIntersecting) && (L(), S.disconnect());
        },
        {
          rootMargin: h,
        },
      );
      return (S.observe(f), () => S.disconnect());
    }, [L, f, m, h]),
    {
      ref: u,
      ready: m,
      activate: L,
    }
  );
}
function Me({ slow: r = !1 }) {
  return r ? (
    <p className="course-load-notice" role="status">
      {"Taking longer than expected…"}
    </p>
  ) : null;
}
function $e({ subject: r = "this course", onRetry: h }) {
  return (
    <section className="course-load-recovery" aria-label="Loading issue">
      <div role="status">
        <h2>
          {"We couldn’t load "}
          {r}
        </h2>
        <p>{"Please try again. If the problem continues, refresh the page."}</p>
      </div>
      <div className="course-load-actions">
        <button type="button" className="btn-primary" onClick={h}>
          {"Try again"}
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => window.location.reload()}
        >
          {"Refresh page"}
        </button>
      </div>
      <details>
        <summary>{"Still having trouble?"}</summary>
        <ul>
          <li>{"Check your connection or try another network."}</li>
          <li>{"Try another browser."}</li>
          <li>
            {
              "If you use a VPN, try another server. Check whether an extension is blocking the page."
            }
          </li>
          <li>
            <a href="mailto:support@designcode.io">{"Contact support"}</a>
            {" and include the page URL."}
          </li>
        </ul>
      </details>
    </section>
  );
}
const Qt = ye(() =>
  oe(
    () => import("../recovered/CursorTrailShader-8InNSO6Y.js"),
    __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
  ),
);
function Gt() {
  const r = React.useRef(null),
    [h, f] = React.useState(!1);
  return (
    React.useEffect(() => {
      const u = window.matchMedia("(prefers-reduced-motion: reduce)"),
        j = window.matchMedia("(prefers-reduced-transparency: reduce)"),
        o = window.matchMedia("(hover: hover) and (pointer: fine)"),
        m = r.current?.closest(".cursor-trail-region"),
        L = m?.getBoundingClientRect();
      let S = L ? L.bottom >= -120 && L.top <= window.innerHeight + 120 : !0;
      const p = () => {
          const l = !!navigator.gpu;
          f(
            l && o.matches && !u.matches && !j.matches && S && !document.hidden,
          );
        },
        n =
          "IntersectionObserver" in window && m
            ? new IntersectionObserver(
                ([l]) => {
                  ((S = l?.isIntersecting ?? !1), p());
                },
                {
                  rootMargin: "120px 0px",
                },
              )
            : null;
      return (
        p(),
        u.addEventListener("change", p),
        j.addEventListener("change", p),
        o.addEventListener("change", p),
        document.addEventListener("visibilitychange", p),
        m && n?.observe(m),
        () => {
          (u.removeEventListener("change", p),
            j.removeEventListener("change", p),
            o.removeEventListener("change", p),
            document.removeEventListener("visibilitychange", p),
            n?.disconnect());
        }
      );
    }, []),
    (
      <span className="cursor-trail-mount" ref={r}>
        {h
          ? jsxRuntime.jsx(React.Suspense, {
              fallback: null,
              children: <Qt />,
            })
          : null}
      </span>
    )
  );
}
const Kt = Object.freeze({
  "openai-codex-masterclass": "affiliate-living-network",
  "claude-code-for-vibe-coders": "tidecrest-dune-reach",
  "claude-design-for-creative-landing-pages": "tidecrest-river-hollow",
  "from-inspiration-to-landing-page-with-codex": "noema-bloom",
});
function qe(r = "") {
  const h = decodeURIComponent(String(r))
    .split("?")[0]
    .split("#")[0]
    .replace(/^\/+|\/+$/g, "")
    .split("/")
    .pop()
    ?.toLowerCase();
  return Kt[h] || "";
}
const Vt = ye(() =>
    oe(
      () => import("../recovered/AffiliateLivingNetworkBackground-DHAV3Uxa.js"),
      __vite__mapDeps([12, 1, 2, 13]),
    ),
  ),
  Ht = ye(
    () =>
      oe(
        () => import("../recovered/NoemaBloomBackground-DZoEbMvD.js"),
        __vite__mapDeps([14, 1, 2]),
      ),
    "NoemaBloomBackground",
  ),
  Je = ye(() =>
    oe(
      () => import("../recovered/TidecrestHero-B1i6FtJy.js"),
      __vite__mapDeps([15, 1, 2, 16, 17]),
    ),
  );
function is({
  courseSlug: r = "",
  background: h = "",
  deferUntilVisible: f = !1,
}) {
  const u = h || qe(r);
  return u === "affiliate-living-network" ? (
    jsxRuntime.jsx(React.Suspense, {
      fallback: null,
      children: <Vt deferUntilVisible={f} />,
    })
  ) : u === "tidecrest-dune-reach" ? (
    jsxRuntime.jsx(React.Suspense, {
      fallback: null,
      children: <Je variant="dune-reach" primaryColor="#ffffff" />,
    })
  ) : u === "tidecrest-river-hollow" ? (
    jsxRuntime.jsx(React.Suspense, {
      fallback: null,
      children: (
        <Je variant="river-hollow" primaryColor="#ffffff" tone="orange" />
      ),
    })
  ) : u === "noema-bloom" ? (
    jsxRuntime.jsx(React.Suspense, {
      fallback: null,
      children: (
        <Ht
          speed={1}
          density={1}
          pointSize={1}
          hue={0}
          saturation={1}
          glow={1}
          shafts={1}
          grain={0.03}
        />
      ),
    })
  ) : (
    <div className="cursor-trail-layer" aria-hidden="true">
      <Gt />
    </div>
  );
}
function ir({
  pathname: r = "/courses/page",
  pageSlug: h = "",
  isLoggedIn: f = !1,
  userEmail: u = "",
}) {
  const j = React.useRef(null),
    o = decodeURIComponent(h || ""),
    m = Us[o];
  return (
    me(j),
    (
      <div ref={j} className="page curriculum-page curriculum-detail-page">
        <div className="app-shell">
          <div className="background-grid" />
          {jsxRuntime.jsx(ge, {})}
          {jsxRuntime.jsx(ie, {
            pathname: r,
            isLoggedIn: f,
            userEmail: u,
            subNavKey: "curriculum",
          })}
          <main id="top">
            {m ? (
              jsxRuntime.jsx(jsxRuntime.Fragment, {
                children: (
                  <section className="curriculum-section curriculum-book-section curriculum-book-section-detail">
                    <div className="curriculum-detail-back-row">
                      <a
                        href="/courses#modules"
                        className="eyebrow eyebrow-link"
                      >
                        <span className="dot" />
                        {"Back to modules"}
                      </a>
                    </div>
                    <article className="curriculum-book-shell">
                      {jsxRuntime.jsx(os, {
                        markdown: m.markdown,
                      })}
                    </article>
                  </section>
                ),
              })
            ) : (
              <section className="hero-section curriculum-hero curriculum-hero-no-side">
                <div className="hero-copy">
                  <div
                    className="eyebrow animate-on-scroll"
                    style={{
                      animationDelay: "0.08s",
                    }}
                  >
                    <span className="dot" />
                    {"Course Page"}
                  </div>
                  <h1
                    className="hero-title animate-on-scroll"
                    style={{
                      animationDelay: "0.16s",
                    }}
                  >
                    {"This course page does not exist."}
                  </h1>
                  <p
                    className="hero-subtitle animate-on-scroll"
                    style={{
                      animationDelay: "0.24s",
                    }}
                  >
                    {
                      "Go back to the courses overview and choose another page from the "
                    }
                    <code>{"/book"}</code>
                    {" content."}
                  </p>
                  <div
                    className="hero-actions animate-on-scroll"
                    style={{
                      animationDelay: "0.32s",
                    }}
                  >
                    <a href="/courses#modules" className="btn-primary">
                      {"Back to modules"}
                    </a>
                  </div>
                </div>
              </section>
            )}
            {jsxRuntime.jsx(ce, {})}
          </main>
        </div>
      </div>
    )
  );
}
const Ut = [
    ".course-downloadable-item",
    ".course-finder-row",
    ".course-section-preview-page",
    ".course-section-preview-card",
    ".course-section-card-pulse",
    ".course-tool-node",
    ".course-testimonial-card",
    ".course-preview-typing-char",
    ".course-preview-typing-cursor",
    ".course-preview-reveal-word",
    ".designcode-chat-word",
  ].join(", "),
  zt = [
    {
      direction: "up",
      label: "Move up",
      icon: "solar:alt-arrow-up-linear",
      className: "is-up",
    },
    {
      direction: "left",
      label: "Move left",
      icon: "solar:alt-arrow-left-linear",
      className: "is-left",
    },
    {
      direction: "select",
      label: "Select focused answer",
      icon: "solar:check-circle-linear",
      className: "is-select",
    },
    {
      direction: "right",
      label: "Move right",
      icon: "solar:alt-arrow-right-linear",
      className: "is-right",
    },
    {
      direction: "down",
      label: "Move down",
      icon: "solar:alt-arrow-down-linear",
      className: "is-down",
    },
  ],
  Ee = (r = null) => {
    const h = Array.isArray(r?.questions) ? r.questions : [],
      f = r?.selectedAnswers || {};
    return Object.fromEntries(
      h.map((u) => {
        const j = new Set((u.options || []).map((m) => m.id)),
          o = (f[u.id] || []).find((m) => j.has(m));
        return [u.id, o ? [o] : []];
      }),
    );
  },
  Wt = (r = {}, h = []) =>
    h.reduce((f, u) => f + ((r[u.id] || []).length ? 1 : 0), 0),
  se = 20,
  Yt = [
    {
      question: "How many questions are on the final test?",
      answer:
        "The final test opens from the course question bank as a randomized 20-question set.",
    },
    {
      question: "What score do I need to pass?",
      answer: "You need 60% or higher to unlock the course certificate.",
    },
    {
      question: "Where do the questions come from?",
      answer:
        "Questions are generated from the lesson checks for each course section, so the final test stays tied to the course material.",
    },
    {
      question: "Why generate lesson checks first?",
      answer:
        "Each generated lesson check adds answer-keyed questions to the course bank. The final test opens once at least 20 questions are ready.",
    },
    {
      question: "Can I retake the test?",
      answer:
        "Yes. After submitting an attempt, you can start a new randomized test from the available question bank.",
    },
    {
      question: "What happens when I pass?",
      answer:
        "Passing saves the certificate to your account and makes it available from the certificate page.",
    },
  ],
  be = (r = {}) => r.id || r.slug || r.title || "",
  Jt = (r = {}) => r.title || r.slug || r.id || "Lesson",
  Xt = (r = null) => {
    const h = r?.questions || [];
    if (r?.status !== "active" || !h.length) return 0;
    const f = Ee(r),
      u = h.findIndex((j) => !(f[j.id] || []).length);
    return u === -1 ? h.length - 1 : u;
  },
  Zt = (r = null) =>
    r
      ? r.status === "submitted"
        ? r.passed
          ? "Passed"
          : "Retake"
        : "In progress"
      : "Ready";
function cr({
  pathname: r = "/courses",
  courseSlug: h = "",
  isLoggedIn: f = !1,
  userEmail: u = "",
  currentUser: j = null,
  onRequestLogin: o = () => {},
}) {
  const m = React.useRef(null),
    L = React.useRef([]),
    S = React.useRef(new Set()),
    p = Xe(h),
    n = Le(p, `${j?.uid || u || "guest"}:${j?.claims?.plan || "preview"}`),
    l = n.course,
    C = !!(f && j?.uid),
    [b, $] = React.useState({
      status: C ? g.loading : g.ready,
      course: null,
      attempt: null,
      certificate: null,
      missingSections: [],
      availableQuestionCount: 0,
      requiredQuestionCount: se,
      error: "",
    }),
    [N, R] = React.useState({}),
    [E, O] = React.useState({
      activeSectionId: "",
      mode: "idle",
      errors: {},
    }),
    [A, a] = React.useState(0),
    [Q, x] = React.useState(0),
    [I, c] = React.useState("idle"),
    [P, G] = React.useState("");
  me(m);
  const _ = b.course || null,
    U =
      l ||
      _ ||
      (p
        ? {
            title: "Course",
          }
        : null),
    z = l?.id || _?.id || "",
    V = l?.slug || _?.slug || p,
    W = z || encodeURIComponent(V || p),
    v = b.attempt,
    q = v?.questions || [],
    F = q.length ? Math.min(A, q.length - 1) : 0,
    k = q[F] || null,
    H = k ? N[k.id] || [] : [],
    T = React.useMemo(() => k?.options || [], [k]),
    Y = T.length ? Math.min(Q, T.length - 1) : 0,
    pe = H.length > 0,
    Ce = q.length ? ((F + 1) / q.length) * 100 : 0,
    Ne = !!(q.length && F === q.length - 1),
    Z = Wt(N, q),
    J = q.length,
    D = Math.max(
      J,
      Number(b.availableQuestionCount || b.questionCount || 0) || 0,
    ),
    K = Number(b.requiredQuestionCount || se) || se,
    X = !!(v?.status === "active" && J && Z === J && I !== "loading"),
    ee = v?.status === "submitted",
    re = b.certificate,
    le = vs(re || {}),
    Fe = E.activeSectionId,
    ke = !!Fe,
    Oe = E.mode === "all",
    cs = !!(_ || v || b.missingSections.length || D),
    ls = !!(f && n.status === g.error && !cs),
    ne = b.status === g.loading || I === "loading" || ke,
    us = ee
      ? "Results"
      : v?.status === "active"
        ? `Question ${String(F + 1).padStart(2, "0")}`
        : "Ready",
    ds = J ? `${J} questions` : "Course questions";
  React.useEffect(() => {
    const s = l || _;
    s &&
      ae(r, {
        title: Ze(`${s.title || "Course"} Completion Test`, "Courses"),
        description: `Complete the ${s.title || "course"} test and earn a DesignCode certificate with a passing score.`,
        path: r,
        image: ys(s, "/og/courses.jpg", 1600),
        imageAlt: `${s.title || "Course"} completion test`,
      });
  }, [l, r, _]);
  const ue = React.useCallback(
      async ({ forceNew: s = !1 } = {}) => {
        if (!C || (!l?.id && !p)) {
          ($({
            status: g.ready,
            course: null,
            attempt: null,
            certificate: null,
            missingSections: [],
            availableQuestionCount: 0,
            requiredQuestionCount: se,
            error: "",
          }),
            R({}));
          return;
        }
        ($((i) => ({
          ...i,
          status: g.loading,
          error: "",
        })),
          c(s ? "loading" : "idle"),
          G(""));
        try {
          const i = await Cs({
              courseId: l?.id || "",
              courseSlug: l?.slug || p,
              forceNew: s,
            }),
            d = i?.payload || i || {},
            w = d.attempt || null;
          ($({
            status: g.ready,
            course: d.course || null,
            attempt: w,
            certificate: d.certificate || null,
            missingSections: Array.isArray(d.missingSections)
              ? d.missingSections
              : [],
            availableQuestionCount:
              Number(
                d.availableQuestionCount ||
                  d.questionCount ||
                  w?.questions?.length ||
                  0,
              ) || 0,
            requiredQuestionCount: Number(d.requiredQuestionCount || se) || se,
            error: "",
          }),
            R(Ee(w)),
            a(Xt(w)),
            x(0));
        } catch (i) {
          $({
            status: g.error,
            course: null,
            attempt: null,
            certificate: null,
            missingSections: [],
            availableQuestionCount: 0,
            requiredQuestionCount: se,
            error:
              i instanceof Error
                ? i.message
                : "Completion test could not load.",
          });
        } finally {
          c("idle");
        }
      },
      [l?.id, l?.slug, p, C],
    ),
    hs = async (s = {}) => {
      const i = be(s);
      if (!(!C || !V || !i || ke)) {
        (O((d) => ({
          activeSectionId: i,
          mode: "single",
          errors: {
            ...d.errors,
            [i]: "",
          },
        })),
          G(""));
        try {
          (await Qe({
            courseId: z,
            courseSlug: V,
            sectionId: i,
            sectionSlug: s.slug || i,
            contentKind: "course",
            learningState: {
              pagePath: typeof window < "u" ? appPath() : "",
            },
            forceNew: !0,
          }),
            O((d) => ({
              ...d,
              activeSectionId: "",
              mode: "idle",
            })),
            await ue());
        } catch (d) {
          O((w) => ({
            activeSectionId: "",
            mode: "idle",
            errors: {
              ...w.errors,
              [i]:
                d instanceof Error
                  ? d.message
                  : "Unable to generate this lesson test.",
            },
          }));
        }
      }
    },
    ms = async () => {
      if (!C || !V || ke || !b.missingSections.length) return;
      G("");
      const s = {
          ...E.errors,
        },
        i = b.missingSections.filter((d) => be(d));
      for (const d of i) {
        const w = be(d);
        O({
          activeSectionId: w,
          mode: "all",
          errors: {
            ...s,
            [w]: "",
          },
        });
        try {
          (await Qe({
            courseId: z,
            courseSlug: V,
            sectionId: w,
            sectionSlug: d.slug || w,
            contentKind: "course",
            learningState: {
              pagePath: typeof window < "u" ? appPath() : "",
            },
            forceNew: !0,
          }),
            (s[w] = ""));
        } catch (B) {
          s[w] =
            B instanceof Error
              ? B.message
              : "Unable to generate this lesson test.";
        }
      }
      (O({
        activeSectionId: "",
        mode: "idle",
        errors: s,
      }),
        await ue());
    };
  (React.useEffect(() => {
    let s = !1;
    return (
      Promise.resolve().then(() => {
        if (!s) return ue();
      }),
      () => {
        s = !0;
      }
    );
  }, [ue]),
    React.useEffect(() => {
      ((L.current = []), x(0));
    }, [k?.id]));
  const Se = React.useCallback(
      (s, i) => {
        !s?.id ||
          v?.status !== "active" ||
          R((d) => ({
            ...d,
            [s.id]: [i],
          }));
      },
      [v?.status],
    ),
    Pe = (s) => {
      a(Math.max(0, Math.min(s, Math.max(q.length - 1, 0))));
    },
    _e = React.useCallback(
      (s) => {
        if (!T.length) return;
        const i = Math.max(0, Math.min(s, T.length - 1));
        if ((x(i), typeof window > "u")) return;
        const d = () =>
          L.current[i]?.focus?.({
            preventScroll: !0,
          });
        (window.requestAnimationFrame(d), window.setTimeout(d, 0));
      },
      [T.length],
    ),
    fe = React.useCallback(
      (s) => {
        if (!T.length) return;
        const i = T.length > 1 ? 2 : 1,
          d = Math.ceil(T.length / i),
          w = Math.floor(Y / i),
          B = Y % i;
        let M = Y;
        (s === "left" && (M = w * i + Math.max(0, B - 1)),
          s === "right" && (M = w * i + Math.min(i - 1, B + 1)),
          s === "up" && (M = Math.max(0, w - 1) * i + B),
          s === "down" && (M = Math.min(d - 1, w + 1) * i + B),
          _e(Math.min(M, T.length - 1)));
      },
      [T.length, _e, Y],
    ),
    xe = React.useCallback(() => {
      const s = T[Y];
      s && Se(k, s.id);
    }, [k, T, Y, Se]);
  React.useEffect(() => {
    if (
      v?.status !== "active" ||
      !T.length ||
      typeof navigator > "u" ||
      typeof navigator.getGamepads != "function"
    )
      return;
    let s = 0;
    const i = S.current,
      d = (M, de) => (de < 0 ? M < -0.55 : M > 0.55),
      w = (M, de) => !!M?.buttons?.[de]?.pressed,
      B = () => {
        const M = Array.from(navigator.getGamepads()).find(Boolean);
        if (M) {
          const de = {
            up: w(M, 12) || d(M.axes?.[1] || 0, -1),
            down: w(M, 13) || d(M.axes?.[1] || 0, 1),
            left: w(M, 14) || d(M.axes?.[0] || 0, -1),
            right: w(M, 15) || d(M.axes?.[0] || 0, 1),
            select: w(M, 0),
          };
          Object.entries(de).forEach(([he, Be]) => {
            (Be && !i.has(he) && (he === "select" ? xe() : fe(he)),
              Be ? i.add(he) : i.delete(he));
          });
        }
        s = window.requestAnimationFrame(B);
      };
    return (
      (s = window.requestAnimationFrame(B)),
      () => {
        (window.cancelAnimationFrame(s), i.clear());
      }
    );
  }, [T.length, v?.status, fe, xe]);
  const gs = (s) => {
      if (
        v?.status !== "active" ||
        !T.length ||
        s.target?.matches?.("input, textarea, select, [contenteditable='true']")
      )
        return;
      const d = {
        ArrowUp: "up",
        ArrowDown: "down",
        ArrowLeft: "left",
        ArrowRight: "right",
      }[s.key];
      if (d) {
        (s.preventDefault(), fe(d));
        return;
      }
      (s.key === "Enter" || s.key === " ") &&
        s.target?.closest?.(".course-knowledge-options") &&
        (s.preventDefault(), xe());
    },
    ps = (s) => {
      if (!(v?.status !== "active" || !T.length)) {
        if (s === "select") {
          xe();
          return;
        }
        fe(s);
      }
    },
    fs = () => {
      pe && Pe(F + 1);
    },
    xs = () => {
      Pe(F - 1);
    },
    js = async () => {
      if (!(!v?.id || !W || !X || !C)) {
        (c("loading"), G(""));
        try {
          const s = await ot({
              courseId: W,
              courseSlug: l?.slug || p,
              attemptId: v.id,
              answers: N,
              learnerName: j?.displayName || u.split("@")[0] || "",
            }),
            i = s?.payload || s || {},
            d = i.attempt || null;
          ($((w) => ({
            ...w,
            attempt: d,
            certificate: i.certificate || w.certificate,
            status: g.ready,
          })),
            R(d ? Ee(d) : N),
            a(0));
        } catch (s) {
          G(
            s instanceof Error
              ? s.message
              : "Completion test could not be submitted.",
          );
        } finally {
          c("idle");
        }
      }
    };
  return (
    <div ref={m} className="page curriculum-page course-test-page">
      <div className="app-shell">
        <div className="background-grid" />
        {jsxRuntime.jsx(ge, {})}
        {jsxRuntime.jsx(ie, {
          pathname: r,
          isLoggedIn: f,
          userEmail: u,
          subNavKey: "courseDetail",
        })}
        <main id="top">
          <section
            className="curriculum-section course-knowledge-test course-completion-knowledge-test"
            aria-labelledby="course-completion-test-title"
            onKeyDown={gs}
          >
            <div className="course-knowledge-test-shell">
              <div className="course-knowledge-test-head animate-on-scroll">
                <p className="course-knowledge-kicker">
                  {"Final knowledge check"}
                </p>
                <h1 id="course-completion-test-title">
                  {U?.title ? `${U.title} Certificate` : "Course Certificate"}
                </h1>
                <p>
                  {
                    "A course-wide single-answer test built from your lesson checks."
                  }
                </p>
                <div
                  className="course-knowledge-test-metrics"
                  aria-label="Completion test status"
                >
                  <span>
                    {jsxRuntime.jsx(y, {
                      icon: "solar:document-text-linear",
                      width: 15,
                      height: 15,
                      "aria-hidden": "true",
                    })}
                    {"Questions "}
                    {J || "--"}
                  </span>
                  <span>
                    {jsxRuntime.jsx(y, {
                      icon: "solar:check-circle-linear",
                      width: 15,
                      height: 15,
                      "aria-hidden": "true",
                    })}
                    {"Answered "}
                    {Z}
                  </span>
                  <span>
                    {jsxRuntime.jsx(y, {
                      icon: "solar:medal-ribbon-linear",
                      width: 15,
                      height: 15,
                      "aria-hidden": "true",
                    })}
                    {"Pass "}
                    {v?.passThreshold || 60}
                    {"%"}
                  </span>
                </div>
              </div>
              <div
                className="course-knowledge-test-frame animate-on-scroll"
                style={{
                  animationDelay: "0.16s",
                }}
              >
                <div
                  className="course-knowledge-scanner-label"
                  aria-hidden="true"
                >
                  {"CERTIFICATE COMPLETION TEST"}
                </div>
                <span
                  className="course-knowledge-screw course-knowledge-screw-top"
                  aria-hidden="true"
                />
                <span
                  className="course-knowledge-screw course-knowledge-screw-bottom"
                  aria-hidden="true"
                />
                <aside
                  className="course-knowledge-controls"
                  aria-label="Completion scanner status"
                >
                  <div className="course-knowledge-gamepad-block">
                    <div
                      className="course-knowledge-dpad"
                      aria-label="Answer navigation controls"
                    >
                      {zt.map((s) => (
                        <button
                          key={s.direction}
                          type="button"
                          className={`course-knowledge-dpad-button ${s.className}`}
                          onClick={() => ps(s.direction)}
                          disabled={v?.status !== "active" || !T.length}
                          aria-label={s.label}
                        >
                          {jsxRuntime.jsx(y, {
                            icon: s.icon,
                            width: 15,
                            height: 15,
                            "aria-hidden": "true",
                          })}
                        </button>
                      ))}
                    </div>
                    <p>
                      {"D-pad"}
                      <br />
                      {"Control"}
                    </p>
                  </div>
                  <div className="course-knowledge-mode-tray">
                    <span className="course-knowledge-mode is-active">
                      {jsxRuntime.jsx(y, {
                        icon: "solar:target-linear",
                        width: 14,
                        height: 14,
                        "aria-hidden": "true",
                      })}
                      {us}
                    </span>
                    <span
                      className={`course-knowledge-mode${v?.status === "active" ? " is-live" : ""}`}
                    >
                      {jsxRuntime.jsx(y, {
                        icon: "solar:document-text-linear",
                        width: 14,
                        height: 14,
                        "aria-hidden": "true",
                      })}
                      {ds}
                    </span>
                    <span
                      className={`course-knowledge-mode${ee ? " is-live" : ""}`}
                    >
                      {jsxRuntime.jsx(y, {
                        icon: "solar:medal-ribbon-linear",
                        width: 14,
                        height: 14,
                        "aria-hidden": "true",
                      })}
                      {Zt(v)}
                    </span>
                  </div>
                </aside>
                <div className="course-knowledge-screen-frame">
                  <div className="course-knowledge-test-screen">
                    <span
                      className="course-knowledge-screen-grid"
                      aria-hidden="true"
                    />
                    <span
                      className="course-knowledge-reflection"
                      aria-hidden="true"
                    />
                    <div
                      className={`course-knowledge-hud${ee ? " has-result" : ""}`}
                    >
                      <div className="course-knowledge-screen-panel">
                        {n.status === g.loading || b.status === g.loading ? (
                          <div
                            className="course-knowledge-test-empty"
                            aria-busy="true"
                          >
                            {jsxRuntime.jsx(y, {
                              icon: "solar:refresh-circle-linear",
                              width: 18,
                              height: 18,
                              "aria-hidden": "true",
                            })}
                            <p>{"Loading your course-wide test..."}</p>
                          </div>
                        ) : null}
                        {n.status !== g.loading &&
                        b.status !== g.loading &&
                        !C ? (
                          <div className="course-knowledge-test-empty">
                            <p>
                              {
                                "Sign in to take the final test and attach the certificate to your account."
                              }
                            </p>
                            <button
                              type="button"
                              className="btn-primary"
                              onClick={() => o(r)}
                            >
                              {jsxRuntime.jsx(y, {
                                icon: "solar:login-3-linear",
                                width: 16,
                                height: 16,
                                "aria-hidden": "true",
                              })}
                              {"Sign in"}
                            </button>
                          </div>
                        ) : null}
                        {ls ? (
                          <div className="course-knowledge-test-empty">
                            {jsxRuntime.jsx(y, {
                              icon: "solar:danger-triangle-linear",
                              width: 18,
                              height: 18,
                              "aria-hidden": "true",
                            })}
                            <p>
                              {n.error ||
                                "Open a published course before taking a completion test."}
                            </p>
                          </div>
                        ) : null}
                        {f && b.status === g.error ? (
                          <div
                            className="course-knowledge-test-error"
                            role="alert"
                          >
                            {jsxRuntime.jsx(y, {
                              icon: "solar:danger-triangle-linear",
                              width: 17,
                              height: 17,
                              "aria-hidden": "true",
                            })}
                            <span>
                              {b.error || "Completion test could not load."}
                            </span>
                          </div>
                        ) : null}
                        {f &&
                        b.status === g.ready &&
                        !v &&
                        (b.missingSections.length || D < K) ? (
                          <div className="course-knowledge-test-empty course-knowledge-test-empty-stacked">
                            <p>
                              {"Generate lesson checks until at least "}
                              {K}
                              {
                                " questions are ready. The final test will open with a randomized "
                              }
                              {K}
                              {"-question set."}
                            </p>
                            <span className="course-knowledge-bank-progress">
                              {D}
                              {"/"}
                              {K}
                              {" questions ready"}
                            </span>
                            {b.missingSections.length
                              ? jsxRuntime.jsxs(jsxRuntime.Fragment, {
                                  children: [
                                    <div className="course-knowledge-missing-actions">
                                      <button
                                        type="button"
                                        className="btn-primary course-knowledge-missing-generate-all"
                                        onClick={ms}
                                        disabled={ne}
                                      >
                                        {jsxRuntime.jsx(y, {
                                          icon: Oe
                                            ? "solar:refresh-circle-linear"
                                            : "solar:magic-stick-3-linear",
                                          width: 15,
                                          height: 15,
                                          "aria-hidden": "true",
                                        })}
                                        {Oe
                                          ? "Generating All"
                                          : "Generate All Tests"}
                                      </button>
                                    </div>,
                                    <div className="course-knowledge-missing-list">
                                      {b.missingSections.map((s) => {
                                        const i = be(s),
                                          d = Jt(s),
                                          w = Fe === i,
                                          B = E.errors[i] || "";
                                        return (
                                          <div
                                            key={i}
                                            className="course-knowledge-missing-item"
                                          >
                                            <span>{d}</span>
                                            <button
                                              type="button"
                                              className="btn-primary course-knowledge-missing-generate"
                                              onClick={() => hs(s)}
                                              disabled={ne || !i}
                                              aria-label={`Generate test for ${d}`}
                                            >
                                              {jsxRuntime.jsx(y, {
                                                icon: w
                                                  ? "solar:refresh-circle-linear"
                                                  : "solar:magic-stick-3-linear",
                                                width: 15,
                                                height: 15,
                                                "aria-hidden": "true",
                                              })}
                                              {w
                                                ? "Generating"
                                                : "Generate Test"}
                                            </button>
                                            {B ? (
                                              <em role="alert">{B}</em>
                                            ) : null}
                                          </div>
                                        );
                                      })}
                                    </div>,
                                  ],
                                })
                              : null}
                          </div>
                        ) : null}
                        {le && (
                          <a
                            className="course-test-certificate-banner course-completion-certificate-banner"
                            href={`/certificates/${es(le)}`}
                          >
                            {jsxRuntime.jsx(y, {
                              icon: "mdi:certificate-outline",
                              width: 22,
                              height: 22,
                              "aria-hidden": "true",
                            })}
                            <span>
                              {"Certificate earned"}
                              <em>{re.verificationCode || le}</em>
                            </span>
                          </a>
                        )}
                        {f && v?.status === "active" && k ? (
                          <div className="course-knowledge-test-questions">
                            <div
                              className="course-knowledge-progress"
                              aria-label={`Question ${F + 1} of ${q.length}`}
                            >
                              <span
                                style={{
                                  width: `${Ce}%`,
                                }}
                              />
                            </div>
                            <div
                              className="course-knowledge-stepper"
                              aria-label="Question list"
                            >
                              {q.map((s, i) => {
                                const d = !!(N[s.id] || []).length,
                                  w = i === F;
                                return (
                                  <button
                                    key={s.id}
                                    type="button"
                                    className={`course-knowledge-step${w ? " is-active" : ""}${d ? " is-answered" : ""}`}
                                    onClick={() => Pe(i)}
                                    aria-label={`Go to question ${i + 1}`}
                                    aria-current={w ? "step" : void 0}
                                  >
                                    {String(i + 1).padStart(2, "0")}
                                  </button>
                                );
                              })}
                            </div>
                            <fieldset className="course-knowledge-question">
                              <legend>
                                <span>
                                  {k.sourceSectionTitle
                                    ? `${k.sourceSectionTitle} / `
                                    : ""}
                                  {String(F + 1).padStart(2, "0")}
                                  {" / "}
                                  {String(q.length).padStart(2, "0")}
                                </span>
                                <strong>{k.prompt}</strong>
                              </legend>
                              <p className="course-knowledge-question-helper">
                                {"Choose one answer."}
                              </p>
                              <div
                                className="course-knowledge-options"
                                role="radiogroup"
                                aria-label={k.prompt}
                              >
                                {T.map((s, i) => {
                                  const d = H.includes(s.id);
                                  return (
                                    <button
                                      key={s.id}
                                      ref={(w) => {
                                        L.current[i] = w;
                                      }}
                                      type="button"
                                      className={`course-knowledge-option${d ? " is-selected" : ""}${Y === i ? " is-pad-focused" : ""}`}
                                      onClick={() => Se(k, s.id)}
                                      onFocus={() => x(i)}
                                      role="radio"
                                      aria-checked={d}
                                    >
                                      {jsxRuntime.jsx(y, {
                                        icon: d
                                          ? "solar:check-circle-bold"
                                          : "solar:circle-linear",
                                        width: 18,
                                        height: 18,
                                        "aria-hidden": "true",
                                      })}
                                      <span>{s.label}</span>
                                    </button>
                                  );
                                })}
                              </div>
                            </fieldset>
                            <div className="course-knowledge-test-actions">
                              <button
                                type="button"
                                className="btn-secondary"
                                onClick={xs}
                                disabled={F === 0 || ne}
                              >
                                {jsxRuntime.jsx(y, {
                                  icon: "solar:alt-arrow-left-linear",
                                  width: 16,
                                  height: 16,
                                  "aria-hidden": "true",
                                })}
                                {"Previous"}
                              </button>
                              <span>
                                {Z}
                                {"/"}
                                {J}
                                {" answered"}
                              </span>
                              {Ne ? (
                                <button
                                  type="button"
                                  className="btn-primary"
                                  onClick={js}
                                  disabled={!X || ne}
                                >
                                  {jsxRuntime.jsx(y, {
                                    icon: "solar:send-square-linear",
                                    width: 16,
                                    height: 16,
                                    "aria-hidden": "true",
                                  })}
                                  {"Submit Test"}
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  className="btn-primary"
                                  onClick={fs}
                                  disabled={!pe || ne}
                                >
                                  {"Next Question"}
                                  {jsxRuntime.jsx(y, {
                                    icon: "solar:alt-arrow-right-linear",
                                    width: 16,
                                    height: 16,
                                    "aria-hidden": "true",
                                  })}
                                </button>
                              )}
                            </div>
                          </div>
                        ) : null}
                        {f && ee ? (
                          <div
                            className={`course-knowledge-result${v.passed ? " is-passed" : " is-failed"}`}
                          >
                            <div className="course-knowledge-result-score">
                              <span>
                                {v.scorePercent}
                                {"%"}
                              </span>
                              <div>
                                <strong>
                                  {v.passed
                                    ? "Certificate unlocked"
                                    : "Retake required"}
                                </strong>
                                <p>
                                  {v.passed
                                    ? "Your certificate has been saved to your account."
                                    : "Score 60% or higher to pass the final test."}
                                </p>
                              </div>
                            </div>
                            {v.results?.weakConcepts?.length ? (
                              <div className="course-knowledge-weak-list">
                                {v.results.weakConcepts.map((s) => (
                                  <span key={s}>{s}</span>
                                ))}
                              </div>
                            ) : null}
                            <div className="course-knowledge-review-list">
                              {(v.results?.questions || []).map((s) => (
                                <article
                                  key={s.questionId}
                                  className={`course-knowledge-review${s.correct ? " is-correct" : " is-missed"}`}
                                >
                                  <div>
                                    {jsxRuntime.jsx(y, {
                                      icon: s.correct
                                        ? "solar:check-circle-bold"
                                        : "solar:close-circle-bold",
                                      width: 18,
                                      height: 18,
                                      "aria-hidden": "true",
                                    })}
                                    <h3>{s.prompt}</h3>
                                  </div>
                                  <p>
                                    {"Correct: "}
                                    {s.correctOptionLabels?.join(", ") ||
                                      "No answer recorded"}
                                  </p>
                                  {s.explanation ? (
                                    <p>{s.explanation}</p>
                                  ) : null}
                                </article>
                              ))}
                            </div>
                            <div className="course-knowledge-test-actions">
                              <span>
                                {"Attempt "}
                                {v.attemptNumber || 1}
                              </span>
                              <button
                                type="button"
                                className="btn-secondary"
                                onClick={() =>
                                  ue({
                                    forceNew: !0,
                                  })
                                }
                                disabled={ne}
                              >
                                {jsxRuntime.jsx(y, {
                                  icon: "solar:restart-bold",
                                  width: 16,
                                  height: 16,
                                  "aria-hidden": "true",
                                })}
                                {v.passed ? "New Test" : "Retake Test"}
                              </button>
                            </div>
                          </div>
                        ) : null}
                        {P ? (
                          <div
                            className="course-knowledge-test-error"
                            role="alert"
                          >
                            {jsxRuntime.jsx(y, {
                              icon: "solar:danger-triangle-linear",
                              width: 17,
                              height: 17,
                              "aria-hidden": "true",
                            })}
                            <span>{P}</span>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section
            className="course-completion-faq"
            aria-labelledby="course-completion-faq-title"
          >
            <div className="course-completion-faq-shell">
              <div className="course-completion-faq-head animate-on-scroll">
                <span>
                  {jsxRuntime.jsx(y, {
                    icon: "solar:question-circle-linear",
                    width: 16,
                    height: 16,
                    "aria-hidden": "true",
                  })}
                  {"FAQ"}
                </span>
                <h2 id="course-completion-faq-title">
                  {"Course Certificate FAQ"}
                </h2>
              </div>
              <div className="course-completion-faq-list">
                {Yt.map((s, i) => (
                  <details
                    key={s.question}
                    className="course-completion-faq-item"
                    open={i === 0}
                  >
                    <summary>
                      <span>{s.question}</span>
                      {jsxRuntime.jsx(y, {
                        icon: "solar:alt-arrow-down-linear",
                        width: 16,
                        height: 16,
                        "aria-hidden": "true",
                      })}
                    </summary>
                    <p>{s.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
          {jsxRuntime.jsx(ce, {})}
        </main>
      </div>
    </div>
  );
}
function lr({
  pathname: r = "/certificates",
  certificateId: h = "",
  isLoggedIn: f = !1,
  userEmail: u = "",
}) {
  const j = React.useRef(null),
    o = Xe(h),
    [m, L] = React.useState({
      status: o ? g.loading : g.ready,
      certificate: null,
      error: "",
    }),
    [S, p] = React.useState("idle"),
    [n, l] = React.useState("");
  (React.useEffect(() => {
    let N = !1;
    if (o)
      return (
        ws(o)
          .then((R) => {
            N ||
              L({
                status: g.ready,
                certificate: R,
                error: R ? "" : "Certificate not found.",
              });
          })
          .catch((R) => {
            N ||
              L({
                status: g.error,
                certificate: null,
                error:
                  R instanceof Error
                    ? R.message
                    : "Certificate could not load.",
              });
          }),
        () => {
          N = !0;
        }
      );
  }, [o]),
    React.useEffect(() => {
      m.certificate &&
        ae(r, {
          title: Ze(
            `${m.certificate.courseTitle || "Course"} Certificate`,
            "Certificates",
          ),
          description: `Verify ${m.certificate.learnerName || "a learner"} completed ${m.certificate.courseTitle || "a DesignCode course"}.`,
          path: r,
          image: "/og/curriculum.png",
          imageAlt: "DesignCode certificate",
        });
    }, [r, m.certificate]));
  const C = m.certificate,
    b = React.useMemo(() => {
      const N = Ge(C?.courseTitle || "course"),
        R = Ge(C?.learnerName || "member");
      return `designcode-certificate-${N || "course"}-${R || "member"}.pdf`;
    }, [C]),
    $ = React.useCallback(async () => {
      if (!(!j.current || !C)) {
        (p("loading"), l(""));
        try {
          const [{ default: N }, { jsPDF: R }] = await Promise.all([
              oe(() => import("../recovered/html2canvas.esm-DXEQVQnt.js"), []),
              oe(
                () =>
                  import("../recovered/jspdf.es.min-Cr47Ks23.js").then(
                    (I) => I.j,
                  ),
                __vite__mapDeps([18, 1, 2]),
              ),
            ]),
            E = j.current,
            O = await N(E, {
              backgroundColor: "#f5efe3",
              ignoreElements: (I) => I.matches?.(".footer-webgl-canvas") || !1,
              imageTimeout: 0,
              scale: Math.min(2, window.devicePixelRatio || 2),
              useCORS: !0,
            }),
            A = O.toDataURL("image/png"),
            a = O.width,
            Q = O.height,
            x = new R({
              orientation: a >= Q ? "landscape" : "portrait",
              unit: "pt",
              format: [a, Q],
            });
          (x.addImage(A, "PNG", 0, 0, a, Q), x.save(b), p("ready"));
        } catch (N) {
          (p("error"),
            l(
              N instanceof Error
                ? N.message
                : "Certificate PDF could not be created.",
            ));
        }
      }
    }, [C, b]);
  return (
    <div className="page curriculum-page certificate-page">
      <div className="app-shell">
        <div className="background-grid" />
        {jsxRuntime.jsx(ie, {
          pathname: r,
          isLoggedIn: f,
          userEmail: u,
          subNavKey: "curriculum",
        })}
        <main id="top">
          <section className="curriculum-section certificate-section">
            {m.status === g.loading ? (
              <article className="certificate-empty">
                {jsxRuntime.jsx(y, {
                  icon: "mdi:loading",
                  width: 24,
                  height: 24,
                  "aria-hidden": "true",
                })}
                <h1>{"Verifying certificate."}</h1>
                <p>{"Reading the public certificate record from Firebase."}</p>
              </article>
            ) : C ? (
              jsxRuntime.jsxs(jsxRuntime.Fragment, {
                children: [
                  <div className="certificate-actions">
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={$}
                      disabled={S === "loading"}
                    >
                      {jsxRuntime.jsx(y, {
                        icon:
                          S === "loading"
                            ? "mdi:loading"
                            : "solar:download-minimalistic-linear",
                        width: 16,
                        height: 16,
                        "aria-hidden": "true",
                      })}
                      {S === "loading" ? "Preparing PDF..." : "Download PDF"}
                    </button>
                    <span>
                      {S === "ready"
                        ? "PDF download started."
                        : S === "error"
                          ? n
                          : "Exports the certificate card as a PDF."}
                    </span>
                  </div>,
                  <article className="certificate-sheet" ref={j}>
                    <header className="certificate-sheet-head">
                      <span className="certificate-brand brand-case">
                        {"DesignCode"}
                      </span>
                      <span className="certificate-id">
                        {C.verificationCode || C.id}
                      </span>
                    </header>
                    <div className="certificate-sheet-body">
                      <div
                        className="certificate-document-mark"
                        aria-hidden="true"
                      >
                        <span>{"DesignCode"}</span>
                        <strong>{"Certificate"}</strong>
                        <em>{"Verified Completion"}</em>
                      </div>
                      <div className="certificate-sheet-copy">
                        <span className="certificate-seal" aria-hidden="true">
                          {jsxRuntime.jsx(y, {
                            icon: "mdi:certificate-outline",
                            width: 42,
                            height: 42,
                          })}
                        </span>
                        <p className="pricing-pill">
                          {"Certificate of Completion"}
                        </p>
                        <h1>{C.learnerName}</h1>
                        <p>{"successfully completed"}</p>
                        <h2>{C.courseTitle}</h2>
                        <dl>
                          <div>
                            <dt>{"Score"}</dt>
                            <dd>
                              {C.score}
                              {"%"}
                            </dd>
                          </div>
                          <div>
                            <dt>{"Passing score"}</dt>
                            <dd>
                              {C.passingScore}
                              {"%"}
                            </dd>
                          </div>
                          <div>
                            <dt>{"Issued"}</dt>
                            <dd>{bs(C.issuedAt) || "Verified"}</dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                    <footer className="certificate-sheet-foot">
                      <span>{"Verified public certificate"}</span>
                    </footer>
                  </article>,
                ],
              })
            ) : (
              <article className="certificate-empty">
                {jsxRuntime.jsx(y, {
                  icon: "mdi:certificate-outline",
                  width: 24,
                  height: 24,
                  "aria-hidden": "true",
                })}
                <h1>{"Certificate not found."}</h1>
                <p>{m.error || "Check the verification link and try again."}</p>
              </article>
            )}
          </section>
          {jsxRuntime.jsx(ce, {})}
        </main>
      </div>
    </div>
  );
}
function er({ href: r = "" }) {
  return (
    <div className="course-completion-launch">
      {jsxRuntime.jsxs(as, {
        href: r,
        className: "course-completion-launch-button",
        children: [
          jsxRuntime.jsx(y, {
            icon: "solar:medal-ribbon-linear",
            width: 18,
            height: 18,
            "aria-hidden": "true",
          }),
          <span className="sr-only">{"Take completion test"}</span>,
        ],
      })}
      <span className="course-completion-launch-tooltip" role="tooltip">
        {"Get certificate"}
      </span>
    </div>
  );
}
function ur({
  pathname: r = "/courses",
  courseSlug: h = "",
  isLoggedIn: f = !1,
  userEmail: u = "",
  currentUser: j = null,
  hasMemberAccess: o = !1,
  onRequestDownloadAccess: m = null,
}) {
  const L = React.useRef(null),
    S = React.useRef(null),
    p = Le(
      h,
      `${f ? j?.uid || u || "account" : "guest"}:${o ? "member" : "preview"}`,
    ),
    n = p.course,
    l = React.useMemo(() => Ns(n), [n]),
    C = Bt(`${h}:${o}:${j?.uid || u || "guest"}`),
    b = Ke(n, l, {
      canHydrateSections: o && C.ready,
      cacheScope: `${f ? j?.uid || u || "account" : "guest"}:${o ? "member" : "preview"}`,
    }),
    $ = React.useMemo(() => l.slice(0, 1), [l]),
    N = Ke(n, $, {
      canHydrateSections: o,
      cacheScope: `${f ? j?.uid || u || "account" : "guest"}:${o ? "member" : "preview"}`,
    }),
    R = ks(),
    E = ss(n ? [n] : []),
    O = Ss(n?.hoursOfVideo),
    A = l[0],
    a = A?.key || "",
    Q = N.lessons.find((D) => D.key === a) || N.lessons[0] || A || null,
    [x, I] = React.useState(""),
    c = l.some((D) => D.key === x) ? x : a,
    P = Math.max(
      0,
      l.findIndex((D) => D.key === c),
    ),
    G = l[P] || A || null,
    {
      isMobileOutline: _,
      selectOutlineLesson: U,
      setOutlineView: z,
      outlineRasterClassName: V,
    } = Ps(),
    W = React.useMemo(() => Rs(n || {}), [n]),
    v = React.useMemo(() => Ts(n || {}, l), [n, l]),
    q = React.useMemo(() => As(n || {}, l), [n, l]),
    F = Is(n, l, {
      canReadMemberContent: o,
      cacheScope: `${f ? j?.uid || u || "account" : "guest"}:${o ? "member" : "preview"}`,
    }),
    k = React.useMemo(() => Ve(n || {}, l, F), [n, F, l]),
    H = F.prepare,
    T = React.useCallback(async () => {
      const D = await H();
      return Ve(n || {}, l, {
        ...D,
        status: g.ready,
      });
    }, [n, H, l]),
    Y = React.useMemo(
      () =>
        n
          ? {
              context: k,
              prepareContext: T,
            }
          : null,
      [n, k, T],
    ),
    pe =
      f && R?.progressReady && l.some((D) => He(R?.videoProgress || {}, D) > 0),
    Ce = React.useMemo(() => {
      const D = R?.videoProgress || {},
        K = l.reduce(
          (X, ee) => {
            const re = Math.max(0, Number(ee?.videoDuration) || 0);
            if (!re) return X;
            const le = Math.min(re, He(D, ee));
            return {
              duration: X.duration + re,
              watched: X.watched + le,
            };
          },
          {
            duration: 0,
            watched: 0,
          },
        );
      return K.duration ? Math.round((K.watched / K.duration) * 100) : 0;
    }, [l, R?.videoProgress]),
    Ne = React.useMemo(() => (n ? Ds(n) : null), [n]),
    Z = qe(h || te(n));
  (ts(Y),
    me(L, ".spotlight-card", Ut),
    Es(S, ".contentful-lesson-outline-shell"),
    React.useEffect(() => {
      n && ae(r, rs(n, r));
    }, [n, r]));
  const J = () =>
    p.status === g.loading ? (
      jsxRuntime.jsxs(jsxRuntime.Fragment, {
        children: [<Me slow={p.slow} />, jsxRuntime.jsx(at, {})],
      })
    ) : p.status === g.error && !De(p.error) ? (
      jsxRuntime.jsx($e, {
        onRetry: p.retry,
      })
    ) : p.status === g.error || !n ? (
      <section className="hero-section curriculum-hero curriculum-hero-no-side">
        <div className="hero-copy">
          <div
            className="eyebrow animate-on-scroll"
            style={{
              animationDelay: "0.08s",
            }}
          >
            <span className="dot" />
            {"Course"}
          </div>
          <h1
            className="hero-title animate-on-scroll"
            style={{
              animationDelay: "0.16s",
            }}
          >
            {"This course is unavailable."}
          </h1>
          <p
            className="hero-subtitle animate-on-scroll"
            style={{
              animationDelay: "0.24s",
            }}
          >
            {p.error ||
              "Go back to the course library and choose another migrated course."}
          </p>
          <div
            className="hero-actions animate-on-scroll"
            style={{
              animationDelay: "0.32s",
            }}
          >
            <a href="/courses" className="btn-primary">
              {"Back to Courses"}
            </a>
          </div>
        </div>
      </section>
    ) : (
      jsxRuntime.jsxs(jsxRuntime.Fragment, {
        children: [
          <section
            className={`hero-section curriculum-hero contentful-course-hero ${Z ? "course-hero-custom-background" : "cursor-trail-region"}`}
          >
            {jsxRuntime.jsx(is, {
              courseSlug: h || te(n),
              background: Z,
            })}
            <div className="hero-copy cursor-trail-content">
              <div
                className="hero-brand-orb animate-on-scroll"
                style={{
                  animationDelay: "0.08s",
                }}
              >
                {jsxRuntime.jsx(it, {
                  mark: Ne,
                })}
                <span className="sr-only">
                  {n.subject || n.contentType || "Course"}
                </span>
              </div>
              <h1
                className="hero-title animate-on-scroll word-stagger-container"
                style={{
                  animationDelay: "0.16s",
                }}
              >
                <span className="title-muted hero-title-line">
                  <span className="word-stagger">
                    {ve(n.title, `course-title-${n.id || n.slug}`)}
                  </span>
                </span>
              </h1>
              <p
                className="hero-subtitle course-hero-description animate-on-scroll"
                style={{
                  animationDelay: "0.24s",
                }}
              >
                {Ie(
                  n.description,
                  "Open each lesson below for notes, video context, and source material.",
                )}
              </p>
              {jsxRuntime.jsx(ct, {
                course: n,
                authorProfiles: E,
              })}
              <div
                className="contentful-course-stats contentful-course-hero-stats animate-on-scroll"
                style={{
                  animationDelay: "0.3s",
                }}
              >
                <span>
                  {l.length} {l.length === 1 ? "lesson" : "lessons"}
                </span>
                {O && <span>{O}</span>}
                {n.contentAccessLevel && (
                  <span>
                    {n.contentAccessLevel}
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
                {A ? (
                  jsxRuntime.jsx(as, {
                    href: Ye(n, A),
                    children: "Start Course",
                  })
                ) : (
                  <a href="/courses" className="btn-primary">
                    {"Back to Courses"}
                  </a>
                )}
                {pe &&
                  jsxRuntime.jsx(er, {
                    href: lt(n),
                  })}
              </div>
              {jsxRuntime.jsx(ut, {})}
            </div>
            {jsxRuntime.jsx(dt, {
              course: n,
              previewLesson: Q,
              progressPercent: Ce,
              progressReady: !!R?.progressReady,
              playHref: A ? Ye(n, A) : "",
              playLabel: `Play ${Ie(A?.title, "first lesson")}`,
            })}
          </section>,
          jsxRuntime.jsx(ht, {}),
          jsxRuntime.jsx(mt, {
            course: n,
            lessons: b.lessons,
            authorProfiles: E,
            withRealigningBackground: !0,
            canReadProtectedContent: o,
            onRequestPreviewAccess: m,
          }),
          <section
            id="lessons"
            className="curriculum-section curriculum-section-last contentful-course-outline-section"
          >
            {jsxRuntime.jsx(gt, {
              id: `course-outline-${n.id || n.slug}`,
              eyebrow: "Modules",
              heading: "Course outline",
              description:
                "Lesson order, section notes, duration, and access flags are preserved from the Contentful course structure.",
              animationDelay: "0.1s",
            })}
            <div className="designcode-terminal-crt-wrap contentful-lesson-outline-crt-wrap">
              <div
                className="designcode-crt-shell designcode-terminal-monitor contentful-lesson-outline-shell"
                role="region"
                aria-label="Course outline"
              >
                {jsxRuntime.jsx(pt, {
                  id: "course-outline-crt-blue-warp",
                })}
                {jsxRuntime.jsx($t, {
                  label: "DesignCode course monitor",
                })}
                <div
                  className="contentful-lesson-outline-monitor-bar"
                  aria-hidden="true"
                >
                  <span>
                    <span className="payment-dot" />
                    {"Course signal"}
                  </span>
                  <span>
                    {String(l.length).padStart(2, "0")}
                    {" lessons"}
                  </span>
                </div>
                <div className="designcode-crt-bezel contentful-lesson-outline-bezel">
                  <div
                    className="designcode-crt-screen contentful-lesson-outline-screen"
                    style={{
                      "--designcode-crt-filter":
                        'url("#course-outline-crt-blue-warp")',
                    }}
                  >
                    <div
                      className="designcode-crt-shader contentful-lesson-outline-crt-shader"
                      ref={S}
                      aria-hidden="true"
                    />
                    <div
                      className="designcode-crt-glass contentful-lesson-outline-crt-glass"
                      aria-hidden="true"
                    />
                    <div className={V}>
                      <ol className="contentful-lesson-list">
                        {l.map((D, K) => {
                          const X = c === D.key;
                          return (
                            <li key={D.key}>
                              <button
                                type="button"
                                className={`spotlight-card contentful-lesson-row contentful-lesson-row-detailed${X ? " is-selected" : ""}`}
                                aria-label={`Preview lesson ${K + 1}: ${D.title}`}
                                aria-pressed={X}
                                onClick={() => U(D.key, I)}
                                onFocus={() => {
                                  _ || I(D.key);
                                }}
                                onMouseEnter={() => {
                                  _ || I(D.key);
                                }}
                              >
                                <span className="contentful-lesson-index">
                                  {String(K + 1).padStart(2, "0")}
                                </span>
                                <span className="contentful-lesson-copy">
                                  <span className="contentful-lesson-title">
                                    {D.title}
                                  </span>
                                  {jsxRuntime.jsx(ft, {
                                    lesson: D,
                                    course: n,
                                  })}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ol>
                      {jsxRuntime.jsx(xt, {
                        course: n,
                        lesson: G,
                        lessonIndex: P,
                        onBack: _ ? () => z("list") : null,
                      })}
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
          jsxRuntime.jsx(jt, {
            course: n,
            lessons: b.lessons,
            resources: b.resources,
            sectionRef: C.ref,
            onActivate: C.activate,
            resolveFiles: C.ready,
            canDownloadFiles: o,
            onLockedDownload: m,
          }),
          jsxRuntime.jsx(wt, {
            id: "course-terminal",
            className: "contentful-course-terminal-section",
            kicker: "Course command mode",
            headlineSentences: [
              "Ask this course.",
              "Find your next lesson.",
              "Build with context.",
            ],
            starterMessages: W,
            promptSuggestions: v,
            progressSteps: q,
            context: k,
            prepareContext: T,
            loadingMessage:
              F.status === g.loading
                ? "Indexing course lessons..."
                : "Reading course context...",
            inputAriaLabel: `Ask about ${n.title}`,
            description:
              "Ask about lesson order, prerequisites, tools, practice steps, or what to open next with the course context loaded.",
          }),
          jsxRuntime.jsx(bt, {
            course: n,
            lessons: l,
          }),
          jsxRuntime.jsx(ns, {}),
        ],
      })
    );
  return (
    <div
      ref={L}
      className="page curriculum-page curriculum-detail-page contentful-course-page"
    >
      {!Z && <Ls />}
      <div className="app-shell">
        <div className="background-grid" />
        {jsxRuntime.jsx(ge, {})}
        {jsxRuntime.jsx(ie, {
          pathname: r,
          isLoggedIn: f,
          userEmail: u,
          subNavKey: "courseDetail",
          subNavEdit: n
            ? {
                course: n,
              }
            : null,
        })}
        <main id="top">
          {J()}
          {jsxRuntime.jsx(ce, {})}
        </main>
      </div>
    </div>
  );
}
function dr({
  pathname: r = "/courses",
  courseSlug: h = "",
  lessonSlug: f = "",
  isLoggedIn: u = !1,
  currentUser: j = null,
  userEmail: o = "",
  hasMemberAccess: m = !1,
  onRequestDownloadAccess: L = null,
  refreshClaims: S = async () => !1,
}) {
  const p = React.useRef(null),
    n = React.useRef(null),
    l = React.useRef(!1),
    [C, b] = React.useState(0),
    [$, N] = React.useState(
      () =>
        typeof window < "u" && window.matchMedia("(max-width: 1023px)").matches,
    ),
    R = `${u ? j?.uid || o || "account" : "guest"}:${m ? "member" : "preview"}:${C}`,
    E = Le(h, R),
    O = React.useMemo(() => {
      const k = decodeURIComponent(f || "");
      if (!k) return [];
      const H = decodeURIComponent(h || ""),
        T = Ms(k);
      return Array.from(
        new Set([k, T, H && T ? `${H}/${T}` : ""].filter(Boolean)),
      );
    }, [f, h]),
    A = $s(O, R);
  qs(p);
  const a = E.course,
    Q = qe(h || te(a)),
    x = A.section,
    I = decodeURIComponent(f || ""),
    c = React.useMemo(
      () =>
        Fs(a, {
          activeSection: x,
          activeSlug: I,
        }),
      [a, x, I],
    ),
    P = x || Os(c, I),
    G = React.useMemo(() => _s(c, I, te(a) || h), [c, I, a, h]),
    _ = Bs(x),
    U = React.useMemo(() => Qs(_), [_]),
    z = React.useMemo(
      () =>
        Gs(x, P, Ie(x?.title || P?.title, "Lesson"), {
          contentKind: "course",
          parentId: a?.id || a?.docId || "",
          parentSlug: te(a) || h,
          courseId: a?.id || a?.docId || "",
          courseSlug: te(a) || h,
        }),
      [a, P, x, h],
    ),
    V = React.useMemo(
      () =>
        z.length
          ? [
              ...U,
              {
                id: "downloads",
                title: "Downloads",
                level: 2,
                lineNumber: -1,
              },
            ]
          : U,
      [z.length, U],
    ),
    W = De(A.error),
    v = React.useCallback(() => {
      N((k) => !k);
    }, []),
    q = React.useMemo(
      () =>
        a
          ? {
              context: Ks(a, c, x || P),
            }
          : null,
      [a, P, c, x],
    );
  (ts(q),
    me(p),
    React.useEffect(() => {
      if (!W || !m || !u || l.current) return;
      l.current = !0;
      let k = !1;
      return (
        (async () => {
          try {
            if ((await S(), k)) return;
            (Vs(), b((H) => H + 1));
          } catch {}
        })(),
        () => {
          k = !0;
        }
      );
    }, [m, W, u, S]),
    React.useEffect(() => {
      a && P ? ae(r, Hs(a, P, r)) : a && ae(r, rs(a, r));
    }, [a, P, r]));
  const F = () => {
    if (E.status === g.loading || A.status === g.loading) {
      const k = !!(a && c.length);
      return (
        <section
          className="curriculum-section curriculum-book-section curriculum-book-section-detail contentful-lesson-section"
          aria-busy="true"
        >
          <Me slow={E.slow || A.slow} />
          <Te
            hero={jsxRuntime.jsxs(jsxRuntime.Fragment, {
              children: [
                k
                  ? jsxRuntime.jsx(we, {
                      course: a,
                      lessons: c,
                      activeLessonSlug: I,
                    })
                  : jsxRuntime.jsx(yt, {
                      courseSlug: h,
                    }),
                <Ct />,
              ],
            })}
            content={jsxRuntime.jsx(vt, {
              showMedia: !1,
            })}
          />
        </section>
      );
    }
    return (E.status === g.error && !De(E.error)) ||
      (A.status === g.error && !W) ? (
      <section className="curriculum-section curriculum-book-section curriculum-book-section-detail contentful-lesson-section">
        <div
          className={`course-load-lesson-layout${$ || !c.length ? " is-sidebar-collapsed" : ""}`}
        >
          {a &&
            c.length > 0 &&
            jsxRuntime.jsx(we, {
              course: a,
              lessons: c,
              activeLessonSlug: I,
              isSidebarCollapsed: $,
              onSidebarToggle: v,
            })}
          {jsxRuntime.jsx($e, {
            subject: "this lesson",
            onRetry: () => {
              (E.status === g.error && E.retry(),
                A.status === g.error && A.retry());
            },
          })}
        </div>
      </section>
    ) : A.status === g.error && W ? (
      jsxRuntime.jsxs(jsxRuntime.Fragment, {
        children: [
          <section className="curriculum-section curriculum-book-section curriculum-book-section-detail contentful-lesson-section">
            <Te
              hero={jsxRuntime.jsxs(jsxRuntime.Fragment, {
                children: [
                  c.length > 0 &&
                    jsxRuntime.jsx(we, {
                      course: a,
                      lessons: c,
                      activeLessonSlug: I,
                      fallbackHref: `/courses/${es(h)}`,
                    }),
                  kt(G || P) && (
                    <St
                      section={G || P}
                      course={a}
                      onLockedPlayClick={m ? null : Pt}
                    />
                  ),
                ],
              })}
              content={
                <article className="curriculum-book-shell contentful-lesson-shell contentful-lesson-preview-shell">
                  <Nt section={G} course={a} />
                </article>
              }
            />
          </section>,
          <div
            className={`lesson-upgrade-course-background ${Q ? "course-hero-custom-background" : "cursor-trail-region"}`}
          >
            {jsxRuntime.jsx(is, {
              courseSlug: h || te(a),
              background: Q,
              deferUntilVisible: !0,
            })}
            <Rt course={a} variant={m ? "restoring" : "upgrade"} />
          </div>,
        ],
      })
    ) : E.status === g.error || A.status === g.error || !a || !x ? (
      <section className="hero-section curriculum-hero curriculum-hero-no-side">
        <div className="hero-copy">
          <div
            className="eyebrow animate-on-scroll"
            style={{
              animationDelay: "0.08s",
            }}
          >
            <span className="dot" />
            {"Lesson"}
          </div>
          <h1
            className="hero-title animate-on-scroll"
            style={{
              animationDelay: "0.16s",
            }}
          >
            {"This lesson is unavailable."}
          </h1>
          <p
            className="hero-subtitle animate-on-scroll"
            style={{
              animationDelay: "0.24s",
            }}
          >
            {A.error ||
              E.error ||
              "Go back to the course and choose another lesson."}
          </p>
          <div
            className="hero-actions animate-on-scroll"
            style={{
              animationDelay: "0.32s",
            }}
          >
            <a href={a ? Tt(a) : "/courses"} className="btn-primary">
              {"Back to Course"}
            </a>
          </div>
        </div>
      </section>
    ) : (
      <section className="curriculum-section curriculum-book-section curriculum-book-section-detail contentful-lesson-section">
        <Te
          tocEntries={V}
          heroLayoutClassName={$ ? "is-sidebar-collapsed" : ""}
          hero={jsxRuntime.jsxs(jsxRuntime.Fragment, {
            children: [
              jsxRuntime.jsx(we, {
                course: a,
                lessons: c,
                activeLessonSlug: I,
                isSidebarCollapsed: $,
                onSidebarToggle: v,
              }),
              <Et
                id="video"
                section={x}
                video={Mt(x)}
                poster={Lt(x, a, 1600)}
                canTrackProgress={u}
              />,
            ],
          })}
          content={
            <article
              id="content"
              ref={n}
              className="curriculum-book-shell contentful-lesson-shell"
            >
              <At section={x} />
              {jsxRuntime.jsx(qt, {
                contentKind: "course",
                parentId: a.docId || a.id || a.slug,
                sectionId: x.docId || x.id || x.slug,
                reloadKey: `${u}:${m}:${j?.uid || o || "guest"}`,
              })}
              {_ ? (
                jsxRuntime.jsx(os, {
                  markdown: _,
                  tocEntries: U,
                })
              ) : (
                <div className="curriculum-book-content">
                  <p>
                    {"This migrated lesson does not include body notes yet."}
                  </p>
                </div>
              )}
              <It files={z} canDownloadFiles={m} onLockedDownload={L} />
              <Ot
                contentKind="course"
                parent={a}
                section={x}
                isLoggedIn={u}
                currentUser={j}
                onRequestLogin={() => Ae(r)}
              />
              <Dt
                key={`homework:${a?.id || a?.slug}:${x?.id || x?.slug}:${j?.uid || u}`}
                course={a}
                section={x}
                contentKind="course"
                isLoggedIn={u}
                onRequestLogin={() => Ae(r)}
              />
              <Ft
                course={a}
                section={x}
                contentKind="course"
                contentRef={n}
                isLoggedIn={u}
                onRequestLogin={() => Ae(r)}
              />
            </article>
          }
        />
      </section>
    );
  };
  return (
    <div
      ref={p}
      className="page curriculum-page curriculum-detail-page contentful-lesson-page"
    >
      <div className="contentful-lesson-progress" aria-hidden="true">
        <span />
      </div>
      <div className="app-shell">
        <div className="background-grid" />
        {jsxRuntime.jsx(ge, {})}
        {jsxRuntime.jsx(ie, {
          pathname: r,
          isLoggedIn: u,
          userEmail: o,
          subNavKey: "courseSection",
          subNavEdit: a
            ? {
                course: a,
                section: x || P,
              }
            : null,
        })}
        <main id="top">
          {F()}
          {jsxRuntime.jsx(ns, {
            id: "course-lesson-testimonials",
          })}
          {jsxRuntime.jsx(ce, {})}
        </main>
      </div>
    </div>
  );
}
function hr({
  pathname: r = "/courses",
  isLoggedIn: h = !1,
  userEmail: f = "",
}) {
  const u = React.useRef(null),
    j = React.useRef(null),
    o = zs(),
    [m, L] = React.useState(""),
    [S, p] = React.useState("all"),
    [n, l] = React.useState(1),
    C = React.useMemo(() => Ws(o.courses), [o.courses]),
    b = React.useMemo(() => Ys(o.courses, m, S), [o.courses, m, S]),
    $ = Math.max(1, Math.ceil(b.length / je)),
    N = Math.min(n, $),
    R = (N - 1) * je,
    E = React.useMemo(() => b.slice(R, R + je), [R, b]),
    O = ss(E),
    A = !!(m.trim() || S !== "all"),
    a = React.useMemo(
      () =>
        Array.from(
          {
            length: $,
          },
          (c, P) => P + 1,
        ),
      [$],
    ),
    Q = (c) => {
      (L(c.target.value), l(1));
    },
    x = (c) => {
      (p(c), l(1));
    },
    I = (c) => {
      l(Math.min(Math.max(c, 1), $));
    };
  return (
    React.useEffect(() => {
      const c = o.status === g.ready ? o.courses : [];
      ae(r, Js(c));
    }, [o.courses, o.status, r]),
    me(u, ".spotlight-card", Xs),
    (
      <div ref={u} className="page curriculum-page">
        <div className="app-shell">
          <div className="background-grid" />
          {jsxRuntime.jsx(ge, {})}
          {jsxRuntime.jsx(ie, {
            pathname: r,
            isLoggedIn: h,
            userEmail: f,
            subNavKey: "curriculum",
            subNavCreate: !0,
          })}
          <main id="top">
            <section
              ref={j}
              className="included-pricing-section page-heading-section page-heading-tight course-page-heading-section course-ink-flow-hero"
            >
              <div className="course-ink-flow-layer" aria-hidden="true">
                {jsxRuntime.jsx(_t, {})}
                <Zs rootRef={j} />
              </div>
              <div
                className="pricing-intro section-title centered animate-on-scroll word-stagger-container course-ink-flow-content"
                style={{
                  animationDelay: "0.1s",
                }}
              >
                <h1>
                  <span className="word-stagger">
                    {ve("AI web and iOS courses.", "course-catalog-title-1")}
                  </span>
                  <span className="pricing-headline-break word-stagger">
                    {ve("Built to ship.", "course-catalog-title-2")}
                  </span>
                </h1>
                <p className="pricing-intro-note" data-reveal={!0}>
                  {
                    "Long-form courses for designers and developers: AI-assisted interfaces, React apps, and SwiftUI for iOS, one practical lesson at a time."
                  }
                </p>
              </div>
            </section>
            <section
              id="modules"
              className="curriculum-section curriculum-catalog-section"
            >
              <div
                className="curriculum-catalog-toolbar animate-on-scroll"
                style={{
                  animationDelay: "0.08s",
                }}
              >
                <label className="curriculum-course-search">
                  <div className="curriculum-course-search-field">
                    {jsxRuntime.jsx(y, {
                      icon: "solar:magnifer-linear",
                      width: 16,
                      height: 16,
                    })}
                    <input
                      type="search"
                      value={m}
                      onChange={Q}
                      placeholder="Search courses"
                      aria-label="Search courses"
                    />
                  </div>
                </label>
                <div className="curriculum-course-filter-row">
                  {o.status === g.ready && o.courses.length > 0 && (
                    <div
                      className="curriculum-course-tags"
                      aria-label="Course filters"
                    >
                      {jsxRuntime.jsxs(Ue, {
                        ...ze,
                        className: `curriculum-course-tag ${S === "all" ? "is-active" : ""}`,
                        onClick: () => x("all"),
                        "aria-pressed": S === "all",
                        children: [
                          jsxRuntime.jsx(y, {
                            icon: We("all"),
                            width: 14,
                            height: 14,
                            className: "curriculum-course-tag-logo",
                          }),
                          <span>{"All"}</span>,
                          <em>{o.courses.length}</em>,
                        ],
                      })}
                      {C.map((c) =>
                        jsxRuntime.jsxs(
                          Ue,
                          {
                            ...ze,
                            className: `curriculum-course-tag ${S === c.key ? "is-active" : ""}`,
                            onClick: () => x(c.key),
                            "aria-pressed": S === c.key,
                            children: [
                              jsxRuntime.jsx(y, {
                                icon: We(c.label),
                                width: 14,
                                height: 14,
                                className: "curriculum-course-tag-logo",
                              }),
                              <span>{c.label}</span>,
                              <em>{c.count}</em>,
                            ],
                          },
                          c.key,
                        ),
                      )}
                    </div>
                  )}
                  {o.status === g.loading && (
                    <div
                      className="curriculum-course-tags curriculum-course-tags-placeholder"
                      aria-hidden="true"
                    >
                      {Array.from(
                        {
                          length: 5,
                        },
                        (c, P) => (
                          <span
                            key={`course-tag-placeholder-${P}`}
                            className="curriculum-course-tag-placeholder"
                          >
                            <Re
                              cells={1}
                              className="curriculum-course-tag-logo"
                              phase={P}
                            />
                            <Re cells={8} phase={P + 1} />
                            <Re as="em" cells={2} phase={P + 2} />
                          </span>
                        ),
                      )}
                    </div>
                  )}
                </div>
              </div>
              {o.status === g.loading &&
                jsxRuntime.jsxs(jsxRuntime.Fragment, {
                  children: [<Me slow={o.slow} />, jsxRuntime.jsx(et, {})],
                })}
              {o.status === g.error &&
                jsxRuntime.jsx($e, {
                  subject: "the courses",
                  onRetry: o.retry,
                })}
              {o.status === g.ready && o.courses.length === 0 && (
                <article className="spotlight-card curriculum-empty-state">
                  <p className="pricing-pill">{"Migration"}</p>
                  <h3>{"No migrated courses yet."}</h3>
                  <p>
                    {"Run "}
                    <code>{"npm run contentful:migrate:courses"}</code>
                    {" to import the Contentful course catalog."}
                  </p>
                </article>
              )}
              {o.status === g.ready && o.courses.length > 0 && (
                <div className="home-latest-course-grid curriculum-course-grid">
                  {E.map((c, P) =>
                    jsxRuntime.jsx(
                      st,
                      {
                        course: c,
                        index: P,
                        featured: !1,
                        earlyAccess: o.courses.slice(0, 5).includes(c),
                        authorProfiles: O,
                        animationDelay: `${0.2 + (P % 4) * 0.07}s`,
                        coverLoading: P < 4 ? "eager" : "lazy",
                      },
                      c.contentfulId || c.id || c.slug,
                    ),
                  )}
                </div>
              )}
              {o.status === g.ready && b.length > je && (
                <nav
                  className="curriculum-course-pagination"
                  aria-label="Course pagination"
                >
                  <button
                    type="button"
                    className="curriculum-course-page-button"
                    onClick={() => I(N - 1)}
                    disabled={N === 1}
                  >
                    {"Previous"}
                  </button>
                  <div className="curriculum-course-page-numbers">
                    {a.map((c) => (
                      <button
                        key={c}
                        type="button"
                        className={`curriculum-course-page-number ${c === N ? "is-active" : ""}`}
                        onClick={() => I(c)}
                        aria-current={c === N ? "page" : void 0}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="curriculum-course-page-button"
                    onClick={() => I(N + 1)}
                    disabled={N === $}
                  >
                    {"Next"}
                  </button>
                </nav>
              )}
              {o.status === g.ready &&
                o.courses.length > 0 &&
                b.length === 0 && (
                  <article className="spotlight-card curriculum-empty-state">
                    <p className="pricing-pill">{"No results"}</p>
                    <h3>{"No courses matched."}</h3>
                    <p>
                      {A
                        ? "Try another tool, tag, or course name."
                        : "The course library is ready."}
                    </p>
                  </article>
                )}
            </section>
            <section
              id="faq"
              className="curriculum-section curriculum-faq-section pricing-faq-section curriculum-section-last animate-on-scroll"
            >
              <div
                className="section-title centered animate-on-scroll word-stagger-container"
                style={{
                  animationDelay: "0.08s",
                }}
              >
                <p className="pricing-pill">{"Course FAQ"}</p>
                <h2>
                  <span className="word-stagger">
                    {ve("Course FAQ", "course-catalog-faq-title")}
                  </span>
                </h2>
                <p data-reveal={!0}>
                  {
                    "Answers about the catalog, learning paths, and project-focused course structure."
                  }
                </p>
              </div>
              {jsxRuntime.jsx(tt, {
                items: nt,
                sceneCards: rt,
                idPrefix: "course-faq",
                defaultOpenId: "course-faq-item-0",
              })}
            </section>
            {jsxRuntime.jsx(ce, {})}
          </main>
        </div>
      </div>
    )
  );
}
export {
  lr as CertificateVerificationPage,
  cr as CourseCompletionTestPage,
  ur as CourseDetailPage,
  dr as CourseLessonDetailPage,
  ir as CurriculumBookDetailPage,
  hr as CurriculumPage,
};
