import {
  $source_bs as ShineButton,
  $source_f5 as CalendarGrid,
  $source_g5 as useWeeklyCalendar,
  $source_xd as BadgePassSection,
  d4 as FormatShell,
  d6 as FormatCard,
  FormatToggle,
  FormatTransition,
  SubjectCoverCard,
  $source_Qe as renderStaggeredWords,
} from "../recovered/site.jsx";
import { assignSiteLocation } from "@site/paths";
import { lazy, Suspense, useId, useState } from "react";
import { editionCards, formats, pressPassPerks, readingResources, stages } from "./content.js";

const PricingVoxAuraBackground = lazy(() =>
  import("../recovered/PricingVoxAuraBackground-CdPVCYEb.js"),
);

export function SubjectCard({ subject, index = 0 }) {
  return (
    <SubjectCoverCard
      course={{ title: subject.title, description: subject.description, authorName: "Red Print Press" }}
      editorial={subject}
      index={index}
      href={`/courses`}
      animationDelay={`${0.2 + index * 0.07}s`}
      coverLoading={index < 2 ? "eager" : "lazy"}
    />
  );
}

export function EditorialProcess() {
  const [active, setActive] = useState(0);
  const id = useId();
  const stage = stages[active];
  return (
    <section id="process" className="calendar-section calendar-surface press-process" aria-labelledby={`${id}-heading`}>
      <div className="section-title centered animate-on-scroll"><h2 id={`${id}-heading`}>Why readers trust what we publish.</h2></div>
      <div className="calendar-shell spotlight-card animate-on-scroll">
        <header className="calendar-shell-head press-process-head">
          <strong>Editorial standards</strong>
          <span className="press-process-position" aria-live="polite">{active + 1} / {stages.length}</span>
          <div className="press-process-arrows">
            <button type="button" className="nav-cta" aria-label="Previous standard" disabled={active === 0} onClick={() => setActive(active - 1)}>←</button>
            <button type="button" className="nav-cta" aria-label="Next standard" disabled={active === stages.length - 1} onClick={() => setActive(active + 1)}>→</button>
          </div>
        </header>
        <div className="press-process-body">
          <div className="press-process-tabs" role="group" aria-label="Editorial standards">
            {stages.map((item, index) => <button key={item.title} type="button" className={`press-process-tab${index === active ? " is-active" : ""}`} aria-pressed={index === active} aria-controls={`${id}-stage`} onClick={() => setActive(index)}><span>{String(index + 1).padStart(2, "0")}</span>{item.title}</button>)}
          </div>
          <article id={`${id}-stage`} className="press-process-detail" aria-live="polite">
            <h3>{stage.title}</h3><p>{stage.detail}</p>
            <ul>{stage.outputs.map((output) => <li key={output}>{output}</li>)}</ul>
          </article>
        </div>
      </div>
    </section>
  );
}

const readingWeekdays = [1, 3, 5];
const readingLegend = [{ key: "essay", className: "weekly-live", label: "Suggested reading" }];

export function ReadingCalendar() {
  const calendar = useWeeklyCalendar({ local: true });
  const suggestions = Object.fromEntries(readingWeekdays.map((day, index) => {
    const note = readingResources[index];
    return [calendar.calendarCells[day].dateKey, [{
      id: note.slug,
      title: note.title,
      href: `/courses`,
      type: "weeklyLive",
      displayTime: "Essay",
      cardNote: "Suggested reading",
    }]];
  }));
  return (
    <section id="calendar" className="calendar-section calendar-surface">
      <div className="section-title centered animate-on-scroll word-stagger-container">
        <h2>
          <span className="word-stagger">{renderStaggeredWords("Weekly live sessions", "calendar-title-main")}</span>{" "}
          <span className="word-stagger">{renderStaggeredWords("for the cohort.", "calendar-title-accent")}</span>
        </h2>
      </div>
      <CalendarGrid
        windowLabel={calendar.calendarWindowLabel}
        calendarCells={calendar.calendarCells}
        todayDateKey={calendar.todayDateKey}
        calendarEventsByDate={suggestions}
        isViewingCurrentWeek={calendar.isViewingCurrentWeek}
        onWeekChange={calendar.onWeekChange}
        onToday={calendar.onToday}
        legend={readingLegend}
      />
    </section>
  );
}

