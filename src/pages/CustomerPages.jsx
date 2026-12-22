import { r as React, j as jsxRuntime } from "../recovered/runtime.js";
import { C as b, I as y } from "../recovered/FooterEngravedTerrain-DzLRD0X5.js";
import { H as k } from "../recovered/HolographicPartnerCard-DJ3obwgb.js";
import {
  b as N,
  T as S,
  c as A,
  I as C,
  S as E,
  r as m,
  aH as w,
  o as I,
  g as T,
} from "../recovered/site.jsx";
const f = "designcode-tidecrest-background-presentation";
function D(t) {
  const a = t?.contentDocument;
  if (!a) return;
  (a.getElementById(f)?.remove(),
    a.querySelectorAll("[data-designcode-background-layer]").forEach((r) => {
      (r.removeAttribute("data-designcode-background-layer"),
        r.removeAttribute("data-designcode-background-fill"));
    }));
  const i = a.querySelector("#gl");
  if (!i) return;
  (i.setAttribute("data-designcode-background-layer", ""),
    i.setAttribute("data-designcode-background-fill", ""),
    a.documentElement.setAttribute(
      "data-designcode-presentation",
      "background",
    ));
  const o = a.createElement("style");
  ((o.id = f),
    (o.textContent = `
    html[data-designcode-presentation="background"],
    html[data-designcode-presentation="background"] body {
      width: 100% !important;
      height: 100% !important;
      min-height: 100% !important;
      overflow: hidden !important;
      background: #000 !important;
    }
    html[data-designcode-presentation="background"] body * {
      visibility: hidden !important;
      pointer-events: none !important;
    }
    html[data-designcode-presentation="background"] [data-designcode-background-layer],
    html[data-designcode-presentation="background"] [data-designcode-background-layer] * {
      visibility: visible !important;
    }
    html[data-designcode-presentation="background"] [data-designcode-background-fill] {
      position: fixed !important;
      inset: 0 !important;
      width: 100vw !important;
      height: 100vh !important;
      max-width: none !important;
      max-height: none !important;
      margin: 0 !important;
      transform: none !important;
    }
  `),
    a.head.appendChild(o),
    t.contentWindow?.requestAnimationFrame(() => {
      t.contentWindow?.dispatchEvent(new Event("resize"));
    }));
}
function R() {
  const t = React.useRef(null),
    [a, i] = React.useState(!1);
  return (
    <div
      className="blog-hero-webgl-bg customers-tidecrest-background"
      data-state={a ? "ready" : "loading"}
      aria-hidden="true"
    >
      <iframe
        ref={t}
        className="customers-tidecrest-frame"
        title="Tidecrest ridgeline terrain background"
        src="/landing-pages/tidecrest-hero.html"
        sandbox="allow-downloads allow-forms allow-modals allow-popups allow-same-origin allow-scripts"
        loading="eager"
        tabIndex={-1}
        onLoad={(o) => {
          (D(o.currentTarget), i(!0));
        }}
      />
    </div>
  );
}
const v = "designcode-betawise-globe-presentation";
function W(t) {
  const a = t?.contentDocument;
  if (!a) return !1;
  (a.getElementById(v)?.remove(),
    a.querySelectorAll("[data-designcode-globe-layer]").forEach((r) => {
      (r.removeAttribute("data-designcode-globe-layer"),
        r.removeAttribute("data-designcode-globe-fill"));
    }));
  const i = a.querySelector("#gl");
  if (!i) return !1;
  (i.setAttribute("data-designcode-globe-layer", ""),
    i.setAttribute("data-designcode-globe-fill", ""),
    a.querySelectorAll(".veil").forEach((r) => {
      r.setAttribute("data-designcode-globe-layer", "");
    }),
    a.documentElement.setAttribute("data-designcode-presentation", "globe"));
  const o = a.createElement("style");
  return (
    (o.id = v),
    (o.textContent = `
    html[data-designcode-presentation="globe"],
    html[data-designcode-presentation="globe"] body {
      width: 100% !important;
      height: 100% !important;
      min-height: 100% !important;
      overflow: hidden !important;
      background: #000 !important;
    }
    html[data-designcode-presentation="globe"] body * {
      visibility: hidden !important;
      pointer-events: none !important;
    }
    html[data-designcode-presentation="globe"] [data-designcode-globe-layer],
    html[data-designcode-presentation="globe"] [data-designcode-globe-layer] * {
      visibility: visible !important;
    }
    html[data-designcode-presentation="globe"] [data-designcode-globe-fill] {
      position: fixed !important;
      inset: 0 !important;
      width: 100vw !important;
      height: 100vh !important;
      max-width: none !important;
      max-height: none !important;
      margin: 0 !important;
      transform: none !important;
      pointer-events: auto !important;
      touch-action: pan-y !important;
      cursor: grab !important;
      user-select: none !important;
    }
    html[data-designcode-presentation="globe"] [data-designcode-globe-fill].is-dragging {
      cursor: grabbing !important;
    }
  `),
    a.head.appendChild(o),
    t.contentWindow?.requestAnimationFrame(() => {
      const r = t.contentWindow?.__betawise;
      if (r?.set && r?.rebuild && r?.resize) {
        const c = t.clientWidth > 760;
        (r.set({
          SPACING: c ? 0.0048 : 0.0054,
          MERIDIANS: c ? 512 : 448,
          PT_LAND: c ? 1.72 : 1.62,
          PT_SEA: c ? 0.92 : 0.88,
          STAR_PX: c ? 1.34 : 1.24,
          BLOOM: 0.18,
          BLOOM_THRESH: 0.82,
        }),
          r.rebuild(),
          r.resize());
      }
      t.contentWindow?.dispatchEvent(new Event("resize"));
    }),
    !0
  );
}
function L({ selectedCity: t = null }) {
  const a = React.useRef(null),
    i = React.useRef(null),
    [o, r] = React.useState(() => typeof IntersectionObserver > "u"),
    [c, s] = React.useState(() => typeof document > "u" || !document.hidden),
    [d, p] = React.useState(!1);
  (React.useEffect(() => {
    const l = a.current;
    if (!l || typeof IntersectionObserver > "u") return;
    const g = new IntersectionObserver(
      ([j]) => {
        const h = j?.isIntersecting ?? !0;
        (r(h), h || p(!1));
      },
      {
        rootMargin: "240px",
      },
    );
    return (g.observe(l), () => g.disconnect());
  }, []),
    React.useEffect(() => {
      if (typeof document > "u") return;
      const l = () => {
        const g = !document.hidden;
        (s(g), g || p(!1));
      };
      return (
        document.addEventListener("visibilitychange", l),
        () => document.removeEventListener("visibilitychange", l)
      );
    }, []),
    React.useEffect(() => {
      if (!d || !t) return;
      const l = window.requestAnimationFrame(() => {
        i.current?.contentWindow?.__betawise?.focusCity?.(
          t.longitude,
          t.latitude,
        );
      });
      return () => window.cancelAnimationFrame(l);
    }, [d, t]));
  const u = o && c;
  return (
    <div
      ref={a}
      className="customers-workshop-globe"
      data-state={u ? (d ? "ready" : "loading") : "paused"}
      aria-hidden="true"
    >
      <div className="customers-workshop-globe-fallback" />
      {u ? (
        <iframe
          ref={i}
          className="customers-workshop-globe-frame"
          title="Interactive DesignCode workshop cities globe"
          src={"/landing-pages/betawise.html?t=6&interactive=1"}
          sandbox="allow-same-origin allow-scripts"
          loading="eager"
          tabIndex={-1}
          onLoad={(l) => p(W(l.currentTarget))}
        />
      ) : null}
    </div>
  );
}
const P = [
    {
      value: "120,000+",
      label: "Students and customers",
      detail:
        "Builders learning design, code, and practical product craft with DesignCode.",
      illustration: "/images/customers/proof/variants/community-320w.webp",
      illustrationSrcSet:
        "/images/customers/proof/variants/community-320w.webp 320w, /images/customers/proof/variants/community-800w.webp 800w",
    },
    {
      value: "300+",
      label: "Hours of training",
      detail:
        "Lessons, walkthroughs, and practical projects across design, code, and AI.",
      illustration: "/images/customers/proof/variants/training-hours-320w.webp",
      illustrationSrcSet:
        "/images/customers/proof/variants/training-hours-320w.webp 320w, /images/customers/proof/variants/training-hours-800w.webp 800w",
    },
    {
      value: "10",
      label: "Years of DesignCode",
      detail:
        "A decade of teaching people to turn interface ideas into products they can ship.",
      illustration: "/images/customers/proof/variants/ten-years-320w.webp",
      illustrationSrcSet:
        "/images/customers/proof/variants/ten-years-320w.webp 320w, /images/customers/proof/variants/ten-years-800w.webp 800w",
    },
    {
      value: "12",
      label: "Workshop cities",
      detail: "In-person learning across Asia, Europe, and the United States.",
      illustration:
        "/images/customers/proof/variants/workshop-cities-320w.webp",
      illustrationSrcSet:
        "/images/customers/proof/variants/workshop-cities-320w.webp 320w, /images/customers/proof/variants/workshop-cities-800w.webp 800w",
    },
  ],
  _ = [
    {
      name: "Figma",
      icon: "simple-icons:figma",
      image: "/images/customers/partners/variants/figma-retro-dark-800w.webp",
      description:
        "Courses on interface design, prototyping, design systems, and practical product craft.",
    },
    {
      name: "Framer",
      icon: "simple-icons:framer",
      image: "/images/customers/partners/variants/framer-gatsby-dark-800w.webp",
      description:
        "Courses on responsive websites, interaction, visual systems, and publishing with Framer.",
    },
    {
      name: "Webflow",
      icon: "simple-icons:webflow",
      image:
        "/images/customers/partners/variants/webflow-vector-console-dark-800w.webp",
      description:
        "Courses on designing, building, and shipping production-ready websites with Webflow.",
    },
    {
      name: "Wix",
      logoSrc: "/images/customers/partners/logos/wix.svg",
      image:
        "/images/customers/partners/variants/wix-32bit-console-dark-800w.webp",
      description:
        "Courses exploring visual web creation, responsive layouts, and polished digital experiences.",
    },
    {
      name: "Mobbin",
      logoSrc: "/images/customers/partners/logos/mobbin.svg",
      image:
        "/images/customers/partners/variants/mobbin-windows95-dark-800w.webp",
      description:
        "Courses connecting reference-driven research and proven mobile patterns to better product design.",
    },
    {
      name: "Apple",
      icon: "simple-icons:apple",
      image:
        "/images/customers/partners/variants/apple-macintosh-dark-800w.webp",
      description:
        "An in-person workshop focused on design, prototyping, and turning ideas into working experiences.",
    },
    {
      name: "OpenAI",
      icon: "simple-icons:openai",
      image:
        "/images/customers/partners/variants/openai-skeuomorphic-dark-800w.webp",
      description:
        "A partnership exploring practical AI workflows for designers, developers, and product builders.",
    },
    {
      name: "Postmates",
      logoSrc: "/images/customers/partners/logos/postmates.svg",
      image:
        "/images/customers/partners/variants/postmates-courier-arcade-dark-800w.webp",
      description:
        "An in-person workshop with the Postmates team for designers and product builders.",
    },
    {
      name: "Sketch",
      logoSrc: "/images/customers/partners/logos/sketch.svg",
      image:
        "/images/customers/partners/variants/sketch-amber-vector-dark-800w.webp",
      description:
        "Workshops and courses with Sketch for interface design, prototyping, and practical product workflows.",
    },
  ],
  x = [
    {
      name: "Tokyo",
      longitude: 139.6917,
      latitude: 35.6895,
    },
    {
      name: "Singapore",
      longitude: 103.8198,
      latitude: 1.3521,
    },
    {
      name: "Shanghai",
      longitude: 121.4737,
      latitude: 31.2304,
    },
    {
      name: "Hangzhou",
      longitude: 120.1551,
      latitude: 30.2741,
    },
    {
      name: "Hamburg",
      longitude: 9.9937,
      latitude: 53.5511,
    },
    {
      name: "Paris",
      longitude: 2.3522,
      latitude: 48.8566,
    },
    {
      name: "London",
      longitude: -0.1276,
      latitude: 51.5072,
    },
    {
      name: "San Francisco",
      longitude: -122.4194,
      latitude: 37.7749,
    },
    {
      name: "Los Angeles",
      longitude: -118.2437,
      latitude: 34.0522,
    },
    {
      name: "Washington",
      longitude: -77.0369,
      latitude: 38.9072,
    },
    {
      name: "Budapest",
      longitude: 19.0402,
      latitude: 47.4979,
    },
    {
      name: "Berlin",
      longitude: 13.405,
      latitude: 52.52,
    },
  ];
