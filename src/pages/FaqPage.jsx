import React from "react";
import SiteFooter from "../components/SiteFooter.jsx";
import SiteHeader from "../components/SiteHeader.jsx";
import { I as ee } from "../recovered/FooterEngravedTerrain-DzLRD0X5.js";
import * as jsxRuntime from "@site/jsx-runtime";
import {
  $source_Cs as Cs,
  $source_NG as NG,
  $source_dB as dB,
  $source_gH as gH,
  $source_qs as qs,
} from "../recovered/site.jsx";

export default function FaqPage({
  pathname: e = "/faq",
  isLoggedIn: t = !1,
  userEmail: n = "",
}) {
  const s = React.useRef(null);
  return (
    Cs(s, ".faq-editorial-head, .faq-editorial-item, .faq-final-cta"),
    (
      <div ref={s} className={"page faq-page"}>
        <div className={"app-shell"}>
          <div className={"background-grid"} />
          {jsxRuntime.jsx(qs, {})}
          <SiteHeader
            pathname={e}
            isLoggedIn={t}
            userEmail={n}
            subNavKey={"faq"}
          />
          <main id={"top"}>
            <section
              className={"faq-learnme-hero"}
              aria-labelledby={"faq-page-title"}
            >
              {jsxRuntime.jsx(dB, {})}
              <h1 id={"faq-page-title"} className={"sr-only"}>
                {"Answers you can use right away."}
              </h1>
              <a className={"faq-learnme-hero-action"} href={"#program-fit"}>
                {"Browse answers"}
              </a>
            </section>
            {gH.map((r, i) => (
              <NG key={r.id} section={r} sectionIndex={i} />
            ))}
            <section className={"faq-final-section"}>
              <a
                className={"faq-final-cta animate-on-scroll"}
                href={"mailto:support@designcode.io"}
              >
                <span>{"Still have a question?"}</span>
                {jsxRuntime.jsx(ee, {
                  icon: "solar:arrow-right-up-linear",
                  width: 42,
                  height: 42,
                  "aria-hidden": "true",
                })}
              </a>
            </section>
            <SiteFooter />
          </main>
        </div>
      </div>
    )
  );
}
