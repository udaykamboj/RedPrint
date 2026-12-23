import React from "react";
import SiteHeader from "../components/SiteHeader.jsx";
import PressFooter from "../press/PressFooter.jsx";
import {
  EditionsSection,
  EditorialProcess,
  PressPassSection,
  ReadingCalendar,
  SubjectCard,
} from "../press/PressSections.jsx";
import {
  latestBooks,
  pressName,
  sampleTestimonialHighlights,
  sampleTestimonials,
  stackPhases,
  subjects,
} from "../press/content.js";
import { I as Icon } from "../recovered/FooterEngravedTerrain-DzLRD0X5.js";
import * as jsxRuntime from "@site/jsx-runtime";
import {
  $source_Cs as useSpotlightTargets,
  $source_DV as AnimatedMetric,
  $source_Kx as HeroBeam,
  $source_LV as FounderProductIcon,
  $source_pg as SubjectSignal,
  $source_Lh as renderHeroLetters,
  $source_Pk as splitWords,
  $source_Qe as renderStaggeredWords,
  $source_QV as holodexRails,
  $source_Qw as holodexCycleMs,
  $source_VV as initialHolodexIndex,
  $source_XV as holodexInitialDelayMs,
  $source_YS as TestimonialsSection,
  $source_bB as loadGsap,
  $source_bs as ShineButton,
  $source_dG as spotlightOptions,
  $source_gB as CourseShader,
  $source_eY as SubjectCarousel,
  $source_hG as ToolsTicker,
  $source_jf as LaunchButton,
  $source_mB as preloadHomeEffects,
  $source_qs as ScrollPhysics,
  $source_yB as StackShowcase,
} from "../recovered/site.jsx";

const pressHeroWords = [
  "curious minds.",
  "bold creators.",
  "AI systems.",
  "real builders.",
  "the next era.",
];

const pressPackageSlides = [
  "The RedPrint Collection",
  "Technical Books",
  "Field Guides",
  "Editorial Essays",
  "Artificial Intelligence",
  "Computer Science",
  "Robotics & Autonomy",
];

const pressTickerLines = [
  {
    text: "Red Print Press publishes across AI, computing, and robotics.",
    mark: "AI, computing, and robotics",
  },
  {
    text: "Built for curious readers studying intelligent systems.",
    mark: "intelligent systems",
  },
];

const pressTickerChips = [
  { label: "AI & Learning", topic: "learning" },
  { label: "Computer Science", topic: "computer-science" },
  { label: "Robotics", topic: "robotics" },
  { label: "Agents", topic: "agents" },
  { label: "Hardware", topic: "hardware" },
  { label: "Emerging Tech", topic: "emerging-tech" },
  { label: "Algorithms", topic: "algorithms" },
  { label: "Systems", topic: "systems" },
];

const bookThemes = [
  { id: "book-hype", label: "Evaluate AI claims", icon: "solar:chat-round-dots-linear", detail: "Separate polished demos from reliable real-world performance by testing edge cases, failure modes, and total workflow time." },
  { id: "book-costs", label: "Map hidden labor & cost", icon: "solar:scale-linear", detail: "Identify the data labeling, human review, oversight, and infrastructure behind systems marketed as fully automated." },
  { id: "book-choices", label: "Make sharper tech choices", icon: "solar:compass-linear", detail: "Weigh AI proposals against simpler, safer alternatives and define clear criteria for adopting—or rejecting—a tool." },
];

const bookTopics = [
  { label: "Language models", icon: "solar:cpu-linear" },
  { label: "Data & labor", icon: "solar:layers-minimalistic-linear" },
  { label: "AI accountability", icon: "solar:checklist-linear" },
  { label: "Workplace automation", icon: "solar:settings-linear" },
  { label: "Policy & ethics", icon: "solar:shield-check-linear" },
  { label: "Public interest", icon: "solar:users-group-rounded-linear" },
];

const bookReadingNotes = [
  "Breaks down how modern language models and automated systems actually work—without treating them as thinking machines.",
  "Uncovers the hidden human labor, training data pipelines, and real operational costs behind products sold as effortless.",
  "Examines where AI hype distorts workplaces, education, media, and public services—and who absorbs the risk when systems fail.",
  "Gives readers a practical vocabulary for challenging sweeping claims and steering technology toward work that genuinely helps people.",
];

