import React from "react";
import SiteFooter from "../components/SiteFooter.jsx";
import SiteHeader from "../components/SiteHeader.jsx";
import { I as ee } from "../recovered/FooterEngravedTerrain-DzLRD0X5.js";
import * as jsxRuntime from "@site/jsx-runtime";
import { P as uu } from "../recovered/runtime.js";
import {
  $source_Cs as Cs,
  $source_GG as GG,
  $source_KG as KG,
  $source_Qe as Qe,
  $source_XG as XG,
  $source_YG as YG,
  $source_Zi as Zi,
  $source_br as br,
  $source_cB as cB,
  $source_qG as qG,
  $source_qs as qs,
  $source_y7 as y7,
} from "../recovered/site.jsx";

export default function AffiliatesPage({
  pathname: e = "/affiliates",
  isLoggedIn: t = !1,
  userEmail: n = "",
}) {
  const s = React.useRef(null);
  return (
    Cs(s, ".spotlight-card, .affiliate-step-card, .affiliate-earning-card"),
    (
      <div ref={s} className={"page affiliates-page"}>
        <div className={"app-shell"}>
          <div className={"background-grid"} />
          {jsxRuntime.jsx(qs, {})}
          <SiteHeader
            pathname={e}
            isLoggedIn={t}
            userEmail={n}
            subNavKey={"affiliates"}
          />
          <main id={"top"}>
            <section
              id={"overview"}
              className={"affiliate-hero included-pricing-section"}
            >
              {jsxRuntime.jsx(cB, {})}
              <span className={"affiliate-hero-ghost"} aria-hidden={"true"}>
                {"AFFILIATES"}
              </span>
              <div className={"affiliate-hero-stage"}>
                <div
                  className={
                    "affiliate-hero-copy animate-on-scroll word-stagger-container"
                  }
                  style={{
                    animationDelay: "0.08s",
                  }}
                >
                  <p className={"affiliate-hero-eyebrow"}>
                    {"DesignCode Affiliate Program"}
                  </p>
                  <h1>
                    <span className={"word-stagger"}>
                      {Qe("Grow with us.", "affiliate-title-1")}
                    </span>
                    <span className={"affiliate-headline-break word-stagger"}>
                      {Qe("Earn 50% sharing", "affiliate-title-2")}
                    </span>
                    <span className={"affiliate-headline-break word-stagger"}>
                      {Qe("game-changing", "affiliate-title-3")}
                    </span>
                    <span className={"affiliate-headline-break word-stagger"}>
                      {Qe("knowledge.", "affiliate-title-4")}
                    </span>
                  </h1>
                </div>
                <div
                  className={"affiliate-hero-support animate-on-scroll"}
                  style={{
                    animationDelay: "0.16s",
                  }}
                >
                  <p className={"affiliate-hero-lede"} data-reveal={!0}>
                    {
                      "Share the DesignCode workflows you already use and earn half of eligible referred payments for up to 12 months."
                    }
                  </p>
                  <div className={"affiliate-hero-actions"} data-reveal={!0}>
                    {jsxRuntime.jsx(y7, {
                      className: "affiliate-liquid-metal-cta",
                      text: "Join the program",
                      href: uu,
                    })}
                  </div>
                  <p className={"affiliate-hero-note"} data-reveal={!0}>
                    {
                      "Free to join · 60-day attribution · Transparent PromoteKit dashboard"
                    }
                  </p>
                </div>
                <div
                  className={"affiliate-hero-side-stats animate-on-scroll"}
                  style={{
                    animationDelay: "0.24s",
                  }}
                  role={"group"}
                  aria-label={"Affiliate program highlights"}
                >
                  <div>
                    <span>{"Attribution window"}</span>
                    <strong>{"60 days"}</strong>
                  </div>
                  <div>
                    <span>{"Recurring window"}</span>
                    <strong>{"12 months"}</strong>
                  </div>
                </div>
                <div
                  className={"affiliate-hero-payout-card animate-on-scroll"}
                  style={{
                    animationDelay: "0.32s",
                  }}
                  role={"group"}
                  aria-label={
                    "Minimum payout: 50 US dollars through Wise on Net-30 terms"
                  }
                >
                  <span>{"Minimum payout"}</span>
                  <strong>{"$50"}</strong>
                  <small>{"USD through Wise · Net-30"}</small>
                  <span
                    className={"affiliate-hero-payout-mark"}
                    aria-hidden={"true"}
                  >
                    {jsxRuntime.jsx(ee, {
                      icon: "solar:wallet-money-linear",
                      width: 18,
                      height: 18,
                    })}
                  </span>
                </div>
              </div>
            </section>
            <section
              className={"affiliate-metrics"}
              aria-label={"Affiliate program highlights"}
            >
              {qG.map((r, i) => (
                <article
                  key={r.label}
                  className={"affiliate-metric animate-on-scroll"}
                  style={{
                    animationDelay: `${0.08 + i * 0.05}s`,
                  }}
                >
                  {jsxRuntime.jsx(ee, {
                    icon: r.icon,
                    width: 20,
                    height: 20,
                    "aria-hidden": "true",
                  })}
                  <strong>{r.value}</strong>
                  <span>{r.label}</span>
                  <small>{r.detail}</small>
                </article>
              ))}
            </section>
            <section
              id={"how-it-works"}
              className={"curriculum-section affiliate-section"}
            >
              <header
                className={
                  "section-title centered animate-on-scroll word-stagger-container"
                }
              >
                <p className={"pricing-pill"}>{"How it works"}</p>
                <h2>
                  <span className={"word-stagger"}>
                    {Qe("One link. Clear attribution.", "affiliate-how-title")}
                  </span>
                </h2>
                <p data-reveal={!0}>
                  {
                    "Promote something useful, then see clicks, referrals, revenue, and commissions in one place."
                  }
                </p>
              </header>
              <div className={"affiliate-steps-grid"}>
                {GG.map((r, i) =>
                  jsxRuntime.jsxs(
                    br,
                    {
                      as: "article",
                      className: `spotlight-card affiliate-course-surface affiliate-step-card animate-on-scroll${i === 1 ? " is-featured" : ""}`,
                      style: {
                        animationDelay: `${0.14 + i * 0.08}s`,
                      },
                      children: [
                        <Zi featured={i === 1} />,
                        <div className={"affiliate-step-head"}>
                          <span className={"affiliate-step-icon"}>
                            {jsxRuntime.jsx(ee, {
                              icon: r.icon,
                              width: 24,
                              height: 24,
                              "aria-hidden": "true",
                            })}
                          </span>
                          <span className={"affiliate-step-number"}>
                            {r.number}
                          </span>
                        </div>,
                        <h3>{r.title}</h3>,
                        <p>{r.description}</p>,
                      ],
                    },
                    r.number,
                  ),
                )}
              </div>
            </section>
            <section
              id={"earnings"}
              className={
                "curriculum-section affiliate-section affiliate-earnings-section"
              }
            >
              <header
                className={
                  "section-title centered animate-on-scroll word-stagger-container"
                }
              >
                <p className={"pricing-pill"}>{"Earnings"}</p>
                <h2>
                  <span className={"word-stagger"}>
                    {Qe(
                      "Half the sale. Every eligible plan.",
                      "affiliate-earnings-title",
                    )}
                  </span>
                </h2>
                <p data-reveal={!0}>
                  {
                    "Illustrative commissions at current list prices, before exclusions or later pricing changes."
                  }
                </p>
              </header>
              <div className={"affiliate-earnings-grid"}>
                {YG.map((r, i) =>
                  jsxRuntime.jsxs(
                    br,
                    {
                      as: "article",
                      className: `spotlight-card affiliate-course-surface affiliate-earning-card animate-on-scroll${i === 1 ? " is-featured" : ""}`,
                      style: {
                        animationDelay: `${0.14 + i * 0.08}s`,
                      },
                      children: [
                        <Zi featured={i === 1} />,
                        <div className={"affiliate-earning-plan"}>
                          <span>
                            {jsxRuntime.jsx(ee, {
                              icon: r.icon,
                              width: 18,
                              height: 18,
                              "aria-hidden": "true",
                            })}
                          </span>
                          <div>
                            <h3>{r.plan}</h3>
                            <p>
                              {r.price}
                              {" customer price"}
                            </p>
                          </div>
                        </div>,
                        <div
                          className={"affiliate-earning-arrow"}
                          aria-hidden={"true"}
                        >
                          {jsxRuntime.jsx(ee, {
                            icon: "solar:arrow-right-linear",
                            width: 20,
                            height: 20,
                          })}
                        </div>,
                        <div className={"affiliate-earning-value"}>
                          <strong>{r.commission}</strong>
                          <span>{r.cadence}</span>
                        </div>,
                      ],
                    },
                    r.plan,
                  ),
                )}
              </div>
            </section>
            <section
              id={"terms"}
              className={
                "curriculum-section affiliate-section affiliate-terms-section"
              }
            >
              <div className={"affiliate-terms-layout"}>
                <header className={"affiliate-terms-intro animate-on-scroll"}>
                  <p className={"pricing-pill"}>{"Program terms"}</p>
                  <h2>{"Built for useful recommendations."}</h2>
                  <p>
                    {
                      "Keep the promotion honest, relevant, and helpful. PromoteKit records attribution and payment status for the program."
                    }
                  </p>
                  <a href={uu} target={"_blank"} rel={"noreferrer"}>
                    {"Open PromoteKit portal"}
                    {jsxRuntime.jsx(ee, {
                      icon: "solar:arrow-right-up-linear",
                      width: 16,
                      height: 16,
                      "aria-hidden": "true",
                    })}
                  </a>
                </header>
                <ol className={"affiliate-terms-list"}>
                  {KG.map((r, i) =>
                    jsxRuntime.jsxs(
                      br,
                      {
                        as: "li",
                        className:
                          "spotlight-card affiliate-course-surface affiliate-term-card animate-on-scroll",
                        style: {
                          animationDelay: `${0.12 + i * 0.06}s`,
                        },
                        children: [
                          <Zi />,
                          <span>{String(i + 1).padStart(2, "0")}</span>,
                          <p>{r}</p>,
                        ],
                      },
                      r,
                    ),
                  )}
                </ol>
              </div>
            </section>
            <section
              id={"faq"}
              className={
                "curriculum-section affiliate-section affiliate-faq-section"
              }
            >
              <header
                className={
                  "section-title centered animate-on-scroll word-stagger-container"
                }
              >
                <p className={"pricing-pill"}>{"FAQ"}</p>
                <h2>
                  <span className={"word-stagger"}>
                    {Qe("Everything before you share.", "affiliate-faq-title")}
                  </span>
                </h2>
                <p data-reveal={!0}>
                  {
                    "Commission scope, attribution, payout timing, and promotion rules in plain language."
                  }
                </p>
              </header>
              <div className={"affiliate-faq-list animate-on-scroll"}>
                {XG.map((r, i) =>
                  jsxRuntime.jsxs(
                    br,
                    {
                      as: "details",
                      className: `spotlight-card affiliate-course-surface affiliate-faq-item${i === 0 ? " is-featured" : ""}`,
                      open: i === 0,
                      children: [
                        <Zi featured={i === 0} />,
                        <summary>
                          <span>{r.question}</span>
                          {jsxRuntime.jsx(ee, {
                            icon: "solar:add-circle-linear",
                            width: 21,
                            height: 21,
                            "aria-hidden": "true",
                          })}
                        </summary>,
                        <p>{r.answer}</p>,
                      ],
                    },
                    r.question,
                  ),
                )}
              </div>
            </section>
            {jsxRuntime.jsxs(br, {
              as: "section",
              className:
                "spotlight-card affiliate-course-surface affiliate-final-cta is-featured animate-on-scroll",
              "aria-labelledby": "affiliate-final-title",
              children: [
                <Zi featured={!0} />,
                <div>
                  <p className={"pricing-pill"}>{"Ready when you are"}</p>
                  <h2 id={"affiliate-final-title"}>
                    {
                      "Turn your next useful recommendation into recurring revenue."
                    }
                  </h2>
                  <p>
                    {
                      "Join through PromoteKit, get your tracking link, and start sharing DesignCode."
                    }
                  </p>
                </div>,
                <a
                  className={"affiliate-primary-cta"}
                  href={uu}
                  target={"_blank"}
                  rel={"noreferrer"}
                >
                  {"Join and earn 50%"}
                  {jsxRuntime.jsx(ee, {
                    icon: "solar:arrow-right-up-linear",
                    width: 17,
                    height: 17,
                    "aria-hidden": "true",
                  })}
                </a>,
              ],
            })}
            <SiteFooter />
          </main>
        </div>
      </div>
    )
  );
}