const formatOptions = [
  { billingKey: "monthly", label: "For readers" },
  { billingKey: "yearly", label: "For authors" },
];

export function PublicationFormats({ subjectHref = "/#subjects" }) {
  const [audience, setAudience] = useState("monthly");
  const forAuthors = audience === "yearly";
  return (
    <FormatShell id="formats" compact label="Publications" lines={["What we publish."]}>
      <FormatToggle value={audience} onChange={setAudience} options={formatOptions} groupLabel="Publication guidance" />
      <div className="pricing-plans-grid press-format-grid">
        {formats.map((format, index) => (
          <FormatCard key={format.title} delay={0.12 + index * 0.08} featured={index === 1}>
            <div className="pricing-card-top" data-reveal>
              <div className="pricing-price-wrap"><p className="pricing-line"><span className="new-price">{String(index + 1).padStart(2, "0")}</span></p></div>
            </div>
            <h3 className="pricing-kicker" data-reveal>{format.title}</h3>
            <p className="pricing-note" data-reveal>{format.description}</p>
            <ShineButton
              as="a"
              href={forAuthors ? "/#process" : index === 2 ? "/courses" : subjectHref}
              size="sm"
              radius={10}
              lineColor={index === 1 ? "#f87171" : "#ffffff"}
              baseColor="#675353"
              intensity={1.15}
              shineSize={12}
              shineFade={44}
              thickness={1}
              speed={0.32}
              proximity={180}
              autoAnimate={true}
              className={`pricing-cta press-pricing-shine-cta${index === 1 ? " is-featured-cta" : " is-secondary-cta"}`}
            >
              <FormatTransition transitionKey={audience}>{forAuthors ? "Get proposal guidance" : index === 2 ? "Browse articles" : "Explore subjects"}</FormatTransition>
            </ShineButton>
            <ul className="pricing-feature-list" data-reveal>{format.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </FormatCard>
        ))}
      </div>
    </FormatShell>
  );
}

export function PressPassSection({ id = "product-pass" }) {
  const handleExplore = () => {
    assignSiteLocation("/courses");
  };
  return (
    <BadgePassSection
      id={id}
      eyebrow="Included with every book"
      title="Buy a book and get access to its companion GitHub repositories, runnable code, datasets, and resources."
      session="BOOK COMPANION · ACCESS"
      serial="NO 00001"
      from="IMPRINT: RED PRINT PRESS"
      role="READER"
      track="ACCESS: CODE & RESOURCES"
      name="BOOK ACCESS"
      admit="GITHUB REPOS"
      venue="CODE · DATA · DIAGRAMS"
      strap="RED PRINT PRESS"
      year={String(new Date().getFullYear()).slice(-2)}
      headingPosition="bottom"
      companyLogos={pressPassPerks}
      companyLogoLabel="Disciplines across the catalog"
      companyTotalLabel="Across the catalog"
      companyTotalDisplay="9 disciplines"
      companyTotalSummary="Open to explore on RedPrintPress.com"
      isLoggedIn={false}
      canClaimOffers={false}
      memberStatusLabel="Reader"
      onRequestUpgrade={handleExplore}
      onRequestLogin={handleExplore}
    />
  );
}

export function EditionsSection() {
  return (
    <FormatShell
      id="pricing"
      compact
      label="How to read"
      lines={["Three ways to read Red Print Press."]}
      note="Open essays, full-length volumes, and focused guides—built on real systems."
    >
      <Suspense fallback={null}>
        <PricingVoxAuraBackground />
      </Suspense>
      <div className="pricing-plans-grid">
        {editionCards.map((plan, index) => (
          <FormatCard key={plan.name} delay={0.12 + index * 0.08} featured={Boolean(plan.featured)}>
            <div className="pricing-card-top" data-reveal>
              <div className="pricing-price-wrap">
                <p className="pricing-line">
                  <span className="new-price">{plan.label}</span>
                </p>
              </div>
            </div>
            <h3 className="pricing-kicker" data-reveal>{plan.name}</h3>
            <p className="pricing-note" data-reveal>{plan.description}</p>
            <ShineButton
              as="a"
              href={plan.href}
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
              className="nav-cta"
            >
              {plan.cta}
            </ShineButton>
            <ul className="pricing-feature-list" data-reveal>
              {plan.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </FormatCard>
        ))}
      </div>
    </FormatShell>
  );
}
