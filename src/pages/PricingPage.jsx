import { d as Do } from "../recovered/FooterEngravedTerrain-DzLRD0X5.js";
import React from "react";
import SiteFooter from "../components/SiteFooter.jsx";
import SiteHeader from "../components/SiteHeader.jsx";
import { I as ee } from "../recovered/FooterEngravedTerrain-DzLRD0X5.js";
import * as jsxRuntime from "@site/jsx-runtime";
import {
  $source_Cs as Cs,
  $source_EV as EV,
  $source_Gw as Gw,
  $source_IV as IV,
  $source_Kw as Kw,
  $source_Ot as Ot,
  $source_P5 as P5,
  $source_PV as PV,
  $source_Pd as Pd,
  $source_Pi as Pi,
  $source_Qe as Qe,
  $source_Vs as Vs,
  $source_YS as YS,
  $source__s as _s,
  $source__w as _w,
  $source_fH as fH,
  $source_fV as fV,
  $source_hH as hH,
  $source_ig as ig,
  $source_qs as qs,
  $source_vg as vg,
  $source_wg as wg,
  $source_wr as wr,
} from "../recovered/site.jsx";

export default function PricingPage({
  pathname: e = "/pricing",
  isLoggedIn: t = !1,
  userEmail: n = "",
  currentUser: s = null,
}) {
  const r = React.useRef(null),
    i = Pi(),
    o = Do(i.subscriptionStatus, i.currentUser?.claims),
    l = !!(t && o.memberStatus === "pro_legacy");
  Cs(r);
  const c = React.useRef(null),
    d = IV.map((p, f) => ({
      ...p,
      ...(Kw[f] || Kw.at(-1)),
    })),
    u = d[0],
    h = d[1],
    m = d[2];
  return (
    <div ref={r} className={"page pricing-page"}>
      <div className={"app-shell"}>
        <div className={"background-grid"} />
        {jsxRuntime.jsx(qs, {})}
        <SiteHeader
          pathname={e}
          isLoggedIn={t}
          userEmail={n}
          subNavKey={"pricing"}
        />
        <main id={"top"}>
          {jsxRuntime.jsx(vg, {
            pathname: e,
            currentUser: s,
          })}
          <section
            id={"compare"}
            className={"curriculum-section curriculum-pricing-section"}
          >
            <div
              className={
                "section-title centered animate-on-scroll word-stagger-container"
              }
              style={{
                animationDelay: "0.1s",
              }}
            >
              <h2>
                <span className={"word-stagger"}>
                  {Qe("Compare plans", "pricing-compare-title")}
                </span>
              </h2>
              <p data-reveal={!0}>
                {
                  "Feature-by-feature breakdown across Free, Legacy Pro, Pro, and Lifetime."
                }
              </p>
            </div>
            <article
              className={
                "spotlight-card curriculum-compare-shell animate-on-scroll"
              }
              style={{
                animationDelay: "0.2s",
              }}
            >
              <_s />
              <header className={"curriculum-compare-head"}>
                <h3>{"Feature comparison"}</h3>
                <p>{"Same structure, different support depth."}</p>
              </header>
              <div className={"curriculum-compare-wrap"}>
                <table className={"curriculum-compare-table"}>
                  <thead>
                    <tr>
                      <th className={"compare-feature-col"}>{"Feature"}</th>
                      {Gw.map((p) => {
                        const f =
                          p.key === "proLegacy"
                            ? l
                              ? "Current"
                              : ""
                            : p.newPrice;
                        return (
                          <th
                            key={`pricing-page-compare-head-${p.key}`}
                            className={`compare-plan-col compare-${p.key}`}
                          >
                            <div className={"compare-plan-head"}>
                              <span className={"compare-plan-name"}>
                                {p.name}
                              </span>
                              {f ? (
                                <span className={"compare-plan-price"}>
                                  {f}
                                </span>
                              ) : null}
                            </div>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    {hH.map((p) => (
                      <tr key={`pricing-page-row-${p.feature}`}>
                        <td className={"compare-feature-cell"}>{p.feature}</td>
                        {Gw.map((f) => {
                          const y = p[f.key];
                          return (
                            <td
                              key={`pricing-page-${p.feature}-${f.key}`}
                              className={`compare-value-cell compare-${f.key}`}
                            >
                              <span className={`compare-value-pill ${fV(y)}`}>
                                {y}
                              </span>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          </section>
          <YS id={"pricing-testimonials"} material={!0} />
          <section
            id={"faq"}
            ref={c}
            className={
              "curriculum-section curriculum-faq-section pricing-faq-section animate-on-scroll"
            }
          >
            <div
              className={
                "section-title centered animate-on-scroll word-stagger-container"
              }
              style={{
                animationDelay: "0.1s",
              }}
            >
              <h2>
                <span className={"word-stagger"}>
                  {Qe("FAQ", "pricing-faq-title")}
                </span>
              </h2>
              <p data-reveal={!0}>
                {
                  "Everything you need to evaluate the plan structure, support depth, and execution fit."
                }
              </p>
            </div>
            {jsxRuntime.jsx(ig, {
              items: _w,
              sceneCards: wr,
              defaultOpenId: _w[1]?.id || "",
            })}
          </section>
          <section
            id={"roadmap"}
            className={
              "curriculum-section curriculum-section-last pricing-roadmap-section"
            }
          >
            <div
              className={
                "section-title centered animate-on-scroll word-stagger-container"
              }
              style={{
                animationDelay: "0.1s",
              }}
            >
              <h2>
                <span className={"word-stagger"}>
                  {Qe("Feature Roadmap", "pricing-roadmap-title")}
                </span>
              </h2>
              <p data-reveal={!0}>
                {
                  "A card view of courses, resources, platform features, and support coming into the member experience."
                }
              </p>
            </div>
            <div
              className={"pricing-roadmap-layout"}
              aria-label={"Feature roadmap"}
            >
              {u && (
                <article
                  className={`pricing-roadmap-card pricing-roadmap-primary is-${u.status} animate-on-scroll`}
                  style={{
                    animationDelay: "0.16s",
                  }}
                >
                  <div className={"pricing-roadmap-card-shell"}>
                    <Vs
                      active={!0}
                      {...fH}
                      className={"pricing-roadmap-card-beam"}
                    >
                      <div
                        className={"pricing-roadmap-card-surface is-featured"}
                      >
                        <h3
                          className={"pricing-roadmap-card-title"}
                          data-text={u.title}
                        >
                          {u.title}
                        </h3>
                        <p>{u.detail}</p>
                        <ul
                          className={"pricing-roadmap-feature-list"}
                          aria-label={`${u.title} features`}
                        >
                          {u.features.map((p) => (
                            <li key={`pricing-roadmap-primary-${p.label}`}>
                              <span
                                className={"pricing-roadmap-feature-logo"}
                                aria-hidden={"true"}
                              >
                                <Pd mark={PV(p)} size={15} />
                              </span>
                              <span className={"pricing-roadmap-feature-copy"}>
                                {p.shortLabel || p.label}
                              </span>
                            </li>
                          ))}
                        </ul>
                        <a
                          className={"pricing-roadmap-action"}
                          href={"/courses"}
                        >
                          {"Browse course roadmap"}
                        </a>
                        <header className={"pricing-roadmap-head"}>
                          <span className={"pricing-roadmap-step"}>
                            {u.step}
                          </span>
                          <span
                            className={`pricing-roadmap-status is-${u.status}`}
                          >
                            {u.statusLabel}
                          </span>
                        </header>
                      </div>
                    </Vs>
                  </div>
                </article>
              )}
              {h && (
                <article
                  className={`pricing-roadmap-card pricing-roadmap-stat-card is-${h.status} animate-on-scroll`}
                  style={{
                    animationDelay: "0.26s",
                  }}
                >
                  <ul
                    className={"pricing-roadmap-stat-list"}
                    aria-label={"DesignCode learning stats"}
                  >
                    {EV.map((p) => (
                      <li key={p.label} className={"pricing-roadmap-stat-line"}>
                        <strong>{p.value}</strong>
                        <span>{p.label}</span>
                        <small>{p.detail}</small>
                      </li>
                    ))}
                  </ul>
                  <p>{h.detail}</p>
                  <header className={"pricing-roadmap-head"}>
                    <span className={"pricing-roadmap-step"}>{h.step}</span>
                    <span className={`pricing-roadmap-status is-${h.status}`}>
                      {h.statusLabel}
                    </span>
                  </header>
                </article>
              )}
              {m && (
                <article
                  className={`pricing-roadmap-card pricing-roadmap-support-card is-${m.status} animate-on-scroll`}
                  style={{
                    animationDelay: "0.42s",
                  }}
                >
                  <h3>{m.title}</h3>
                  <p>{m.detail}</p>
                  <ul
                    className={"pricing-roadmap-feature-list"}
                    aria-label={`${m.title} feature list`}
                  >
                    {m.features.slice(0, 4).map((p) => (
                      <li key={`pricing-roadmap-platform-${p.label}`}>
                        <span className={"pricing-roadmap-feature-label"}>
                          {p.label}
                        </span>
                        <span className={"pricing-roadmap-feature-meta"}>
                          {p.meta}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <header className={"pricing-roadmap-head"}>
                    <span className={"pricing-roadmap-step"}>{m.step}</span>
                    <span className={`pricing-roadmap-status is-${m.status}`}>
                      {m.statusLabel}
                    </span>
                  </header>
                </article>
              )}
              <article
                className={"pricing-roadmap-strip animate-on-scroll"}
                style={{
                  animationDelay: "0.5s",
                }}
              >
                <span className={"pricing-roadmap-strip-label"}>
                  {"Follow the work"}
                </span>
                <div
                  className={"pricing-roadmap-strip-track"}
                  aria-label={"DesignCode social links"}
                >
                  {P5.map((p) => (
                    <a
                      key={`pricing-roadmap-social-${p.label}`}
                      className={"pricing-roadmap-social-link"}
                      href={p.href}
                      target={"_blank"}
                      rel={"noreferrer"}
                      aria-label={`Open ${p.label}`}
                      title={p.label}
                    >
                      {jsxRuntime.jsx(ee, {
                        icon: p.icon,
                        width: 18,
                        height: 18,
                        "aria-hidden": "true",
                      })}
                    </a>
                  ))}
                </div>
              </article>
            </div>
          </section>
          {jsxRuntime.jsx(wg, {
            isLoggedIn: t,
            onRequestLogin: () => Ot(e),
          })}
          <SiteFooter />
        </main>
      </div>
    </div>
  );
}
