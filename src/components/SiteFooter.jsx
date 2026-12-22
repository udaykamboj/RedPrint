import { pressDescription, pressName } from "../press/content.js";
import { appPath } from "@site/paths";
import React from "react";
import { I as ee } from "../recovered/FooterEngravedTerrain-DzLRD0X5.js";
import * as jsxRuntime from "@site/jsx-runtime";
import { V as lT } from "../recovered/FooterEngravedTerrain-DzLRD0X5.js";
import {
  $source_C5 as C5,
  $source_Io as Io,
  $source_LH as LH,
  $source_Mk as Mk,
  $source_NB as NB,
  $source_On as On,
  $source_Qq as Qq,
  $source_Ti as Ti,
  $source_U8 as U8,
  $source_UV as UV,
  $source_WV as WV,
  $source_Wd as Wd,
  $source_Xq as Xq,
  $source_ar as ar,
  $source_cG as cG,
  $source_eb as eb,
  $source_fB as fB,
  $source_jk as jk,
  $source_nt as nt,
  $source_oC as oC,
  $source_r1 as r1,
  $source_ra as ra,
  $source_sG as sG,
  $source_vs as vs,
  $source_vt as vt,
  $source_xk as xk,
} from "../recovered/site.jsx";

const pressNewsletterUrl = import.meta.env.VITE_PRESS_NEWSLETTER_URL;