function drawCrtCover(canvas, image, columns, accent = false) {
  const cellWidth = 6;
  const cellHeight = 9;
  const rows = Math.round((columns * cellWidth * image.naturalHeight) / (cellHeight * image.naturalWidth));
  const sample = document.createElement("canvas");
  sample.width = columns;
  sample.height = rows;
  const sampler = sample.getContext("2d", { willReadFrequently: true });
  const context = canvas?.getContext("2d");
  if (!sampler || !context) return false;
  sampler.drawImage(image, 0, 0, columns, rows);
  const { data } = sampler.getImageData(0, 0, columns, rows);
  const glyphs = ".:i+*#%@";

  canvas.width = columns * cellWidth;
  canvas.height = rows * cellHeight;
  context.font = "bold 9px monospace";
  context.textAlign = "center";
  context.textBaseline = "middle";
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const index = (row * columns + column) * 4;
      const alpha = data[index + 3] / 255;
      if (alpha < 0.14) continue;
      const [red, green, blue] = [data[index], data[index + 1], data[index + 2]];
      const brightness = (red * 0.299 + green * 0.587 + blue * 0.114) / 255;
      const level = Math.min(glyphs.length - 1, Math.floor(brightness * glyphs.length));
      const x = column * cellWidth;
      const y = row * cellHeight;
      context.globalAlpha = alpha;
      context.fillStyle = brightness > 0.5 ? "#292929" : "#090909";
      context.fillRect(x, y, cellWidth, cellHeight);
      context.fillStyle = accent && red - green > 60 ? "#ff674f" : brightness > 0.5 ? "#f3f2ed" : "#838383";
      context.fillText(glyphs[level], x + cellWidth / 2, y + cellHeight / 2);
    }
  }
  return true;
}

function FeaturedBookCover({ eager = false }) {
  const fineCanvas = React.useRef(null);
  const coarseCanvas = React.useRef(null);
  const motion = React.useRef({ x: 0, y: 0, targetX: 0, targetY: 0, velocityX: 0, velocityY: 0, frame: 0, lastTime: 0 });
  const [pixelated, setPixelated] = React.useState(false);
  const [pixelReady, setPixelReady] = React.useState(false);
  React.useEffect(() => {
    const spot = motion.current;
    return () => cancelAnimationFrame(spot.frame);
  }, []);
  function drawPixelCover(event) {
    const image = event.currentTarget;
    const fineReady = drawCrtCover(fineCanvas.current, image, 184);
    const coarseReady = drawCrtCover(coarseCanvas.current, image, 64, true);
    setPixelReady(fineReady && coarseReady);
  }
  function trackPixelSpot(event) {
    if (event.pointerType === "touch") return;
    const cover = event.currentTarget;
    const bounds = cover.getBoundingClientRect();
    const spot = motion.current;
    spot.targetX = event.clientX - bounds.left;
    spot.targetY = event.clientY - bounds.top;
    const placeSpot = () => {
      cover.style.setProperty("--book-spot-stretch-x", `${Math.min(52, Math.abs(spot.velocityX) * 2.1)}px`);
      cover.style.setProperty("--book-spot-stretch-y", `${Math.min(52, Math.abs(spot.velocityY) * 2.1)}px`);
      cover.style.setProperty("--book-spot-left", `calc(${spot.x}px - var(--book-spot-width) / 2)`);
      cover.style.setProperty("--book-spot-top", `calc(${spot.y}px - var(--book-spot-height) / 2)`);
    };
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (event.type === "pointerenter" || reduceMotion) {
      cancelAnimationFrame(spot.frame);
      spot.frame = 0;
      spot.lastTime = 0;
      spot.x = spot.targetX;
      spot.y = spot.targetY;
      spot.velocityX = 0;
      spot.velocityY = 0;
      placeSpot();
      return;
    }
    if (spot.frame) return;
    function followPointer(time) {
      const step = spot.lastTime ? Math.min((time - spot.lastTime) / (1000 / 60), 2) : 1;
      spot.lastTime = time;
      const dx = spot.targetX - spot.x;
      const dy = spot.targetY - spot.y;
      const damping = Math.pow(0.81, step);
      spot.velocityX = (spot.velocityX + dx * 0.058 * step) * damping;
      spot.velocityY = (spot.velocityY + dy * 0.058 * step) * damping;
      if (Math.hypot(dx, dy, spot.velocityX, spot.velocityY) < 0.35) {
        spot.x = spot.targetX;
        spot.y = spot.targetY;
        spot.velocityX = 0;
        spot.velocityY = 0;
        spot.frame = 0;
        spot.lastTime = 0;
      } else {
        spot.x += spot.velocityX * step;
        spot.y += spot.velocityY * step;
        spot.frame = requestAnimationFrame(followPointer);
      }
      placeSpot();
    }
    spot.frame = requestAnimationFrame(followPointer);
  }
  return (
    <button
      type="button"
      className="founder-portrait-frame founder-border-flash press-book-cover"
      data-reveal
      data-pixel-ready={pixelReady}
      aria-label="Toggle CRT spotlight on The AI Con cover"
      aria-pressed={pixelated}
      onClick={() => setPixelated((value) => !value)}
      onPointerEnter={trackPixelSpot}
      onPointerMove={trackPixelSpot}
    >
      <img src="/images/books/the-ai-con.png" alt="The AI Con book cover" width="515" height="705" loading={eager ? "eager" : "lazy"} onLoad={drawPixelCover} />
      <canvas ref={fineCanvas} className="press-book-crt" aria-hidden="true" />
      <canvas ref={coarseCanvas} className="press-book-crt-spotlight" aria-hidden="true" />
      <span className="founder-portrait-grid" aria-hidden="true" />
      <span className="founder-portrait-scan" aria-hidden="true" />
    </button>
  );
}

