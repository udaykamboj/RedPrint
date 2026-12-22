import React from "react";
import SiteFooter from "../components/SiteFooter.jsx";
import SiteHeader from "../components/SiteHeader.jsx";
import * as jsxRuntime from "@site/jsx-runtime";
import {
  $source_$w as $w,
  $source_Cs as Cs,
  $source_Qe as Qe,
  $source_qs as qs,
} from "../recovered/site.jsx";

export default function LegalPage({
  pathname: e = "/terms",
  isLoggedIn: t = !1,
  userEmail: n = "",
  pageKey: s = "terms",
}) {
  const r = React.useRef(null);
  Cs(r);
  const i = $w[s] || $w.terms;
  return (
    <div ref={r} className={`page legal-page legal-page-${s}`}>
      <div className={"app-shell"}>
        <div className={"background-grid"} />
        {jsxRuntime.jsx(qs, {})}
        <SiteHeader pathname={e} isLoggedIn={t} userEmail={n} subNavKey={s} />
        <main id={"top"}>
          <section
            className={
              "included-pricing-section page-heading-section legal-heading-section"
            }
          >
            <div className={"pricing-bg-word"} aria-hidden={"true"}>
              {i.bgWord}
            </div>
            <div
              className={
                "pricing-intro section-title centered animate-on-scroll word-stagger-container"
              }
              style={{
                animationDelay: "0.1s",
              }}
            >
              <p className={"pricing-pill"}>{i.pill}</p>
              <h1>
                <span className={"word-stagger"}>
                  {Qe(i.heading, `legal-heading-${s}`)}
                </span>
              </h1>
              <p className={"pricing-intro-note"} data-reveal={!0}>
                {i.intro}
              </p>
              <p className={"legal-updated-note"} data-reveal={!0}>
                {"Last updated: "}
                {i.lastUpdated}
              </p>
            </div>
          </section>
          <section className={"curriculum-section legal-content-section"}>
            <article
              className={"spotlight-card legal-article animate-on-scroll"}
              style={{
                animationDelay: "0.18s",
              }}
            >
              {i.sections.map((o) => (
                <section key={`${s}-${o.title}`} className={"legal-block"}>
                  <h2>{o.title}</h2>
                  {o.paragraphs.map((l, c) => (
                    <p key={`${s}-${o.title}-${c}`}>{l}</p>
                  ))}
                </section>
              ))}
            </article>
          </section>
          <SiteFooter />
        </main>
      </div>
    </div>
  );
}