export default function SiteFooter({ press = false }) {
  const [e, t] = React.useState(""),
    [n, s] = React.useState({
      tone: "",
      message: "",
    }),
    [r, i] = React.useState(!1),
    [o, l] = React.useState("newsletter"),
    [c, d] = React.useState("newsletter"),
    [u, h] = React.useState("idle"),
    [m, p] = React.useState(r1),
    [f, y] = React.useState(!1),
    b = React.useRef(null),
    v = React.useRef(null),
    w = React.useRef(null),
    k = React.useRef(null),
    x = React.useRef({
      active: !1,
      startX: 0,
      startY: 0,
      startFocus: r1,
    }),
    {
      calendarMonthLabel: C,
      calendarCells: T,
      todayDateKey: E,
      calendarEventsByDate: A,
      calendarListItems: I,
    } = press ? LH(new Date(), []) : LH(),
    P = T.filter(Boolean),
    j = P.findIndex((K) => K.dateKey === E),
    N = j >= 0 ? Math.max(0, j - (j % 7)) : 0,
    F = P.slice(N, N + 14),
    S = I.filter((K) => K.status === "upcoming").slice(0, 4),
    M = press ? [] : ra.map((K) => C5(K, Wd)),
    D = Mk(!press),
    R = jk.format(D),
    O = NB.format(D).toUpperCase(),
    _ = [
      {
        id: "newsletter",
        label: "Newsletter",
        icon: "solar:letter-linear",
      },
      {
        id: "calendar",
        label: "Calendar",
        icon: "solar:calendar-mark-linear",
      },
      {
        id: "pricing",
        label: press ? "Articles" : "Pricing",
        icon: press ? "solar:book-bookmark-linear" : "solar:card-2-linear",
      },
      {
        id: "play",
        label: "Play",
        icon: "solar:gamepad-minimalistic-linear",
      },
    ],
    L = {
      newsletter: {
        topLeft: press ? "NEWSLETTER" : "WEEKLY SIGNAL",
        topRight: press ? "RED PRINT PRESS" : `SECTOR-${O}`,
        bottomLeft: press ? "BOOK NEWS" : "DUTY CYCLE 07 DAYS",
        bottomRight: press ? "READING NOTES" : "VARIANCES 03",
      },
      calendar: {
        topLeft: press ? "READING CALENDAR" : "PROGRAM CALENDAR",
        topRight: press ? "RED PRINT PRESS" : "LIVE OPS",
        bottomLeft: press ? "READING DESK" : `${S.length} UPCOMING`,
        bottomRight: C.toUpperCase(),
      },
      pricing: {
        topLeft: press ? "ARTICLE LIBRARY" : "PLAN TABLE",
        topRight: press ? "EDITORIAL INDEX" : "ACCESS MATRIX",
        bottomLeft: press ? "ARTICLES · REFERENCES · GUIDES" : "FREE PRO LIFETIME",
        bottomRight: press ? "RED PRINT PRESS" : "CHECKOUT READY",
      },
      play: {
        topLeft: "PIXEL DEFENSE",
        topRight: "SECTOR 1978",
        bottomLeft: "CANNON ONLINE",
        bottomRight: "INVADERS ACTIVE",
      },
    },
    W = L[o] || L.newsletter,
    V = [
      "footer-newsletter-copy",
      "footer-scanner-panel",
      `is-${c}`,
      u !== "idle" ? `is-${u}` : "",
    ]
      .filter(Boolean)
      .join(" ");
  React.useEffect(
    () => () => {
      (w.current && clearTimeout(w.current),
        k.current && clearTimeout(k.current));
    },
    [],
  );
  const B = (K) => {
      K !== o &&
        (w.current && clearTimeout(w.current),
        l(K),
        h("leaving"),
        (w.current = setTimeout(() => {
          (d(K),
            h("entering"),
            (w.current = setTimeout(() => {
              (h("idle"), (w.current = null));
            }, Qq)));
        }, Xq)));
    },
    G = async (K) => {
      (K.preventDefault(),
        k.current && (clearTimeout(k.current), (k.current = null)));
      const oe = e.trim();
      if (!oe) {
        s({
          tone: "error",
          message: "Add your email first.",
        });
        return;
      }
      (i(!0),
        s({
          tone: "",
          message: "",
        }));
      try {
        (await lT({
          email: oe,
          source: "footer",
          pagePath: typeof window < "u" ? appPath() : "",
          clientUrl: typeof window < "u" ? window.location.href : "",
          referrer: typeof document < "u" ? document.referrer : "",
        }),
          t(""),
          s({
            tone: "success",
            message: "Thanks — your request is logged.",
          }),
          (k.current = setTimeout(() => {
            (s({
              tone: "",
              message: "",
            }),
              (k.current = null));
          }, 4800)));
      } catch (fe) {
        s({
          tone: "error",
          message:
            fe instanceof Error ? fe.message : "Unable to join right now.",
        });
      } finally {
        i(!1);
      }
    },
    Z = sG(m),
    te = (K) => {
      (K.preventDefault(),
        (x.current = {
          active: !0,
          startX: K.clientX,
          startY: K.clientY,
          startFocus: m,
        }),
        K.currentTarget.setPointerCapture(K.pointerId),
        y(!0));
    },
    re = (K) => {
      const oe = x.current;
      if (!oe.active) return;
      const fe = K.clientX - oe.startX,
        Ae = K.clientY - oe.startY,
        ae = On(oe.startFocus + fe * 0.004 + Ae * 0.004, 0, 1);
      p(ae);
    },
    U = (K) => {
      x.current.active &&
        ((x.current.active = !1),
        y(!1),
        K.currentTarget.hasPointerCapture?.(K.pointerId) &&
          K.currentTarget.releasePointerCapture(K.pointerId));
    },
    Y = (K) => {
      if (K.key === "ArrowRight" || K.key === "ArrowDown") {
        (K.preventDefault(), p((oe) => On(oe + 0.04, 0, 1)));
        return;
      }
      (K.key === "ArrowLeft" || K.key === "ArrowUp") &&
        (K.preventDefault(), p((oe) => On(oe - 0.04, 0, 1)));
    };
  return (
    <footer ref={b} className={"footer"}>
      {jsxRuntime.jsx(fB, {
        rootRef: b,
      })}
      <section
        id={"newsletter"}
        className={"footer-newsletter footer-nova-scanner"}
        aria-label={press ? "Red Print Press reader scanner" : "DesignCode scanner"}
      >
        <span className={"footer-nova-beam"} aria-hidden={"true"} />
        <div className={"footer-nova-border"}>
          <div className={"footer-nova-chassis"}>
            {jsxRuntime.jsx(eb, {
              className: "footer-nova-grain",
              coverage: 0.22,
            })}
            <div className={"footer-nova-label"} aria-hidden={"true"}>
              {press ? "Red Print Press" : "DesignCode Scanner"}
            </div>
            <span
              className={"footer-nova-screw footer-nova-screw-top"}
              aria-hidden={"true"}
            />
            <span
              className={"footer-nova-screw footer-nova-screw-bottom"}
              aria-hidden={"true"}
            />
            <div className={"footer-nova-screen-frame"}>
              <div className={"footer-nova-screen"} style={Z}>
                <div className={"footer-nova-matrix"} aria-hidden={"true"} />
                {jsxRuntime.jsx(eb, {
                  className: "footer-nova-screen-grain",
                  coverage: 0.12,
                  fps: 12,
                })}
                <U8 className={"footer-nova-scanbeam"} />
                <span
                  className={"footer-nova-reflection"}
                  aria-hidden={"true"}
                />
                <div className={"footer-nova-hud"}>
                  <div className={"footer-nova-hud-top"} aria-hidden={"true"}>
                    <span>{W.topLeft}</span>
                    <span>{W.topRight}</span>
                  </div>
                  <div
                    id={"footer-scanner-panel"}
                    className={V}
                    data-mode={c}
                    data-target-mode={o}
                  >
                    {c === "newsletter" && (
                      <jsxRuntime.Fragment>
                        <p
                          className={
                            "footer-newsletter-kicker footer-scanner-stagger"
                          }
                          style={{
                            "--scanner-stagger-index": 0,
                          }}
                        >
                          {press ? "Newsletter" : "Weekly Playbook"}
                        </p>
                        <h3
                          id={"footer-newsletter-title"}
                          className={
                            "footer-newsletter-title footer-scanner-stagger"
                          }
                          style={{
                            "--scanner-stagger-index": 1,
                          }}
                        >
                          <span>{press ? "The Red Print Press newsletter" : "Ship better work, every week"}</span>
                        </h3>
                        <p
                          className={
                            "footer-newsletter-subtext footer-scanner-stagger"
                          }
                          style={{
                            "--scanner-stagger-index": 2,
                          }}
                        >
                          {
                            press ? "Book announcements, reading notes, and new essays from the press." : "Weekly lessons on copy, UI, and AI—for designers who publish, not plan."
                          }
                        </p>
                        <form
                          className={
                            "footer-newsletter-form footer-scanner-stagger"
                          }
                          style={{
                            "--scanner-stagger-index": 3,
                          }}
                          action={press ? pressNewsletterUrl || undefined : undefined}
                          method={press ? "post" : undefined}
                          onSubmit={press ? undefined : G}
                        >
                          <label className={"footer-newsletter-input"}>
                            {jsxRuntime.jsx(ee, {
                              icon: "solar:letter-linear",
                              width: 18,
                              height: 18,
                              "aria-hidden": "true",
                            })}
                            <input
                              type={"email"}
                              name="email"
                              value={e}
                              onChange={(K) => {
                                (t(K.target.value),
                                  n.message &&
                                    s({
                                      tone: "",
                                      message: "",
                                    }),
                                  k.current &&
                                    (clearTimeout(k.current),
                                    (k.current = null)));
                              }}
                              placeholder={"you@example.com"}
                              autoComplete={"email"}
                              aria-label={"Email address"}
                              disabled={r || (press && !pressNewsletterUrl)}
                              required={!0}
                            />
                          </label>
                          <button type={"submit"} disabled={r || (press && !pressNewsletterUrl)}>
                            {press ? "Subscribe" : r ? "Joining..." : "Get the playbook"}
                          </button>
                          {n.message ? (
                            <div
                              className={`footer-newsletter-status footer-newsletter-status-${n.tone}`}
                              role={"status"}
                              aria-live={"polite"}
                            >
                              {n.tone === "success" ? (
                                <span
                                  className={"footer-newsletter-confetti"}
                                  aria-hidden={"true"}
                                >
                                  {Array.from(
                                    {
                                      length: 12,
                                    },
                                    (K, oe) => (
                                      <i
                                        key={`footer-newsletter-confetti-${oe}`}
                                      />
                                    ),
                                  )}
                                </span>
                              ) : null}
                              <span
                                className={"footer-newsletter-status-icon"}
                                aria-hidden={"true"}
                              >
                                {jsxRuntime.jsx(ee, {
                                  icon:
                                    n.tone === "success"
                                      ? "solar:check-circle-linear"
                                      : "solar:danger-circle-linear",
                                  width: 18,
                                  height: 18,
                                })}
                              </span>
                              <span className={"footer-newsletter-status-copy"}>
                                <strong>
                                  {n.tone === "success"
                                    ? "Signal received"
                                    : "Transmission paused"}
                                </strong>
                                <span>{n.message}</span>
                              </span>
                            </div>
                          ) : null}
                        </form>
                        {press && !pressNewsletterUrl && (
                          <p className="footer-newsletter-subtext footer-scanner-stagger" style={{ "--scanner-stagger-index": 4 }}>
                            Signup isn’t open yet.
                          </p>
                        )}
                        {!press && <div
                          className={
                            "footer-newsletter-social-proof footer-scanner-stagger"
                          }
                          style={{
                            "--scanner-stagger-index": 5,
                          }}
                        >
                          <div
                            className={"footer-avatar-stack"}
                            aria-hidden={"true"}
                          >
                            {ar.slice(0, 3).map((K) =>
                              jsxRuntime.jsx(
                                vt,
                                {
                                  src: K.avatar,
                                  preferredWidth: 320,
                                  sizes: "48px",
                                  alt: "",
                                  loading: "lazy",
                                  decoding: "async",
                                },
                                K.name,
                              ),
                            )}
                          </div>
                          <p className={"footer-newsletter-social-proof-text"}>
                            {"Join "}
                            <strong>{R}</strong>
                            {" designers and builders"}
                          </p>
                        </div>}
                      </jsxRuntime.Fragment>
                    )}
                    {c === "calendar" && (
                      <div
                        className={"footer-scanner-calendar"}
                        aria-label={press ? "Reading calendar" : "Compact program calendar"}
                      >
                        <div
                          className={
                            "footer-scanner-calendar-head footer-scanner-stagger"
                          }
                          style={{
                            "--scanner-stagger-index": 0,
                          }}
                        >
                          <span>{C}</span>
                          <small>
                            {press ? "Reading calendar" : `${S.length} upcoming`}
                          </small>
                        </div>
                        <div
                          className={"footer-scanner-calendar-grid"}
                          aria-hidden={"true"}
                        >
                          {F.map((K, oe) => {
                            const fe = A[K.dateKey] || [];
                            return (
                              <span
                                key={`footer-calendar-${K.dateKey}`}
                                style={{
                                  "--scanner-stagger-index": oe + 1,
                                }}
                                className={`footer-scanner-calendar-day${K.dateKey === E ? " is-today" : ""}${fe.length ? " has-events" : ""} footer-scanner-stagger`}
                              >
                                {K.dayNumber}
                              </span>
                            );
                          })}
                        </div>
                        {press ? (
                          <a className="press-scanner-calendar-link footer-scanner-stagger" style={{ "--scanner-stagger-index": 9 }} href="/#calendar">
                            Open the full calendar
                          </a>
                        ) : (
                        <div className={"footer-scanner-agenda"}>
                          {S.map((K, oe) => {
                            const fe = Io[K.type];
                            return (
                              <article
                                key={`footer-agenda-${K.id}`}
                                className={
                                  "footer-scanner-agenda-item footer-scanner-stagger"
                                }
                                style={{
                                  "--scanner-stagger-index": oe + 9,
                                }}
                              >
                                <span className={"footer-scanner-agenda-date"}>
                                  {K.dateLabel}
                                </span>
                                <span className={"footer-scanner-agenda-copy"}>
                                  <strong>{K.title}</strong>
                                  <small>
                                    {K.time} {K.timezoneLabel || Ti(K)}
                                  </small>
                                </span>
                                <span
                                  className={`footer-scanner-agenda-type is-${fe.className}`}
                                >
                                  {fe.label}
                                </span>
                              </article>
                            );
                          })}
                        </div>
                        )}
                      </div>
                    )}
                    {c === "pricing" && press && (
                      <>
                        <p className="footer-newsletter-kicker footer-scanner-stagger" style={{ "--scanner-stagger-index": 0 }}>Articles</p>
                        <h3 className="footer-newsletter-title footer-scanner-stagger" style={{ "--scanner-stagger-index": 1 }}>
                          <span>Explore the article library</span>
                        </h3>
                        <p className="footer-newsletter-subtext footer-scanner-stagger" style={{ "--scanner-stagger-index": 2 }}>
                          Browse the original collection of articles, references, and practical guides.
                        </p>
                        <a className="btn-primary press-scanner-article-link footer-scanner-stagger" style={{ "--scanner-stagger-index": 3 }} href="/articles">
                          Browse articles
                        </a>
                      </>
                    )}
                    {c === "pricing" && !press && (
                      <div
                        className={"footer-scanner-pricing"}
                        aria-label={"Compact pricing table"}
                      >
                        <table className={"footer-scanner-pricing-table"}>
                          <thead>
                            <tr>
                              <th>{"Plan"}</th>
                              <th>{"Price"}</th>
                              <th>{"Access"}</th>
                            </tr>
                          </thead>
                          <tbody>
                            {M.map((K, oe) => (
                              <tr
                                key={`footer-pricing-${K.key}`}
                                className={`${K.featured ? "is-featured" : ""} footer-scanner-stagger`}
                                style={{
                                  "--scanner-stagger-index": oe + 1,
                                }}
                              >
                                <td>
                                  <span className={"footer-scanner-plan-name"}>
                                    {jsxRuntime.jsx(ee, {
                                      icon: K.icon,
                                      width: 15,
                                      height: 15,
                                      "aria-hidden": "true",
                                    })}
                                    <strong>{K.name}</strong>
                                  </span>
                                </td>
                                <td>
                                  <strong>{K.newPrice}</strong>
                                  <small>{K.priceCycle}</small>
                                </td>
                                <td>
                                  {K.key === "free"
                                    ? "Preview"
                                    : K.key === "pro"
                                      ? "Member"
                                      : "Lifetime"}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        <p
                          className={
                            "footer-scanner-pricing-note footer-scanner-stagger"
                          }
                          style={{
                            "--scanner-stagger-index": 4,
                          }}
                        >
                          {"Yearly Pro is "}
                          {nt().yearly}
                          {". Lifetime is a one-time "}
                          {nt().lifetime}
                          {" purchase."}
                        </p>
                      </div>
                    )}
                    {c === "play" &&
                      jsxRuntime.jsx(cG, {
                        isActive: o === "play",
                      })}
                  </div>
                  <div
                    className={"footer-nova-hud-bottom"}
                    aria-hidden={"true"}
                  >
                    <span>{W.bottomLeft}</span>
                    <span>{W.bottomRight}</span>
                  </div>
                </div>
              </div>
            </div>
            <div
              className={"footer-nova-controls"}
              role={"group"}
              aria-label={
                press ? "Newsletter, calendar, articles, and play scanner modes" : "Newsletter, calendar, pricing, and play scanner modes"
              }
            >
              <div className={"footer-nova-dial-block"}>
                <div
                  className={`footer-nova-dial-ring${f ? " is-dragging" : ""}`}
                  style={Z}
                  role={"slider"}
                  aria-label={"Focus dial"}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(m * 100)}
                  aria-valuetext={`Grid dot size ${Math.round(m * 100)} percent`}
                  tabIndex={0}
                  onPointerDown={te}
                  onPointerMove={re}
                  onPointerUp={U}
                  onPointerCancel={U}
                  onKeyDown={Y}
                >
                  <span className={"footer-nova-dial"}>
                    <span className={"footer-nova-dial-notch"} />
                  </span>
                  <span className={"footer-nova-dial-gloss"} />
                </div>
                <p>
                  {"FOCUS"}
                  <br />
                  {"DIAL"}
                </p>
                <span className={"footer-nova-led"} aria-hidden={"true"} />
              </div>
              <div className={"footer-nova-mode-tray"}>
                {_.map((K) => {
                  const oe = o === K.id;
                  return (
                    <button
                      key={`footer-nova-menu-${K.id}`}
                      type={"button"}
                      className={`footer-nova-mode ${oe ? "is-active" : ""}`}
                      aria-pressed={oe}
                      aria-controls={"footer-scanner-panel"}
                      onClick={() => B(K.id)}
                    >
                      {jsxRuntime.jsx(ee, {
                        icon: K.icon,
                        width: 14,
                        height: 14,
                        "aria-hidden": "true",
                      })}
                      {K.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        <a href={press ? "/submissions" : "/pricing"} className={"footer-nova-link"}>
          {!press && vs() &&
            jsxRuntime.jsx(oC, {
              className: "is-footer-nova",
            })}
          <span className={"footer-nova-link-copy"}>
            {press ? "Proposal guide" : <>{vs() ? "Black Friday · " : ""}{nt().lifetime}{" Lifetime or "}{nt().yearly}{"/year"}</>}
          </span>
          {jsxRuntime.jsx(ee, {
            icon: "solar:arrow-right-up-linear",
            width: 14,
            height: 14,
            "aria-hidden": "true",
          })}
        </a>
      </section>
      <section
        className={"footer-engraved"}
        ref={v}
        aria-label={press ? "Red Print Press site links" : "DesignCode site links"}
      >
        <div className={"footer-engraved-content"}>
          <div className={"footer-engraved-col footer-engraved-brand"}>
            <a className={"footer-engraved-mark brand-case rp-brand-footer"} href={"/"}>
              <img src="/redprint-icon.svg" alt="" aria-hidden="true" />
              <span className={"rp-wordmark"}>{"redprint"}</span>
            </a>
            <p className={"footer-engraved-tagline"}>
              {
                press ? pressDescription : "Join 120,000 people to learn how to prompt better user interfaces and ship top-tier products. Stand out from a sea of AI slops."
              }
            </p>
            {!press && <ul className={"footer-engraved-social"}>
              {UV.map((K) => (
                <li key={K.label}>
                  <a
                    href={K.href}
                    className={"footer-engraved-social-link"}
                    aria-label={K.label}
                  >
                    {jsxRuntime.jsx(ee, {
                      icon: K.icon,
                      width: 18,
                      height: 18,
                      "aria-hidden": "true",
                    })}
                  </a>
                </li>
              ))}
            </ul>}
            <p className={"footer-engraved-copy brand-case"}>
              {press ? `© ${new Date().getFullYear()} ${pressName}` : "© 2026 DesignCode. All rights reserved."}
            </p>
          </div>
          {WV.map((K) => (
            <div key={K.title} className={"footer-engraved-col"}>
              <h3 className={K.title === "DesignCode" ? "brand-case" : ""}>
                {K.title}
              </h3>
              <ul>
                {K.links.map((oe) => (
                  <li key={oe.label}>
                    <a href={oe.href} className={"footer-engraved-link"}>
                      {oe.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {jsxRuntime.jsx(xk, {
          rootRef: v,
        })}
      </section>
    </footer>
  );
}
