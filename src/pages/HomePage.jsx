import React from "react";
import SiteFooter from "../components/SiteFooter.jsx";
import SiteHeader from "../components/SiteHeader.jsx";
import { I as Icon } from "../recovered/FooterEngravedTerrain-DzLRD0X5.js";
import * as jsxRuntime from "@site/jsx-runtime";
import {
  $source_Cs as useSpotlightTargets,
  $source_DV as DV,
  $source_Eh as Eh,
  $source_FV as FV,
  $source_HL as HL,
  $source_Kx as HeroBeam,
  $source_LV as LV,
  $source_Le as Le,
  $source_Lh as renderHeroLetters,
  $source_NV as NV,
  $source_Ot as requestLogin,
  $source_Pk as Pk,
  $source_QV as QV,
  $source_Qe as renderStaggeredWords,
  $source_Qw as Qw,
  $source_RV as RV,
  $source_UB as UB,
  $source_VV as VV,
  $source_X5 as TerminalSection,
  $source_XV as XV,
  $source_Xw as Xw,
  $source_YS as TestimonialsSection,
  $source__l as heroWords,
  $source_aa as packageSlides,
  $source_bB as loadGsap,
  $source_bs as ShineButton,
  $source_dG as dG,
  $source_eY as CourseGrid,
  $source_f5 as CalendarGrid,
  $source_g5 as useWeeklyCalendar,
  $source_gB as CourseShader,
  $source_hG as ToolsTicker,
  $source_ic as templateHeadlines,
  $source_jf as LaunchButton,
  $source_mB as preloadHomeEffects,
  $source_nt as getPricing,
  $source_oC as OfferCountdown,
  $source_pg as HeroSocialProof,
  $source_qs as ScrollPhysics,
  $source_t5 as useCourseCatalog,
  $source_tS as tS,
  $source_vg as PricingSection,
  $source_vs as isSaleActive,
  $source_wg as ProductPassSection,
  $source_yB as StackShowcase,
  $source_zB as zB,
} from "../recovered/site.jsx";
export default function HomePage({
  pathname = "/",
  isLoggedIn = false,
  userEmail = "",
  currentUser = null,
}) {
  const pageRef = React.useRef(null),
    heroTitleRef = React.useRef(null),
    templatesSectionRef = React.useRef(null),
    hasAnimatedHeroTitle = React.useRef(false),
    [heroWordIndex, setHeroWordIndex] = React.useState(0),
    [packageSlideIndex, setPackageSlideIndex] = React.useState(VV),
    [activeTemplateIndex, setActiveTemplateIndex] = React.useState(0),
    {
      calendarWindowLabel: calendarWindowLabel,
      calendarCells: calendarCells,
      todayDateKey: todayDateKey,
      calendarEventsByDate: calendarEventsByDate,
      isViewingCurrentWeek: isViewingCurrentWeek,
      onWeekChange: onWeekChange,
      onToday: onToday,
    } = useWeeklyCalendar(),
    catalog = useCourseCatalog(),
    featuredCourses = zB(catalog.courses),
    authorProfiles = tS(featuredCourses),
    courseCount =
      catalog.status === Le.ready && catalog.courses.length > 0
        ? catalog.courses.length
        : 0,
    browseCoursesLabel = courseCount
      ? `Browse all ${courseCount} ${courseCount === 1 ? "course" : "courses"}`
      : "Browse all courses";
  useSpotlightTargets(
    pageRef,
    ".spotlight-card:not(.pricing-card), .founder-border-flash, .founder-company-track strong",
    dG,
  );
  React.useEffect(() => {
    const j = () => {
      preloadHomeEffects().catch(() => {});
    };
    if (typeof window.requestIdleCallback == "function") {
      const F = window.requestIdleCallback(j, {
        timeout: 2600,
      });
      return () => window.cancelIdleCallback?.(F);
    }
    const N = window.setTimeout(j, 1400);
    return () => window.clearTimeout(N);
  }, []);
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const N = window.setInterval(() => {
      const F = document.querySelector(".hero-section");
      (F && F.classList.contains("is-offscreen")) ||
        setHeroWordIndex((S) => (S + 1) % heroWords.length);
    }, 2200);
    return () => window.clearInterval(N);
  }, []);
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const N = () => {
      const M = document.querySelector(".hero-section");
      (M && M.classList.contains("is-offscreen")) ||
        setPackageSlideIndex((D) => (D + 1) % packageSlides.length);
    };
    let F = 0;
    const S = window.setTimeout(() => {
      N();
      F = window.setInterval(N, Qw);
    }, XV);
    return () => {
      window.clearTimeout(S);
      F && window.clearInterval(F);
    };
  }, []);
  React.useLayoutEffect(() => {
    const j = heroTitleRef.current;
    if (!j || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let F = false,
      S = () => {};
    loadGsap()
      .then((M) => {
        if (F) return;
        const D = hasAnimatedHeroTitle.current
          ? []
          : Array.from(j.querySelectorAll(".hero-static-word .hero-letter"));
        hasAnimatedHeroTitle.current ||
          (M.fromTo(
            D,
            {
              autoAlpha: 0,
              yPercent: 118,
              rotateX: -78,
              filter: "blur(5px)",
            },
            {
              autoAlpha: 1,
              yPercent: 0,
              rotateX: 0,
              filter: "blur(0px)",
              duration: 0.66,
              ease: "power3.out",
              stagger: 0.032,
              clearProps: "transform,opacity,filter",
              overwrite: "auto",
            },
          ),
          (hasAnimatedHeroTitle.current = true));
        const R = Array.from(
          j.querySelectorAll(".hero-rotator-word .hero-letter"),
        );
        M.fromTo(
          R,
          {
            autoAlpha: 0,
            yPercent: 125,
            rotateX: -84,
            filter: "blur(6px)",
          },
          {
            autoAlpha: 1,
            yPercent: 0,
            rotateX: 0,
            filter: "blur(0px)",
            duration: 0.54,
            ease: "power3.out",
            stagger: 0.026,
            overwrite: "auto",
          },
        );
        S = () => {
          M.killTweensOf(D);
          M.killTweensOf(R);
        };
      })
      .catch((M) => {});
    return () => {
      F = true;
      S();
    };
  }, [heroWordIndex]);
  React.useEffect(() => {
    const j = Array.from(
      document.querySelectorAll("main > section, main > footer.footer"),
    );
    if (!j.length) return;
    const N = new IntersectionObserver(
      (F) => {
        F.forEach((S) => {
          S.target.classList.toggle("is-offscreen", !S.isIntersecting);
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -2% 0px",
      },
    );
    j.forEach((F) => N.observe(F));
    return () => N.disconnect();
  }, []);
  React.useEffect(() => {
    const j = templatesSectionRef.current;
    if (!j || typeof window > "u") return;
    const N = window.matchMedia("(prefers-reduced-motion: reduce)");
    let F = 0;
    const S = () => {
        if (((F = 0), N.matches)) {
          j.style.setProperty("--templates-progress", "0");
          setActiveTemplateIndex(0);
          return;
        }
        const D = j.getBoundingClientRect(),
          R = window.innerHeight || document.documentElement.clientHeight || 1,
          O = Math.max(D.height - R, 1),
          _ = Math.min(1, Math.max(0, -D.top / O)),
          L = Math.min(
            templateHeadlines.length - 1,
            Math.floor(_ * templateHeadlines.length),
          );
        j.style.setProperty("--templates-progress", _.toFixed(4));
        setActiveTemplateIndex((W) => (W === L ? W : L));
      },
      M = () => {
        F || (F = window.requestAnimationFrame(S));
      };
    S();
    window.addEventListener("scroll", M, {
      passive: true,
    });
    window.addEventListener("resize", M);
    N.addEventListener?.("change", M);
    return () => {
      F && window.cancelAnimationFrame(F);
      window.removeEventListener("scroll", M);
      window.removeEventListener("resize", M);
      N.removeEventListener?.("change", M);
    };
  }, []);
  const getPackageSlideOffset = (j) => {
    const N = packageSlides.length;
    let F = j - packageSlideIndex;
    F > N / 2 && (F -= N);
    F < -N / 2 && (F += N);
    return F;
  };
  return (
    <div ref={pageRef} className="page home-page">
      <HeroBeam />
      <div className="app-shell">
        <div className="background-grid" />
        {jsxRuntime.jsx(ScrollPhysics, {
          enabled: true,
        })}
        <SiteHeader
          pathname={pathname}
          isLoggedIn={isLoggedIn}
          userEmail={userEmail}
          subNavKey="home"
        />
        <main id="top">
          <section className="hero-section home-hero">
            <div className="hero-copy">
              <a
                className="eyebrow eyebrow-link animate-on-scroll"
                style={{
                  animationDelay: "0.1s",
                }}
                href="/product-pass"
              >
                <span className="dot" />
                {"New: Product Pass"}
              </a>
              <h1
                className="hero-title animate-on-scroll"
                style={{
                  animationDelay: "0.2s",
                }}
                ref={heroTitleRef}
                aria-label={`Prompt better ${heroWords[heroWordIndex]}. Avoid AI slops.`}
              >
                <span className="title-muted hero-title-line hero-title-line-primary">
                  <span className="hero-static-word" aria-label="Prompt">
                    {renderHeroLetters("Prompt", "hero-title-prompt")}
                  </span>
                  <span className="hero-static-word" aria-label="better">
                    {renderHeroLetters("better", "hero-title-better")}
                  </span>
                </span>
                <span className="title-muted hero-title-line hero-title-line-primary hero-title-line-rotating">
                  <span
                    className="hero-rotator"
                    aria-live="polite"
                    aria-atomic="true"
                  >
                    <span
                      key={`hero-word-${heroWordIndex}`}
                      className="hero-rotator-word"
                      aria-label={heroWords[heroWordIndex]}
                    >
                      {renderHeroLetters(
                        heroWords[heroWordIndex],
                        `hero-word-${heroWordIndex}`,
                      )}
                    </span>
                  </span>
                </span>
                <span className="title-muted hero-title-line hero-title-line-secondary hero-title-line-claim">
                  {"Avoid AI slops."}
                </span>
              </h1>
              <p
                className="hero-subtitle animate-on-scroll"
                style={{
                  animationDelay: "0.3s",
                }}
              >
                {
                  "Get 300+ hours of training with templates, prompts, source code, downloadable videos, and AI chat for polished user interfaces and launch-ready apps."
                }
              </p>
              {jsxRuntime.jsx(HeroSocialProof, {
                animationDelay: "0.4s",
              })}
              <div
                className="hero-actions animate-on-scroll"
                style={{
                  animationDelay: "0.46s",
                }}
              >
                <div className="hero-primary-offer">
                  {jsxRuntime.jsxs(LaunchButton, {
                    href: "/pricing",
                    children: [
                      "Enroll for ",
                      getPricing().lifetime,
                      " lifetime",
                    ],
                  })}
                  <span className="hero-primary-note">{"or $99/month"}</span>
                </div>
              </div>
            </div>
            <aside
              className="hero-side animate-on-scroll"
              style={{
                animationDelay: "0.5s",
              }}
            >
              <div className="stat-block stat-block-offer">
                <span className="stat-label">
                  {jsxRuntime.jsx(Icon, {
                    icon: "mdi:account-plus",
                    width: 14,
                    height: 14,
                    className: "stat-label-icon",
                    "aria-hidden": "true",
                  })}
                  <span>
                    {isSaleActive() ? "Black Friday" : "Lifetime offer"}
                  </span>
                </span>
                {isSaleActive() && jsxRuntime.jsx(OfferCountdown, {})}
                <p className="offer-price">
                  <s>
                    {getPricing().priorLifetime}
                    {" regular"}
                  </s>
                  <strong>
                    {getPricing().lifetime}
                    {" lifetime"}
                  </strong>
                </p>
              </div>
              <div className="stat-block stat-block-holodex">
                <span className="stat-label">
                  {jsxRuntime.jsx(Icon, {
                    icon: "mdi:view-carousel-outline",
                    width: 14,
                    height: 14,
                    className: "stat-label-icon",
                    "aria-hidden": "true",
                  })}
                  <span>{"Included in package"}</span>
                </span>
                <div className="holodex-stage">
                  <span
                    key={packageSlideIndex}
                    className="holodex-rails"
                    style={{
                      "--rail-cycle": `${Qw}ms`,
                    }}
                    aria-hidden="true"
                  >
                    {QV.map((j) => (
                      <span
                        key={`holodex-rail-${j.row}`}
                        className={`holodex-rail${j.row === 0 ? " is-focus" : ""}`}
                        style={{
                          "--rail-row": `${j.row}`,
                          "--rail-scale": `${j.scale}`,
                          "--rail-step": `${Math.abs(j.row)}`,
                        }}
                      />
                    ))}
                  </span>
                  <div
                    className="holodex-viewport"
                    role="list"
                    aria-label="Included in package"
                  >
                    <div className="holodex-track">
                      {packageSlides.map((j, N) => {
                        const F = getPackageSlideOffset(N),
                          S = Math.abs(F);
                        if (S > 3) return null;
                        const M =
                            S < 0.5
                              ? "is-center"
                              : S < 1.5
                                ? "is-near"
                                : S < 2.5
                                  ? "is-far"
                                  : "is-edge",
                          D = M === "is-center",
                          R = String(j).split(/\s+/).filter(Boolean);
                        return (
                          <p
                            key={`holodex-${N}-${j}`}
                            className={`holodex-item ${M}`}
                            style={{
                              "--holodex-offset": `${F}`,
                            }}
                            role="listitem"
                          >
                            <span
                              key={D ? "focus" : "idle"}
                              className="holodex-words"
                            >
                              {R.map((O, _) => (
                                <React.Fragment key={`${O}-${_}`}>
                                  {_ > 0 ? " " : null}
                                  <span
                                    className="holodex-word"
                                    style={{
                                      "--holodex-word-index": `${_}`,
                                    }}
                                  >
                                    {O}
                                  </span>
                                </React.Fragment>
                              ))}
                            </span>
                          </p>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </section>
          {jsxRuntime.jsx(ToolsTicker, {})}
          <TestimonialsSection material={true} flat={true} />
          <section id="curriculum" className="features-section">
            <div className="home-courses-shader-layer" aria-hidden="true">
              {jsxRuntime.jsx(CourseShader, {})}
            </div>
            <header
              className="features-intro animate-on-scroll word-stagger-container"
              style={{
                animationDelay: "0.12s",
              }}
            >
              <h2
                className="features-title"
                aria-label="Master the right skills to be ahead."
              >
                <span
                  className="features-title-line word-stagger"
                  aria-hidden="true"
                >
                  {renderStaggeredWords(
                    "Master the right skills",
                    "home-courses-title-main",
                  )}
                </span>
                <span
                  className="features-title-line word-stagger"
                  aria-hidden="true"
                >
                  {renderStaggeredWords(
                    "to be ahead.",
                    "home-courses-title-tail",
                  )}
                </span>
              </h2>
            </header>
            {jsxRuntime.jsx(CourseGrid, {
              courses: featuredCourses,
              authorProfiles: authorProfiles,
            })}
            <div
              className="features-browse-row animate-on-scroll"
              style={{
                animationDelay: "0.62s",
              }}
            >
              {jsxRuntime.jsx(ShineButton, {
                as: "a",
                href: "/courses",
                size: "sm",
                radius: 7,
                lineColor: "#ffffff",
                baseColor: "#675353",
                intensity: 1.15,
                shineSize: 10,
                shineFade: 42,
                thickness: 0.9,
                speed: 0.3,
                proximity: 180,
                autoAnimate: true,
                className: "nav-cta home-course-browse",
                children: browseCoursesLabel,
              })}
            </div>
          </section>
          <section
            id="templates"
            ref={templatesSectionRef}
            className="templates-section"
            aria-labelledby="templates-scroll-title"
          >
            <div className="templates-sticky-stage">
              <div
                className="templates-scroll-copy animate-on-scroll"
                style={{
                  animationDelay: "0.2s",
                }}
              >
                <h2
                  id="templates-scroll-title"
                  className="templates-scroll-heading"
                  aria-label={UB}
                >
                  {templateHeadlines.map((j, N) => (
                    <span
                      key={`templates-scroll-sentence-${N}`}
                      className={`templates-scroll-sentence ${N === activeTemplateIndex ? "is-active" : ""}`}
                      aria-hidden="true"
                    >
                      {Pk(j).map((F, S) => (
                        <React.Fragment key={`templates-scroll-word-${N}-${S}`}>
                          {S > 0 ? " " : null}
                          <span
                            className="templates-scroll-word"
                            style={{
                              "--word-index": S,
                            }}
                          >
                            {F}
                          </span>
                        </React.Fragment>
                      ))}
                    </span>
                  ))}
                </h2>
              </div>
              {jsxRuntime.jsx(StackShowcase, {})}
            </div>
          </section>
          <TerminalSection id="terminal" />
          <section id="calendar" className="calendar-section calendar-surface">
            <div
              className="section-title centered animate-on-scroll word-stagger-container"
              style={{
                animationDelay: "0.2s",
              }}
            >
              <h2>
                <span className="word-stagger">
                  {renderStaggeredWords(
                    "Weekly live sessions",
                    "calendar-title-main",
                  )}
                </span>{" "}
                <span className="word-stagger">
                  {renderStaggeredWords(
                    "for the cohort.",
                    "calendar-title-accent",
                  )}
                </span>
              </h2>
            </div>
            {jsxRuntime.jsx(CalendarGrid, {
              windowLabel: calendarWindowLabel,
              calendarCells: calendarCells,
              todayDateKey: todayDateKey,
              calendarEventsByDate: calendarEventsByDate,
              isViewingCurrentWeek: isViewingCurrentWeek,
              onWeekChange: onWeekChange,
              onToday: onToday,
              animationDelay: "0.26s",
            })}
          </section>
          {jsxRuntime.jsx(ProductPassSection, {
            id: "product-pass",
            isLoggedIn: isLoggedIn,
            onRequestLogin: () => requestLogin(pathname),
          })}
          {jsxRuntime.jsx(PricingSection, {
            pathname: pathname,
            currentUser: currentUser,
            variant: "home",
          })}
          <section id="story" className="founder-section">
            <div
              className="section-title centered founder-intro animate-on-scroll word-stagger-container"
              style={{
                animationDelay: "0.12s",
              }}
            >
              <p className="pricing-pill" data-reveal={true}>
                {"About the founder"}
              </p>
              <h2>
                <span className="word-stagger is-random-reveal">
                  {renderStaggeredWords("Meng To", "founder-title-name")}
                </span>{" "}
                <span className="word-stagger is-random-reveal">
                  {renderStaggeredWords(
                    "builds and teaches for the AI era",
                    "founder-title-main",
                  )}
                </span>
              </h2>
            </div>
            <div className="founder-layout founder-border-flash">
              <aside
                className="founder-portrait-panel founder-border-flash animate-on-scroll"
                style={{
                  animationDelay: "0.18s",
                }}
              >
                <p className="founder-portrait-label" data-reveal={true}>
                  {"Founder"}
                </p>
                <div
                  className="founder-portrait-frame founder-border-flash"
                  data-reveal={true}
                >
                  <HL className="founder-portrait-ascii" />
                  <div className="founder-portrait-grid" aria-hidden="true" />
                  <div className="founder-portrait-scan" aria-hidden="true" />
                </div>
                <div className="founder-portrait-caption" data-reveal={true}>
                  <span>{"Designer"}</span>
                  <span>{"Developer"}</span>
                  <span>{"AI Workflow Founder"}</span>
                </div>
                <div className="founder-products" data-reveal={true}>
                  <span className="founder-strip-label">{"Vibe coded"}</span>
                  {RV.map((j) => (
                    <a
                      key={j.key}
                      className="founder-product-link founder-border-flash"
                      href={j.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${j.name} site`}
                    >
                      <LV product={j} />
                      <span
                        className={j.name === "DesignCode" ? "brand-case" : ""}
                      >
                        {j.name}
                      </span>
                    </a>
                  ))}
                </div>
                <div
                  className="founder-companies"
                  data-reveal={true}
                  aria-label="Companies Meng has worked with"
                >
                  <span className="founder-strip-label">{"Worked with"}</span>
                  <div
                    className="founder-company-marquee founder-border-flash"
                    aria-hidden="true"
                  >
                    <div className="founder-company-track">
                      {[...Eh, ...Eh].map((j, N) => (
                        <strong key={`${j.name}-${N}`}>
                          {jsxRuntime.jsx(Icon, {
                            icon: j.icon,
                            width: 28,
                            height: 28,
                          })}
                          <span>{j.name}</span>
                        </strong>
                      ))}
                    </div>
                  </div>
                  <span className="sr-only">
                    {Eh.map((j) => j.name).join(", ")}
                  </span>
                </div>
              </aside>
              <div className="founder-copy">
                <article
                  className="spotlight-card founder-manifest animate-on-scroll"
                  style={{
                    animationDelay: "0.28s",
                  }}
                >
                  <p className="founder-manifest-kicker" data-reveal={true}>
                    {"Manifest"}
                  </p>
                  <p className="founder-lead">
                    <span className="word-stagger is-random-reveal">
                      {renderStaggeredWords(Xw.intro, "founder-lead")}
                    </span>
                  </p>
                  <p className="founder-belief">
                    <span className="word-stagger is-random-reveal">
                      {renderStaggeredWords(Xw.manifesto, "founder-belief")}
                    </span>
                  </p>
                  <div className="founder-manifest-lines" data-reveal={true}>
                    {NV.map((j, N) => (
                      <p key={j}>
                        <span>{String(N + 1).padStart(2, "0")}</span>
                        {j}
                      </p>
                    ))}
                  </div>
                  <div
                    className="founder-signature"
                    data-reveal={true}
                    aria-label="Signed by Meng To"
                  >
                    <span className="founder-signature-script">
                      {"Meng To"}
                    </span>
                    <span
                      className="founder-signature-stroke"
                      aria-hidden="true"
                    />
                    <small className="brand-case">
                      {"Founder, DesignCode"}
                    </small>
                  </div>
                </article>
                <section
                  className="founder-stats-block"
                  aria-labelledby="founder-signals-title"
                >
                  <div
                    className="founder-stats-head founder-border-flash animate-on-scroll"
                    style={{
                      animationDelay: "0.32s",
                    }}
                  >
                    <h3 id="founder-signals-title" data-reveal={true}>
                      {"Signals"}
                    </h3>
                  </div>
                  <div className="founder-stats-grid">
                    {FV.map((j, N) => (
                      <article
                        key={j.label}
                        className="spotlight-card founder-stat-card animate-on-scroll"
                        style={{
                          animationDelay: `${0.38 + N * 0.06}s`,
                        }}
                      >
                        <DV value={j.value} />
                        <h3 data-reveal={true}>{j.label}</h3>
                        <p data-reveal={true}>{j.detail}</p>
                      </article>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </section>
          <SiteFooter />
        </main>
      </div>
    </div>
  );
}
