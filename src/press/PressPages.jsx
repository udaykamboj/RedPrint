import SiteHeader from "../components/SiteHeader.jsx";
import {
  $source_Kx as HeroBeam,
  $source_qs as ScrollPhysics,
} from "../recovered/site.jsx";
import PressFooter from "./PressFooter.jsx";
import {
  EditorialProcess,
  PublicationFormats,
} from "./PressSections.jsx";
import {
  formats,
  stages,
  subjects,
} from "./content.js";

function PressShell({ pathname, isLoggedIn, userEmail, children }) {
  return (
    <div className="page press-site-page">
      <HeroBeam />
      <div className="app-shell">
        <div className="background-grid" />
        <ScrollPhysics enabled={true} />
        <SiteHeader pathname={pathname} isLoggedIn={isLoggedIn} userEmail={userEmail} />
        <main id="top" className="press-subpage-main">
          {children}
        </main>
        <PressFooter />
      </div>
    </div>
  );
}

export function BooksPage({ pathname, isLoggedIn, userEmail }) {
  return (
    <PressShell pathname={pathname} isLoggedIn={isLoggedIn} userEmail={userEmail}>
      <section className="press-subpage-hero">
        <h1>Explore our books</h1>
        <p>Red Print Press publishes technical books and field guides on AI, computing, robotics, and the engineering behind them.</p>
        <div className="press-subpage-actions">
          <a className="btn-primary" href="#subjects">Explore subjects</a>
          <a className="btn-secondary" href="#ordering">Where to buy</a>
        </div>
      </section>
      <section id="subjects" className="press-subpage-hero">
        <h2>Publishing subjects</h2>
        <dl className="press-book-subjects">
          {subjects.map(({ slug, title, description }) => (
            <div key={slug} id={slug}>
              <dt>{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </section>
      <PublicationFormats subjectHref="/books#subjects" />
      <section id="ordering" className="press-subpage-hero">
        <h2>Where to buy</h2>
        <p>Ordering is currently unavailable. When a title is available, its listing will include the editions you can buy and a link to the retailer.</p>
        <p>Use the retailer’s listing to confirm the edition, total price, and delivery options before placing an order.</p>
      </section>
    </PressShell>
  );
}

export function SubmissionsPage({ pathname = "/submissions", isLoggedIn = false, userEmail = "" }) {
  function downloadOutline() {
    const lines = [
      "# Red Print Press — Proposal Outline",
      "",
      "## 1. Working Title & Subject Area",
      "(Artificial Intelligence, Computer Science, Robotics, Agents, Hardware, or Emerging Technology)",
      "",
      "## 2. Format",
      ...formats.map((f) => `- ${f.title}: ${f.description}`),
      "",
      "## 3. Intended Reader & Prerequisites",
      "Who this book is for and what background knowledge is assumed.",
      "",
      "## 4. Core Question & Argument",
      "What technical problem this manuscript clarifies and why it matters.",
      "",
      "## 5. Chapter Outline & Working Examples",
      "Brief summary of each chapter, key diagrams, code, or case studies.",
      "",
      "## 6. Representative Sample",
      "Attach one section showing how you explain the material.",
      "",
      "## Editorial Stages",
      ...stages.map((s, i) => `${i + 1}. ${s.title}: ${s.detail}`),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "red-print-press-proposal-outline.md";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <PressShell pathname={pathname} isLoggedIn={isLoggedIn} userEmail={userEmail}>
      <section id="guide" className="press-subpage-hero">
        <p className="eyebrow"><span className="dot" />For authors</p>
        <h1>Propose a book or field guide.</h1>
        <p>Start with a working title, the reader and prerequisites, the core question the manuscript clarifies, an outline, and a representative sample chapter or essay.</p>
        <div className="press-subpage-actions">
          <button type="button" className="btn-primary" onClick={downloadOutline}>
            Download proposal outline
          </button>
          <a className="btn-secondary" href="/#subjects">Review subject areas</a>
        </div>
      </section>
      <EditorialProcess />
      <PublicationFormats />
    </PressShell>
  );
}
