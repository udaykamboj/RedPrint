import { getPressMetadata } from "./press/content.js";
import { appPath, assignSiteLocation, pushSiteState, replaceSiteState } from "@site/paths";
import "./styles/footer-terrain.css";
import "./styles/site.css";
import AffiliatesPage from "./pages/AffiliatesPage.jsx";
import CalendarPage from "./pages/CalendarPage.jsx";
import FaqPage from "./pages/FaqPage.jsx";
import { R as HC } from "./recovered/runtime.js";
import HomePage from "./pages/HomePage.jsx";
import LegalPage from "./pages/LegalPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import PricingPage from "./pages/PricingPage.jsx";
import { BooksPage, SubmissionsPage } from "./press/PressPages.jsx";
import React from "react";
import SiteHeader from "./components/SiteHeader.jsx";
import { s as WC } from "./recovered/runtime.js";
import * as jsxRuntime from "@site/jsx-runtime";
import {
  $source_$5 as $5,
  $source_$9 as $9,
  $source_$y as $y,
  $source_B9 as B9,
  $source_Cp as Cp,
  $source_D9 as D9,
  $source_Dt as Dt,
  $source_EG as EG,
  $source_El as El,
  $source_Fa as Fa,
  $source_G9 as G9,
  $source_Gq as Gq,
  $source_H9 as H9,
  $source_HG as HG,
  $source_Hd as Hd,
  $source_J5 as J5,
  $source_K9 as K9,
  $source_L9 as L9,
  $source_No as No,
  $source_O9 as O9,
  $source_Oq as Oq,
  $source_Ot as Ot,
  $source_PG as PG,
  $source_Q9 as Q9,
  $source_R9 as R9,
  $source_RR as RR,
  $source_Sm as Sm,
  $source_U7 as U7,
  $source_U9 as U9,
  $source_UG as UG,
  $source_Ul as Ul,
  $source_Uy as Uy,
  $source_V9 as V9,
  $source_W9 as W9,
  $source_WG as WG,
  $source_Y9 as Y9,
  $source_Yq as Yq,
  $source_Z5 as Z5,
  $source__9 as _9,
  $source_aw as aw,
  $source_bg as bg,
  $source_bk as bk,
  $source_cY as cY,
  $source_e2 as e2,
  $source_gk as gk,
  $source_hf as hf,
  $source_hm as hm,
  $source_iY as iY,
  $source_ia as ia,
  $source_iw as iw,
  $source_km as km,
  $source_lY as lY,
  $source_ll as ll,
  $source_lw as lw,
  $source_mm as mm,
  $source_nC as nC,
  $source_oY as oY,
  $source_ow as ow,
  $source_pm as pm,
  $source_q9 as q9,
  $source_qu as qu,
  $source_sq as sq,
  $source_tC as tC,
  $source_ui as ui,
  $source_vs as vs,
  $source_wh as wh,
  $source_yg as yg,
  $source_yk as yk,
  $source_z5 as z5,
  $source_z9 as z9,
} from "./recovered/site.jsx";