function O({ partner: t }) {
  return (
    <span
      className="customer-partner-logo"
      role="img"
      aria-label={`${t.name} logo`}
    >
      {t.logoSrc ? (
        <img src={t.logoSrc} alt="" width="40" height="40" />
      ) : (
        jsxRuntime.jsx(y, {
          icon: t.icon,
          width: 40,
          height: 40,
          "aria-hidden": "true",
        })
      )}
    </span>
  );
}
function M({
  pathname: t = "/customers",
  isLoggedIn: a = !1,
  userEmail: i = "",
}) {
  const o = React.useRef(null),
    [r, c] = React.useState(x[0]);
  return (
    N(
      o,
      ".spotlight-card, .article-card, .customer-proof-card, .customer-partner-card, .workshop-city",
      S,
    ),
    React.useEffect(() => {
      A(t);
    }, [t]),
    (
      <div ref={o} className="page blog-page articles-page customers-page">
        <div className="app-shell">
          <div className="background-grid" />
          <C />
          <E pathname={t} isLoggedIn={a} userEmail={i} subNavKey="customers" />
          <main id="top">
            <section className="included-pricing-section page-heading-section articles-hero-section customers-hero-section">
              <R />
              <div
                className="pricing-intro section-title centered animate-on-scroll word-stagger-container"
                style={{
                  animationDelay: "0.1s",
                }}
              >
                <p className="pricing-pill brand-case">
                  {"DesignCode Customers"}
                </p>
                <h1>
                  <span className="word-stagger">
                    {m("What our customers", "customers-heading-title-1")}
                  </span>
                  <span className="pricing-headline-break word-stagger">
                    {m("built next.", "customers-heading-title-2")}
                  </span>
                </h1>
                <p className="pricing-intro-note" data-reveal={!0}>
                  {
                    "How DesignCode customers turned new skills into products, careers, and companies of their own."
                  }
                </p>
              </div>
            </section>
            <section
              id="stories"
              className="blog-section articles-feature-section customers-stories-section"
              aria-labelledby="customer-stories-heading"
            >
              <div
                className="article-section-heading section-title centered animate-on-scroll word-stagger-container"
                style={{
                  animationDelay: "0.08s",
                }}
              >
                <p className="pricing-pill">{"Customer stories"}</p>
                <h2 id="customer-stories-heading">
                  <span className="word-stagger">
                    {m(
                      "Built from what they learned.",
                      "customers-stories-title",
                    )}
                  </span>
                </h2>
                <p data-reveal={!0}>
                  {
                    "Long-form stories from designers and developers who turned learning into shipped work."
                  }
                </p>
              </div>
              {w.length > 0 ? (
                <div className="articles-grid customers-stories-grid">
                  {w.map((s, d) => (
                    <div
                      key={s.slug}
                      className="customer-story-card-shell"
                      data-story={s.slug}
                    >
                      <I
                        article={s}
                        index={d}
                        ctaLabel="Read story"
                        useCatalogSurface={!0}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <article className="spotlight-card curriculum-empty-state blog-empty-state">
                  <p className="pricing-pill">{"Stories in progress"}</p>
                  <h3>{"Customer stories are being prepared."}</h3>
                  <p>
                    {
                      "Come back soon for conversations with DesignCode builders."
                    }
                  </p>
                </article>
              )}
            </section>
            <section
              id="partners"
              className="blog-section customer-partners-section"
              aria-labelledby="customer-partners-heading"
            >
              <div className="customers-section-shell">
                <div className="customer-partners-heading section-title centered animate-on-scroll word-stagger-container">
                  <p className="pricing-pill">{"Partners across the years"}</p>
                  <h2 id="customer-partners-heading">
                    <span className="word-stagger">
                      {m(
                        "Courses, workshops, and shared experiments.",
                        "customers-partners-title",
                      )}
                    </span>
                  </h2>
                  <p data-reveal={!0}>
                    {
                      "Collaborations with teams that changed how designers learn, make, and ship."
                    }
                  </p>
                </div>
                <div className="customer-partners-grid">
                  {_.map((s, d) => (
                    <article
                      key={s.name}
                      className="customer-partner-card animate-on-scroll"
                      style={{
                        animationDelay: `${0.06 + (d % 3) * 0.06}s`,
                      }}
                    >
                      {jsxRuntime.jsx(k, {
                        brand: s.name,
                        imageSrc: s.image,
                      })}
                      <div className="customer-partner-card-body">
                        <div className="customer-partner-card-heading">
                          <O partner={s} />
                          <div>
                            <h3>{s.name}</h3>
                          </div>
                        </div>
                        <p className="customer-partner-card-description">
                          {s.description}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
            <section
              className="blog-section customer-proof-section"
              aria-labelledby="customer-proof-heading"
            >
              <div className="customers-section-shell">
                <div className="customer-proof-heading animate-on-scroll word-stagger-container">
                  <p className="pricing-pill">{"DesignCode by the numbers"}</p>
                  <h2 id="customer-proof-heading">
                    <span className="word-stagger">
                      {m(
                        "A learning community with reach.",
                        "customers-proof-title",
                      )}
                    </span>
                  </h2>
                  <p data-reveal={!0}>
                    {
                      "People, customer outcomes, long-running collaborations, and workshops around the world."
                    }
                  </p>
                </div>
                <div className="customer-proof-grid">
                  {P.map((s, d) => (
                    <article
                      key={s.label}
                      className="spotlight-card customer-proof-card animate-on-scroll"
                      style={{
                        animationDelay: `${0.08 + d * 0.06}s`,
                      }}
                    >
                      {jsxRuntime.jsx(b, {})}
                      <span
                        className="customer-proof-card-glow"
                        aria-hidden="true"
                      />
                      <img
                        className="customer-proof-card-illustration"
                        src={s.illustration}
                        srcSet={s.illustrationSrcSet}
                        sizes="(max-width: 760px) 152px, 160px"
                        width="800"
                        height="800"
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                      />
                      <strong>{s.value}</strong>
                      <h3>{s.label}</h3>
                      <p>{s.detail}</p>
                    </article>
                  ))}
                </div>
              </div>
            </section>
            <section
              id="workshops"
              className="blog-section customer-workshops-section"
              aria-labelledby="customer-workshops-heading"
            >
              <L selectedCity={r} />
              <div
                className="customer-workshop-city-backdrop"
                aria-hidden="true"
              >
                <span key={r.name}>{r.name}</span>
              </div>
              <div className="customers-section-shell customer-workshops-content">
                <div className="customer-workshops-heading animate-on-scroll word-stagger-container">
                  <p className="pricing-pill">{"Workshop map"}</p>
                  <h2 id="customer-workshops-heading">
                    <span className="word-stagger">
                      {m(
                        "DesignCode, taught in the room.",
                        "customers-workshops-title",
                      )}
                    </span>
                  </h2>
                  <p data-reveal={!0}>
                    {
                      "Workshops across Asia, Europe, and the United States—connected through one shared practice of making."
                    }
                  </p>
                </div>
                <aside
                  className="spotlight-card pricing-card is-featured customer-workshop-cities animate-on-scroll"
                  aria-label="DesignCode workshop cities"
                >
                  {jsxRuntime.jsx(b, {})}
                  <div className="customer-workshop-cities-header">
                    <strong>{"12"}</strong>
                    <span>{"Cities · drag globe"}</span>
                  </div>
                  <ul>
                    {x.map((s, d) => (
                      <li
                        key={s.name}
                        className={`workshop-city${r.name === s.name ? " is-selected" : ""}`}
                      >
                        <button
                          type="button"
                          aria-pressed={r.name === s.name}
                          onClick={() => c(s)}
                          onFocus={() => c(s)}
                          onMouseEnter={() => c(s)}
                        >
                          <span>{String(d + 1).padStart(2, "0")}</span>
                          <strong>{s.name}</strong>
                        </button>
                      </li>
                    ))}
                  </ul>
                </aside>
              </div>
            </section>
            <T />
          </main>
        </div>
      </div>
    )
  );
}
export { M as CustomersPage };