const pressStackHeadlines = stackPhases.map((phase) => phase.title);

export default function HomePage({ pathname = "/", isLoggedIn = false, userEmail = "" }) {
  const pageRef = React.useRef(null),
    heroTitleRef = React.useRef(null),
    templatesSectionRef = React.useRef(null),
    hasAnimatedHeroTitle = React.useRef(false),
    [heroWordIndex, setHeroWordIndex] = React.useState(0),
    [packageSlideIndex, setPackageSlideIndex] = React.useState(
      initialHolodexIndex % pressPackageSlides.length,
    ),
    [activeTemplateIndex, setActiveTemplateIndex] = React.useState(0);

  useSpotlightTargets(
    pageRef,
    ".spotlight-card, .founder-border-flash, .founder-company-track strong",
    spotlightOptions,
  );

  React.useEffect(() => {
    const run = () => {
      preloadHomeEffects().catch(() => {});
    };
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(run, { timeout: 2600 });
      return () => window.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(run, 1400);
    return () => window.clearTimeout(id);
  }, []);

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      const hero = document.querySelector(".hero-section");
      (hero && hero.classList.contains("is-offscreen")) ||
        setHeroWordIndex((prev) => (prev + 1) % pressHeroWords.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tick = () => {
      const hero = document.querySelector(".hero-section");
      (hero && hero.classList.contains("is-offscreen")) ||
        setPackageSlideIndex((prev) => (prev + 1) % pressPackageSlides.length);
    };
    let intervalId = 0;
    const timerId = window.setTimeout(() => {
      tick();
      intervalId = window.setInterval(tick, holodexCycleMs);
    }, holodexInitialDelayMs);
    return () => {
      window.clearTimeout(timerId);
      intervalId && window.clearInterval(intervalId);
    };
  }, []);

  React.useLayoutEffect(() => {
    const titleEl = heroTitleRef.current;
    if (
      !titleEl ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    let cancelled = false;
    let cleanup = () => {};
    loadGsap()
      .then((gsap) => {
        if (cancelled) return;
        const staticLetters = hasAnimatedHeroTitle.current
          ? []
          : Array.from(
              titleEl.querySelectorAll(".hero-static-word .hero-letter"),
            );
        if (!hasAnimatedHeroTitle.current) {
          gsap.fromTo(
            staticLetters,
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
          );
          hasAnimatedHeroTitle.current = true;
        }
        const rotatingLetters = Array.from(
          titleEl.querySelectorAll(".hero-rotator-word .hero-letter"),
        );
        gsap.fromTo(
          rotatingLetters,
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
        cleanup = () => {
          gsap.killTweensOf(staticLetters);
          gsap.killTweensOf(rotatingLetters);
        };
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      cleanup();
    };
  }, [heroWordIndex]);

  React.useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll("main > section, main > footer.footer"),
    );
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-offscreen", !entry.isIntersecting);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -2% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    const el = templatesSectionRef.current;
    if (!el || typeof window > "u") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const update = () => {
      raf = 0;
      if (reduced.matches) {
        el.style.setProperty("--templates-progress", "0");
        setActiveTemplateIndex(0);
        return;
      }
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight || 1;
      const dist = Math.max(rect.height - vh, 1);
      const progress = Math.min(1, Math.max(0, -rect.top / dist));
      const idx = Math.min(
        pressStackHeadlines.length - 1,
        Math.floor(progress * pressStackHeadlines.length),
      );
      el.style.setProperty("--templates-progress", progress.toFixed(4));
      setActiveTemplateIndex((prev) => (prev === idx ? prev : idx));
    };
    const onScroll = () => {
      raf || (raf = window.requestAnimationFrame(update));
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    reduced.addEventListener?.("change", onScroll);
    return () => {
      raf && window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reduced.removeEventListener?.("change", onScroll);
    };
  }, []);

  const getPackageSlideOffset = (index) => {
    const total = pressPackageSlides.length;
    let offset = index - packageSlideIndex;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;
    return offset;
  };

  return (
    <div ref={pageRef} className="page home-page press-home-page">
      <HeroBeam />
      <div className="app-shell">
        <div className="background-grid" />
        {jsxRuntime.jsx(ScrollPhysics, { enabled: true })}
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
                style={{ animationDelay: "0.1s" }}
                href="/courses"
              >
                <span className="dot" />
                {"Independent minds. Extraordinary books."}
              </a>
              <h1
                className="hero-title animate-on-scroll"
                style={{ animationDelay: "0.2s" }}
                ref={heroTitleRef}
                aria-label={`Ideas for ${pressHeroWords[heroWordIndex]} Knowledge, bound beautifully.`}
              >
                <span className="title-muted hero-title-line hero-title-line-primary">
                  <span className="hero-static-word" aria-label="Ideas">
                    {renderHeroLetters("Ideas", "hero-title-ideas")}
                  </span>
                  <span className="hero-static-word" aria-label="for">
                    {renderHeroLetters("for", "hero-title-for")}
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
                      aria-label={pressHeroWords[heroWordIndex]}
                    >
                      {renderHeroLetters(
                        pressHeroWords[heroWordIndex],
                        `hero-word-${heroWordIndex}`,
                      )}
                    </span>
                  </span>
                </span>
                <span className="title-muted hero-title-line hero-title-line-secondary hero-title-line-claim">
                  {"Knowledge, bound beautifully."}
                </span>
              </h1>
              <p
                className="hero-subtitle animate-on-scroll"
                style={{ animationDelay: "0.3s" }}
              >
                {
                  "For the curious, the creators, and the next generation of thinkers. We publish books on AI, computing, and robotics that open minds and move ideas forward."
                }
              </p>
              <SubjectSignal subjects={subjects} animationDelay="0.4s" />
              <div
                className="hero-actions animate-on-scroll"
                style={{ animationDelay: "0.46s" }}
              >
                <div className="hero-primary-offer">
                  <LaunchButton href="/#subjects">
                    Explore the collection
                  </LaunchButton>
                  <span className="hero-primary-note">
                    {"Thoughtfully written. Beautifully published."}
                  </span>
                </div>
              </div>
            </div>
            <aside
              className="hero-side animate-on-scroll"
              style={{ animationDelay: "0.5s" }}
            >
              <FeaturedBookCover eager />
              <div className="stat-block stat-block-holodex">
                <div className="holodex-stage">
                  <span
                    key={packageSlideIndex}
                    className="holodex-rails"
                    style={{ "--rail-cycle": `${holodexCycleMs}ms` }}
                    aria-hidden="true"
                  >
                    {holodexRails.map((rail) => (
                      <span
                        key={`holodex-rail-${rail.row}`}
                        className={`holodex-rail${rail.row === 0 ? " is-focus" : ""}`}
                        style={{
                          "--rail-row": `${rail.row}`,
                          "--rail-scale": `${rail.scale}`,
                          "--rail-step": `${Math.abs(rail.row)}`,
                        }}
                      />
                    ))}
                  </span>
                  <div
                    className="holodex-viewport"
                    role="list"
                    aria-label="Publishing catalog"
                  >
                    <div className="holodex-track">
                      {pressPackageSlides.map((slide, idx) => {
                        const offset = getPackageSlideOffset(idx);
                        const abs = Math.abs(offset);
                        if (abs > 3) return null;
                        const stateClass =
                          abs < 0.5
                            ? "is-center"
                            : abs < 1.5
                              ? "is-near"
                              : abs < 2.5
                                ? "is-far"
                                : "is-edge";
                        const isCenter = stateClass === "is-center";
                        const words = String(slide).split(/\s+/).filter(Boolean);
                        return (
                          <p
                            key={`holodex-${idx}-${slide}`}
                            className={`holodex-item ${stateClass}`}
                            style={{ "--holodex-offset": `${offset}` }}
                            role="listitem"
                          >
                            <span
                              key={isCenter ? "focus" : "idle"}
                              className="holodex-words"
                            >
                              {words.map((word, wIdx) => (
                                <React.Fragment key={`${word}-${wIdx}`}>
                                  {wIdx > 0 ? " " : null}
                                  <span
                                    className="holodex-word"
                                    style={{ "--holodex-word-index": `${wIdx}` }}
                                  >
                                    {word}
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

          <ToolsTicker lines={pressTickerLines} chips={pressTickerChips} />

          <section id="subjects" className="features-section">
            <div className="home-courses-shader-layer" aria-hidden="true">
              {jsxRuntime.jsx(CourseShader, {})}
            </div>
            <header
              className="features-intro animate-on-scroll word-stagger-container"
              style={{ animationDelay: "0.12s" }}
            >
              <h2
                className="features-title"
                aria-label="Latest books exploring intelligent systems."
              >
                <span
                  className="features-title-line word-stagger"
                  aria-hidden="true"
                >
                  {renderStaggeredWords(
                    "Latest books exploring",
                    "press-subjects-title-main",
                  )}
                </span>
                <span
                  className="features-title-line word-stagger"
                  aria-hidden="true"
                >
                  {renderStaggeredWords(
                    "intelligent systems.",
                    "press-subjects-title-tail",
                  )}
                </span>
              </h2>
            </header>
            <SubjectCarousel
              courses={latestBooks}
              itemLabel="book"
              renderCard={(book, index) => <SubjectCard key={book.title} subject={book} index={index} />}
            />
            <div
              className="features-browse-row animate-on-scroll"
              style={{ animationDelay: "0.62s" }}
            >
              <ShineButton
                as="a"
                href="/courses"
                size="sm"
                radius={7}
                lineColor="#ffffff"
                baseColor="#675353"
                intensity={1.15}
                shineSize={10}
                shineFade={42}
                thickness={0.9}
                speed={0.3}
                proximity={180}
                autoAnimate={true}
                className="nav-cta home-course-browse"
              >
                Browse all books
              </ShineButton>
            </div>
          </section>

          <TestimonialsSection
            material={true}
            flat={true}
            title="Reader testimonials for"
            accent="Red Print Press"
            highlights={sampleTestimonialHighlights}
            entries={sampleTestimonials}
          />

          <section
            id="templates"
            ref={templatesSectionRef}
            className="templates-section"
            aria-labelledby="templates-scroll-title"
          >
            <div className="templates-sticky-stage">
              <div
                className="templates-scroll-copy animate-on-scroll"
                style={{ animationDelay: "0.2s" }}
              >
                <h2
                  id="templates-scroll-title"
                  className="templates-scroll-heading"
                  aria-label="Explore our books, find where to buy, and place your order"
                >
                  {pressStackHeadlines.map((sentence, idx) => (
                    <span
                      key={`templates-scroll-sentence-${idx}`}
                      className={`templates-scroll-sentence ${idx === activeTemplateIndex ? "is-active" : ""}`}
                      aria-hidden="true"
                    >
                      {splitWords(sentence).map((word, wIdx) => (
                        <React.Fragment key={`templates-scroll-word-${idx}-${wIdx}`}>
                          {wIdx > 0 ? " " : null}
                          <span
                            className="templates-scroll-word"
                            style={{ "--word-index": wIdx }}
                          >
                            {word}
                          </span>
                        </React.Fragment>
                      ))}
                    </span>
                  ))}
                </h2>
              </div>
              <StackShowcase phases={stackPhases} />
            </div>
          </section>

          <ReadingCalendar />
          <EditorialProcess />

          <PressPassSection id="product-pass" />
          <EditionsSection />

          <section id="story" className="founder-section">
            <div
              className="section-title centered founder-intro animate-on-scroll word-stagger-container"
              style={{ animationDelay: "0.12s" }}
            >
              <p className="pricing-pill" data-reveal={true}>
                {"Bestselling release"}
              </p>
              <h2>
                <span className="word-stagger is-random-reveal">
                  {renderStaggeredWords("Explore our latest book:", "press-story-name")}
                </span>{" "}
                <span className="word-stagger is-random-reveal">
                  {renderStaggeredWords("The AI Con", "press-story-main")}
                </span>
              </h2>
            </div>
            <div className="founder-layout founder-border-flash press-book-bento">
              <aside className="founder-portrait-panel founder-border-flash animate-on-scroll" style={{ animationDelay: "0.18s" }}>
                <p className="founder-portrait-label" data-reveal>Bestselling book</p>
                <FeaturedBookCover />
                <div className="founder-portrait-caption" data-reveal>
                  <span>AI systems</span>
                  <span>Automation &amp; labor</span>
                  <span>Critical thinking</span>
                </div>
                <nav className="founder-products" aria-label="Skills learned in The AI Con" data-reveal>
                  <span className="founder-strip-label">Skills learned inside</span>
                  {bookThemes.map(({ id, label, icon }) => (
                    <a key={id} className="founder-product-link founder-border-flash" href={`#${id}`}>
                      <FounderProductIcon product={{ key: id, icon }} />
                      <span>{label}</span>
                    </a>
                  ))}
                </nav>
                <div className="founder-companies" aria-label="Topics covered in The AI Con" data-reveal>
                  <span className="founder-strip-label">Topics covered in the book</span>
                  <div className="founder-company-marquee founder-border-flash" aria-hidden="true">
                    <div className="founder-company-track">
                      {[...bookTopics, ...bookTopics].map(({ label, icon }, index) => (
                        <strong key={`${label}-${index}`}>
                          <Icon icon={icon} width={28} height={28} />
                          <span>{label}</span>
                        </strong>
                      ))}
                    </div>
                  </div>
                  <span className="sr-only">{bookTopics.map(({ label }) => label).join(", ")}</span>
                </div>
              </aside>
              <div className="founder-copy">
                <article className="spotlight-card founder-manifest animate-on-scroll" style={{ animationDelay: "0.28s" }}>
                  <p className="founder-manifest-kicker" data-reveal>Synopsis · By Emily M. Bender and Alex Hanna</p>
                  <h3 className="founder-lead">
                    <span className="word-stagger is-random-reveal">{renderStaggeredWords("The AI Con", "featured-book-title")}</span>
                  </h3>
                  <p className="founder-belief">
                    <span className="word-stagger is-random-reveal">
                      {renderStaggeredWords("A clear-eyed guide to cutting through AI hype—separating real technical capability from the promises sold around it.", "featured-book-subtitle")}
                    </span>
                  </p>
                  <div className="founder-manifest-lines" data-reveal>
                    {bookReadingNotes.map((note, index) => (
                      <p key={note}><span>{String(index + 1).padStart(2, "0")}</span>{note}</p>
                    ))}
                  </div>
                  <div className="founder-signature" data-reveal>
                    <span className="founder-signature-script">{pressName}</span>
                    <span className="founder-signature-stroke" aria-hidden="true" />
                    <small className="brand-case">Featured Release · RedPrintPress.com</small>
                  </div>
                </article>
                <section className="founder-stats-block" aria-labelledby="featured-book-themes">
                  <div className="founder-stats-head founder-border-flash animate-on-scroll" style={{ animationDelay: "0.32s" }}>
                    <h3 id="featured-book-themes" data-reveal>Skills learned in the book</h3>
                  </div>
                  <div className="founder-stats-grid">
                    {bookThemes.map(({ id, label, detail }, index) => (
                      <article id={id} key={id} className="spotlight-card founder-stat-card animate-on-scroll" style={{ animationDelay: `${0.38 + index * 0.06}s` }}>
                        <AnimatedMetric value={String(index + 1).padStart(2, "0")} />
                        <h3 data-reveal>{label}</h3>
                        <p data-reveal>{detail}</p>
                      </article>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </section>

          <PressFooter />
        </main>
      </div>
    </div>
  );
}