export default function App() {
  const [, e] = React.useState(vs);
  React.useEffect(() => {
    const z = () => e(vs()),
      Q = Date.now(),
      ue = [km, Sm]
        .filter((pe) => pe > Q && pe - Q < 2147483647)
        .map((pe) => window.setTimeout(z, pe - Q));
    return (
      window.addEventListener("pageshow", z),
      document.addEventListener("visibilitychange", z),
      () => {
        (ue.forEach(window.clearTimeout),
          window.removeEventListener("pageshow", z),
          document.removeEventListener("visibilitychange", z));
      }
    );
  }, []);
  const {
      ready: t,
      isLoggedIn: n,
      userEmail: s,
      currentUser: r,
      authAvailable: i,
      refreshClaims: o,
      applyEmailVerification: l,
    } = Gq(),
    { ready: c, status: d, error: u } = Yq(r, t, o),
    h = ll(d, r?.claims),
    m = hf(r, s),
    p = Cp(r, s),
    f = e2(r),
    y = !!(m || p),
    b = !!f,
    v = !!(h || m || p),
    { pathname: w, isRoutePending: k } = sq();
  React.useEffect(() => {
    if (typeof window > "u" || !window.location.hash) return;
    let z = 0,
      Q = null,
      ue = null,
      pe = 0;
    const ce = () => {
        (z && window.cancelAnimationFrame(z),
          (z = 0),
          Q?.disconnect(),
          (Q = null),
          ue?.disconnect(),
          (ue = null),
          pe && window.clearTimeout(pe),
          (pe = 0),
          window.removeEventListener("wheel", ce),
          window.removeEventListener("touchstart", ce),
          window.removeEventListener("pointerdown", ce),
          window.removeEventListener("keydown", ce));
      },
      de = () =>
        $5(window.location.hash)
          ? (z && window.cancelAnimationFrame(z),
            (z = window.requestAnimationFrame(() => {
              z = window.requestAnimationFrame(() => {
                z5(window.location.hash, {
                  behavior: "auto",
                });
              });
            })),
            !0)
          : !1;
    return (
      de(),
      typeof window.MutationObserver == "function" &&
        ((Q = new window.MutationObserver(de)),
        Q.observe(document.body, {
          childList: !0,
          subtree: !0,
        })),
      typeof window.ResizeObserver == "function" &&
        ((ue = new window.ResizeObserver(de)), ue.observe(document.body)),
      window.addEventListener("wheel", ce, {
        passive: !0,
      }),
      window.addEventListener("touchstart", ce, {
        passive: !0,
      }),
      window.addEventListener("pointerdown", ce, {
        passive: !0,
      }),
      window.addEventListener("keydown", ce),
      (pe = window.setTimeout(ce, 15e3)),
      ce
    );
  }, [w]);
  const x = w.split("/").filter(Boolean),
    C = ui(w) === "templatesDetail",
    T = `${r?.uid || "guest"}:${h ? "member" : "preview"}`,
    E = React.useRef(T),
    [A, I] = React.useState(0),
    P = `${T}:templates:${A}`,
    [j, N] = React.useState(() => ({
      open: !1,
      nextPath: "/templates",
    })),
    [F, S] = React.useState(() => {
      const z = Ul(w);
      return {
        open: !!z,
        view: z || Dt.settings,
      };
    }),
    [M, D] = React.useState(!1),
    [R, O] = React.useState(() => ({
      open: !1,
      requestId: 0,
      mode: "create",
      course: null,
      section: null,
    })),
    [_, L] = React.useState(() => ({
      open: !1,
      requestId: 0,
      mode: "edit",
      template: null,
    })),
    [W, V] = React.useState(() => ({
      open: !1,
      requestId: 0,
      mode: "edit",
      event: null,
    })),
    B = React.useCallback(
      (z = w) => {
        if (!n) {
          Ot(z);
          return;
        }
        typeof window < "u" && assignSiteLocation("/pricing");
      },
      [n, w],
    ),
    G = React.useCallback(() => {
      (Uy(), I((z) => z + 1));
    }, []);
  (React.useEffect(() => {
    E.current !== T && (Uy(), (E.current = T));
  }, [T]),
    React.useEffect(() => {
      const metadata = getPressMetadata(w);
      if (metadata) {
        document.title = metadata.title;
        document.querySelector('meta[name="description"]')?.setAttribute("content", metadata.description);
      } else if (!C) {
        yg(w);
      }
    }, [w, C]),
    React.useEffect(() => {
      WC(w, ui(w));
    }, [w]),
    React.useEffect(() => {
      if (typeof window > "u") return;
      const z = (Q) => {
        const ue = Q.detail || {};
        N({
          open: !0,
          nextPath: Hd(ue.nextPath || ue.next || w || "/templates"),
        });
      };
      return (
        window.addEventListener(hm, z),
        () => window.removeEventListener(hm, z)
      );
    }, [w]),
    React.useEffect(() => {
      if (typeof window > "u") return;
      const z = (Q) => {
        const ue = Q.detail || {};
        S({
          open: !0,
          view: No(ue.view),
        });
      };
      return (
        window.addEventListener(pm, z),
        () => window.removeEventListener(pm, z)
      );
    }, []),
    React.useEffect(() => {
      if (typeof window > "u") return;
      const z = () => D(!0);
      return (
        window.addEventListener(mm, z),
        () => window.removeEventListener(mm, z)
      );
    }, []));
  const Z = React.useCallback(() => {
      N((z) => ({
        ...z,
        open: !1,
      }));
    }, []),
    te = React.useCallback(() => {
      (S((z) => ({
        ...z,
        open: !1,
      })),
        !(!Ul(w) || typeof window > "u") &&
          (pushSiteState({}, "", "/"),
          window.dispatchEvent(new Event("popstate")),
          window.dispatchEvent(new Event("hashchange"))));
    }, [w]),
    re = React.useCallback(() => {
      D(!1);
    }, []),
    U = React.useCallback(
      (z) => {
        const Q = No(z);
        if (
          (S({
            open: !0,
            view: Q,
          }),
          !Ul(w) || typeof window > "u")
        )
          return;
        const ue = `/account/${Q}`;
        appPath() !== ue &&
          (replaceSiteState({}, "", ue),
          window.dispatchEvent(new Event("popstate")),
          window.dispatchEvent(new Event("hashchange")));
      },
      [w],
    ),
    Y = React.useCallback(
      ({
        mode: z = "create",
        course: Q = null,
        section: ue = null,
        contentKind: pe = "course",
      } = {}) => {
        const ce = z === "edit",
          de = bg(Q, pe),
          be = de === "course";
        if (ce) {
          if (be) {
            if (!$y(Q, r, s)) return;
          } else if (!m) return;
        } else if (be ? !y : !m) return;
        O((Te) => ({
          open: !0,
          requestId: Te.requestId + 1,
          mode: ce ? "edit" : "create",
          course: Q,
          section: ue,
          contentKind: de,
        }));
      },
      [y, r, m, s],
    ),
    K = React.useCallback(() => {
      O((z) => ({
        ...z,
        open: !1,
      }));
    }, []),
    oe = React.useCallback(
      ({ mode: z = "edit", template: Q = null } = {}) => {
        const ue = z === "edit";
        if (ue) {
          if (!qu(Q, r, s)) return;
        } else if (!b) return;
        L((pe) => ({
          open: !0,
          requestId: pe.requestId + 1,
          mode: ue ? "edit" : "create",
          template: Q,
        }));
      },
      [b, r, s],
    ),
    fe = React.useCallback(() => {
      L((z) => ({
        ...z,
        open: !1,
      }));
    }, []),
    Ae = React.useCallback(
      ({ mode: z = "edit", event: Q = null } = {}) => {
        const ue = z === "edit";
        (ue && (!Q || !Fa(r, s))) ||
          (!ue && !Fa(r, s)) ||
          V((pe) => ({
            open: !0,
            requestId: pe.requestId + 1,
            mode: ue ? "edit" : "create",
            event: Q,
          }));
      },
      [r, s],
    ),
    ae = React.useCallback(() => {
      V((z) => ({
        ...z,
        open: !1,
      }));
    }, []),
    se = React.useCallback(({ event: z = null } = {}) => {
      z &&
        V((Q) => ({
          ...Q,
          event: z,
        }));
    }, []),
    Se = React.useMemo(
      () => ({
        authAvailable: i,
        authReady: t,
        isLoggedIn: n,
        userEmail: s,
        currentUser: r,
        refreshClaims: o,
        applyEmailVerification: l,
        subscriptionReady: c,
        subscriptionStatus: d,
        subscriptionError: u,
      }),
      [i, t, r, n, o, l, u, c, d, s],
    ),
    Pe = React.useMemo(
      () => ({
        isAdmin: m,
        isCourseAuthor: p,
        canCreateCourse: y,
        canEditCourse: (z) => $y(z, r, s),
        openCourseStudio: Y,
        closeCourseStudio: K,
      }),
      [y, K, r, m, p, Y, s],
    ),
    ye = React.useMemo(
      () => ({
        isAdmin: f,
        canCreateTemplate: b,
        canEditTemplate: (z) => qu(z, r, s),
        openTemplateStudio: oe,
        closeTemplateStudio: fe,
      }),
      [b, fe, r, f, oe, s],
    ),
    xe = React.useMemo(
      () => ({
        isAdmin: Fa(r, s),
        canEditEvent: () => Fa(r, s),
        openEventStudio: Ae,
        closeEventStudio: ae,
      }),
      [ae, r, Ae, s],
    ),
    le = Ul(w),
    me = F.open || !!le,
    Ce = le || F.view,
    Ie = _.mode === "edit" ? qu(_.template, r, s) : b,
    X = W.mode === "edit" ? !!(W.event && Fa(r, s)) : Fa(r, s),
    H = (z) => (
      <Z5.Provider value={Se}>
        <J5.Provider value={Pe}>
          <tC.Provider value={ye}>
            <nC.Provider value={xe}>
              <Oq>
                <RR userId={r?.uid || ""}>
                  {k ? (
                    <span
                      className={"route-transition-indicator"}
                      role={"status"}
                      aria-label={"Loading page"}
                    />
                  ) : null}
                  <React.Suspense fallback={<HC />}>{z}</React.Suspense>
                </RR>
                {jsxRuntime.jsx(oY, {
                  isOpen: R.open && y,
                  request: R,
                  onClose: K,
                  authReady: t,
                  isLoggedIn: n,
                  currentUser: r,
                  userEmail: s,
                  onRefreshClaims: o,
                })}
                {jsxRuntime.jsx(lY, {
                  isOpen: _.open && Ie,
                  request: _,
                  onClose: fe,
                  onContentChange: G,
                  authReady: t,
                  isLoggedIn: n,
                  currentUser: r,
                  userEmail: s,
                  onRefreshClaims: o,
                })}
                {jsxRuntime.jsx(cY, {
                  isOpen: W.open && X,
                  request: W,
                  onClose: ae,
                  onContentChange: se,
                  authReady: t,
                  isLoggedIn: n,
                  currentUser: r,
                  userEmail: s,
                })}
                <PG
                  isOpen={me}
                  view={Ce}
                  onClose={te}
                  onViewChange={U}
                  isLoggedIn={n}
                  userEmail={s}
                  currentUser={r}
                  subscriptionReady={c}
                  subscriptionStatus={d}
                />
                {M && n ? (
                  <U7
                    isOpen={!0}
                    onClose={re}
                    userEmail={s}
                    displayName={r?.displayName || s.split("@")[0] || ""}
                  />
                ) : null}
                <EG
                  isOpen={j.open}
                  onClose={Z}
                  nextPath={j.nextPath}
                  isLoggedIn={n}
                  userEmail={s}
                  currentUser={r}
                  authAvailable={i}
                  authReady={t}
                  subscriptionReady={c}
                  subscriptionStatus={d}
                />
              </Oq>
            </nC.Provider>
          </tC.Provider>
        </J5.Provider>
      </Z5.Provider>
    );
  if (w === "/books" || w === "/books/")
    return H(<BooksPage pathname={w} isLoggedIn={n} userEmail={s} />);
  if (w === "/submissions" || w === "/submissions/")
    return H(<SubmissionsPage pathname={w} isLoggedIn={n} userEmail={s} />);
  if (x[0] === "account")
    return H(
      <HomePage pathname={"/"} isLoggedIn={n} userEmail={s} currentUser={r} />,
    );
  if (x[0] === "certificates" && x[1])
    return H(
      jsxRuntime.jsx(z9, {
        pathname: w,
        certificateId: x.slice(1).join("/"),
        isLoggedIn: n,
        userEmail: s,
      }),
    );
  if (x[0] === "following")
    return H(<G9 pathname={w} isLoggedIn={n} userEmail={s} currentUser={r} />);
  if (x[0] === "projects" && x[1])
    return H(
      <V9
        pathname={w}
        projectId={x.slice(1).join("/")}
        isLoggedIn={n}
        userEmail={s}
        currentUser={r}
      />,
    );
  if (x[0] === "projects")
    return H(<H9 pathname={w} isLoggedIn={n} userEmail={s} />);
  const $ = iY(x);
  return $
    ? H(
        jsxRuntime.jsx(q9, {
          pathname: w,
          profileSlug: $.slug,
          section: $.section,
          isLoggedIn: n,
          userEmail: s,
          currentUser: r,
        }),
      )
    : w === "/login" || w.startsWith("/login/")
      ? H(
          <LoginPage
            pathname={w}
            isLoggedIn={n}
            userEmail={s}
            currentUser={r}
            authAvailable={i}
            authReady={t}
            subscriptionReady={c}
            subscriptionStatus={d}
          />,
        )
      : x[0] === "articles" && x[1]
        ? H(
            <L9
              pathname={w}
              slug={x.slice(1).join("/")}
              isLoggedIn={n}
              userEmail={s}
            />,
          )
        : w === "/articles" || w.startsWith("/articles/")
          ? H(<R9 pathname={w} isLoggedIn={n} userEmail={s} />)
          : w === "/customers"
            ? H(<O9 pathname={w} isLoggedIn={n} userEmail={s} />)
            : x[0] === "customer-stories" && x[1]
              ? H(
                  <D9
                    pathname={w}
                    slug={x.slice(1).join("/")}
                    isLoggedIn={n}
                    userEmail={s}
                  />,
                )
              : x[0] === "livestreams" && x[1] && x[2]
                ? H(
                    jsxRuntime.jsx(iw, {
                      pathname: w,
                      contentKind: "livestream",
                      tutorialSlug: x[1],
                      lessonSlug: x.slice(2).join("/"),
                      isLoggedIn: n,
                      currentUser: r,
                      userEmail: s,
                      hasMemberAccess: v,
                      onRequestDownloadAccess: () => B(w),
                    }),
                  )
                : x[0] === "livestreams" && x[1]
                  ? H(
                      jsxRuntime.jsx(wh, {
                        pathname: w,
                        contentKind: "livestream",
                        slug: x[1],
                        isLoggedIn: n,
                        userEmail: s,
                        hasMemberAccess: v,
                        onRequestDownloadAccess: () => B(w),
                      }),
                    )
                  : w === "/livestreams" || w.startsWith("/livestreams/")
                    ? H(<_9 pathname={w} isLoggedIn={n} userEmail={s} />)
                    : x[0] === "tutorials" && x[1] && x[2]
                      ? H(
                          jsxRuntime.jsx(iw, {
                            pathname: w,
                            tutorialSlug: x[1],
                            lessonSlug: x.slice(2).join("/"),
                            isLoggedIn: n,
                            currentUser: r,
                            userEmail: s,
                            hasMemberAccess: v,
                            onRequestDownloadAccess: () => B(w),
                          }),
                        )
                      : x[0] === "tutorials" && x[1]
                        ? H(
                            jsxRuntime.jsx(wh, {
                              pathname: w,
                              slug: x[1],
                              isLoggedIn: n,
                              userEmail: s,
                              hasMemberAccess: v,
                              onRequestDownloadAccess: () => B(w),
                            }),
                          )
                        : w === "/tutorials" || w.startsWith("/tutorials/")
                          ? H(
                              jsxRuntime.jsx(aw, {
                                pathname: w,
                                isLoggedIn: n,
                                userEmail: s,
                              }),
                            )
                          : x[0] === "blog" && x[1]
                            ? H(
                                jsxRuntime.jsx(wh, {
                                  pathname: w,
                                  slug: x[1],
                                  isLoggedIn: n,
                                  userEmail: s,
                                  hasMemberAccess: v,
                                  onRequestDownloadAccess: () => B(w),
                                }),
                              )
                            : w === "/blog" || w.startsWith("/blog/")
                              ? H(
                                  jsxRuntime.jsx(aw, {
                                    pathname: w,
                                    isLoggedIn: n,
                                    userEmail: s,
                                  }),
                                )
                              : w === "/admin/events" ||
                                  w.startsWith("/admin/events/")
                                ? H(
                                    <React.Suspense
                                      fallback={jsxRuntime.jsx(ia, {})}
                                    >
                                      {jsxRuntime.jsx(bk, {
                                        authReady: t,
                                        isLoggedIn: n,
                                        currentUser: r,
                                        userEmail: s,
                                        onRequestLogin: () => Ot(w),
                                        SiteHeader: SiteHeader,
                                      })}
                                    </React.Suspense>,
                                  )
                                : w === "/admin/templates" ||
                                    w.startsWith("/admin/templates/")
                                  ? H(
                                      <React.Suspense
                                        fallback={jsxRuntime.jsx(ia, {})}
                                      >
                                        {jsxRuntime.jsx(yk, {
                                          authReady: t,
                                          isLoggedIn: n,
                                          currentUser: r,
                                          userEmail: s,
                                          onRefreshClaims: o,
                                          onRequestLogin: () => Ot(w),
                                          onContentChange: G,
                                          SiteHeader: SiteHeader,
                                        })}
                                      </React.Suspense>,
                                    )
                                  : x[0] === "components" && x[1]
                                    ? H(
                                        <El
                                          pathname={w}
                                          templateSlug={x.slice(1).join("/")}
                                          discussionSubjectKind={"component"}
                                          isLoggedIn={n}
                                          authReady={t}
                                          subscriptionReady={c}
                                          hasMemberAccess={h}
                                          currentUser={r}
                                          userEmail={s}
                                          contentCacheScope={P}
                                          onRequestDownloadAccess={() => B(w)}
                                        />,
                                      )
                                    : x[0] === "design-systems" && x[1]
                                      ? H(
                                          <El
                                            pathname={w}
                                            templateSlug={x.slice(1).join("/")}
                                            discussionSubjectKind={
                                              "design-system"
                                            }
                                            isLoggedIn={n}
                                            authReady={t}
                                            subscriptionReady={c}
                                            hasMemberAccess={h}
                                            currentUser={r}
                                            userEmail={s}
                                            contentCacheScope={P}
                                            onRequestDownloadAccess={() => B(w)}
                                          />,
                                        )
                                      : x[0] === "templates" &&
                                          x[1] === "collection" &&
                                          x[2]
                                        ? H(
                                            <K9
                                              key={`${x[2]}:${P}`}
                                              pathname={w}
                                              collectionKey={x[2]}
                                              isLoggedIn={n}
                                              authReady={t}
                                              subscriptionReady={c}
                                              hasMemberAccess={h}
                                              onRequestMemberAccess={B}
                                              userEmail={s}
                                              contentCacheScope={P}
                                            />,
                                          )
                                        : x[0] === "templates" &&
                                            x[1] === "template" &&
                                            x[2]
                                          ? H(
                                              <El
                                                pathname={w}
                                                templateSlug={x[2]}
                                                isLoggedIn={n}
                                                authReady={t}
                                                subscriptionReady={c}
                                                hasMemberAccess={h}
                                                currentUser={r}
                                                userEmail={s}
                                                contentCacheScope={P}
                                                onRequestDownloadAccess={() =>
                                                  B(w)
                                                }
                                              />,
                                            )
                                          : x[0] === "templates" &&
                                              x[1] &&
                                              x[1] !== "collection"
                                            ? H(
                                                <El
                                                  pathname={w}
                                                  templateSlug={x
                                                    .slice(1)
                                                    .join("/")}
                                                  isLoggedIn={n}
                                                  authReady={t}
                                                  subscriptionReady={c}
                                                  hasMemberAccess={h}
                                                  currentUser={r}
                                                  userEmail={s}
                                                  contentCacheScope={P}
                                                  onRequestDownloadAccess={() =>
                                                    B(w)
                                                  }
                                                />,
                                              )
                                            : w === "/admin/courses" ||
                                                w.startsWith("/admin/courses/")
                                              ? H(
                                                  <React.Suspense
                                                    fallback={jsxRuntime.jsx(
                                                      ia,
                                                      {},
                                                    )}
                                                  >
                                                    {jsxRuntime.jsx(gk, {
                                                      authReady: t,
                                                      isLoggedIn: n,
                                                      currentUser: r,
                                                      userEmail: s,
                                                      onRefreshClaims: o,
                                                      onRequestLogin: () =>
                                                        Ot(w),
                                                      SiteHeader: SiteHeader,
                                                    })}
                                                  </React.Suspense>,
                                                )
                                              : x[0] === "courses" &&
                                                  x[1] === "page" &&
                                                  x.length > 2
                                                ? H(
                                                    jsxRuntime.jsx(ow, {
                                                      pathname: w,
                                                      pageSlug: x
                                                        .slice(2)
                                                        .join("/"),
                                                      isLoggedIn: n,
                                                      userEmail: s,
                                                    }),
                                                  )
                                                : x[0] === "courses" &&
                                                    x[1] &&
                                                    x[1] !== "page"
                                                  ? x[2] === "completion-test"
                                                    ? H(
                                                        <$9
                                                          pathname={w}
                                                          courseSlug={x[1]}
                                                          isLoggedIn={n}
                                                          userEmail={s}
                                                          currentUser={r}
                                                          onRequestLogin={() =>
                                                            Ot(w)
                                                          }
                                                        />,
                                                      )
                                                    : x[2]
                                                      ? H(
                                                          <W9
                                                            pathname={w}
                                                            courseSlug={x[1]}
                                                            lessonSlug={x
                                                              .slice(2)
                                                              .join("/")}
                                                            isLoggedIn={n}
                                                            currentUser={r}
                                                            userEmail={s}
                                                            hasMemberAccess={v}
                                                            onRequestDownloadAccess={() =>
                                                              B(w)
                                                            }
                                                            refreshClaims={o}
                                                          />,
                                                        )
                                                      : H(
                                                          <U9
                                                            currentUser={r}
                                                            pathname={w}
                                                            courseSlug={x[1]}
                                                            isLoggedIn={n}
                                                            userEmail={s}
                                                            hasMemberAccess={v}
                                                            onRequestDownloadAccess={() =>
                                                              B(w)
                                                            }
                                                          />,
                                                        )
                                                  : x[0] === "curriculum" &&
                                                      x[1] === "page" &&
                                                      x.length > 2
                                                    ? H(
                                                        jsxRuntime.jsx(ow, {
                                                          pathname: w,
                                                          pageSlug: x
                                                            .slice(2)
                                                            .join("/"),
                                                          isLoggedIn: n,
                                                          userEmail: s,
                                                        }),
                                                      )
                                                    : x[0] === "calendar" &&
                                                        x[1]
                                                      ? H(
                                                          <UG
                                                            pathname={w}
                                                            eventSlug={x
                                                              .slice(1)
                                                              .join("/")}
                                                            isLoggedIn={n}
                                                            userEmail={s}
                                                          />,
                                                        )
                                                      : w === "/calendar" ||
                                                          w.startsWith(
                                                            "/calendar/",
                                                          )
                                                        ? H(
                                                            <CalendarPage
                                                              pathname={w}
                                                              isLoggedIn={n}
                                                              userEmail={s}
                                                              currentUser={r}
                                                            />,
                                                          )
                                                        : w === "/terms" ||
                                                            w.startsWith(
                                                              "/terms/",
                                                            )
                                                          ? H(
                                                              <LegalPage
                                                                pathname={w}
                                                                isLoggedIn={n}
                                                                userEmail={s}
                                                                pageKey={
                                                                  "terms"
                                                                }
                                                              />,
                                                            )
                                                          : w === "/privacy" ||
                                                              w.startsWith(
                                                                "/privacy/",
                                                              )
                                                            ? H(
                                                                <LegalPage
                                                                  pathname={w}
                                                                  isLoggedIn={n}
                                                                  userEmail={s}
                                                                  pageKey={
                                                                    "privacy"
                                                                  }
                                                                />,
                                                              )
                                                            : w ===
                                                                  "/cookies" ||
                                                                w.startsWith(
                                                                  "/cookies/",
                                                                )
                                                              ? H(
                                                                  <LegalPage
                                                                    pathname={w}
                                                                    isLoggedIn={
                                                                      n
                                                                    }
                                                                    userEmail={
                                                                      s
                                                                    }
                                                                    pageKey={
                                                                      "cookies"
                                                                    }
                                                                  />,
                                                                )
                                                              : w === "/faq" ||
                                                                  w.startsWith(
                                                                    "/faq/",
                                                                  )
                                                                ? H(
                                                                    <FaqPage
                                                                      pathname={
                                                                        w
                                                                      }
                                                                      isLoggedIn={
                                                                        n
                                                                      }
                                                                      userEmail={
                                                                        s
                                                                      }
                                                                    />,
                                                                  )
                                                                : w ===
                                                                      "/affiliates" ||
                                                                    w.startsWith(
                                                                      "/affiliates/",
                                                                    )
                                                                  ? H(
                                                                      <AffiliatesPage
                                                                        pathname={
                                                                          w
                                                                        }
                                                                        isLoggedIn={
                                                                          n
                                                                        }
                                                                        userEmail={
                                                                          s
                                                                        }
                                                                      />,
                                                                    )
                                                                  : w ===
                                                                        "/press" ||
                                                                      w ===
                                                                        "/press/"
                                                                    ? H(
                                                                        <B9
                                                                          pathname={
                                                                            w
                                                                          }
                                                                          isLoggedIn={
                                                                            n
                                                                          }
                                                                          userEmail={
                                                                            s
                                                                          }
                                                                        />,
                                                                      )
                                                                    : w ===
                                                                          "/workshop-pass" ||
                                                                        w.startsWith(
                                                                          "/workshop-pass/",
                                                                        )
                                                                      ? H(
                                                                          <HG
                                                                            pathname={
                                                                              w
                                                                            }
                                                                            isLoggedIn={
                                                                              n
                                                                            }
                                                                            userEmail={
                                                                              s
                                                                            }
                                                                          />,
                                                                        )
                                                                      : w ===
                                                                            "/mcp" ||
                                                                          w ===
                                                                            "/mcp/"
                                                                        ? H(
                                                                            <Q9
                                                                              pathname={
                                                                                w
                                                                              }
                                                                              isLoggedIn={
                                                                                n
                                                                              }
                                                                              userEmail={
                                                                                s
                                                                              }
                                                                              currentUser={
                                                                                r
                                                                              }
                                                                              onLogin={() =>
                                                                                Ot(
                                                                                  w,
                                                                                )
                                                                              }
                                                                            />,
                                                                          )
                                                                        : w ===
                                                                              "/product-pass" ||
                                                                            w.startsWith(
                                                                              "/product-pass/",
                                                                            )
                                                                          ? H(
                                                                              <WG
                                                                                pathname={
                                                                                  w
                                                                                }
                                                                                isLoggedIn={
                                                                                  n
                                                                                }
                                                                                userEmail={
                                                                                  s
                                                                                }
                                                                                currentUser={
                                                                                  r
                                                                                }
                                                                              />,
                                                                            )
                                                                          : w ===
                                                                                "/pricing" ||
                                                                              w.startsWith(
                                                                                "/pricing/",
                                                                              )
                                                                            ? H(
                                                                                <PricingPage
                                                                                  pathname={
                                                                                    w
                                                                                  }
                                                                                  isLoggedIn={
                                                                                    n
                                                                                  }
                                                                                  userEmail={
                                                                                    s
                                                                                  }
                                                                                  currentUser={
                                                                                    r
                                                                                  }
                                                                                />,
                                                                              )
                                                                            : w ===
                                                                                  "/courses" ||
                                                                                w.startsWith(
                                                                                  "/courses/",
                                                                                )
                                                                              ? H(
                                                                                  jsxRuntime.jsx(
                                                                                    lw,
                                                                                    {
                                                                                      pathname:
                                                                                        w,
                                                                                      isLoggedIn:
                                                                                        n,
                                                                                      userEmail:
                                                                                        s,
                                                                                    },
                                                                                  ),
                                                                                )
                                                                              : w ===
                                                                                    "/curriculum" ||
                                                                                  w.startsWith(
                                                                                    "/curriculum/",
                                                                                  )
                                                                                ? H(
                                                                                    jsxRuntime.jsx(
                                                                                      lw,
                                                                                      {
                                                                                        pathname:
                                                                                          w,
                                                                                        isLoggedIn:
                                                                                          n,
                                                                                        userEmail:
                                                                                          s,
                                                                                      },
                                                                                    ),
                                                                                  )
                                                                                : w ===
                                                                                      "/templates" ||
                                                                                    w.startsWith(
                                                                                      "/templates/",
                                                                                    )
                                                                                  ? H(
                                                                                      <Y9
                                                                                        key={
                                                                                          P ||
                                                                                          "public"
                                                                                        }
                                                                                        pathname={
                                                                                          w
                                                                                        }
                                                                                        isLoggedIn={
                                                                                          n
                                                                                        }
                                                                                        hasMemberAccess={
                                                                                          h
                                                                                        }
                                                                                        onRequestMemberAccess={
                                                                                          B
                                                                                        }
                                                                                        userEmail={
                                                                                          s
                                                                                        }
                                                                                        contentCacheScope={
                                                                                          P
                                                                                        }
                                                                                      />,
                                                                                    )
                                                                                  : H(
                                                                                      <HomePage
                                                                                        pathname={
                                                                                          w
                                                                                        }
                                                                                        isLoggedIn={
                                                                                          n
                                                                                        }
                                                                                        userEmail={
                                                                                          s
                                                                                        }
                                                                                        currentUser={
                                                                                          r
                                                                                        }
                                                                                      />,
                                                                                    );
}
