import { r as React, j as jsxRuntime } from "../recovered/runtime.js";
import {
  a as E,
  o as $,
  I as l,
  C as R,
  g as Y,
  b as H,
  f as V,
  c as B,
  d as W,
  e as G,
} from "../recovered/FooterEngravedTerrain-DzLRD0X5.js";
import J from "../recovered/FooterEngravedTerrain-CdDuOeK_.js";
const T = "/slack",
  D = [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Courses",
      href: "/courses",
    },
    {
      label: "Tutorials",
      href: "/tutorials",
    },
    {
      label: "Vault",
      href: "/templates",
    },
    {
      label: "Customers",
      href: "/customers",
    },
    {
      label: "Events",
      href: "/calendar",
    },
    {
      label: "Pricing",
      href: "/pricing",
    },
  ],
  Q = [
    {
      title: "DesignCode",
      links: [
        {
          label: "Home",
          href: "/",
        },
        {
          label: "Articles",
          href: "/articles",
        },
        {
          label: "Events",
          href: "/calendar",
        },
        {
          label: "Newsletter",
          href: "/#newsletter",
        },
        {
          label: "FAQ",
          href: "/faq",
        },
        {
          label: "DesignCode MCP",
          href: "/mcp",
        },
        {
          label: "Product Pass",
          href: "/product-pass",
        },
        {
          label: "Pricing",
          href: "/pricing",
        },
      ],
    },
    {
      title: "Vault",
      links: [
        {
          label: "Tutorials",
          href: "/tutorials",
        },
        {
          label: "Courses",
          href: "/courses",
        },
        {
          label: "Livestreams",
          href: "/livestreams",
        },
        {
          label: "Landing Pages",
          href: "/templates/collection/html-landing-pages",
        },
        {
          label: "Figma Files",
          href: "/templates/collection/figma-files",
        },
        {
          label: "Agent Skills",
          href: "/templates/collection/agent-skills",
        },
      ],
    },
    {
      title: "Tools",
      links: [
        {
          label: "DesignCode",
          href: "https://designcode.io",
        },
        {
          label: "Aura",
          href: "https://aura.build",
        },
        {
          label: "Neuform",
          href: "https://neuform.ai",
        },
        {
          label: "DreamCut",
          href: "https://dreamcut.ai",
        },
        {
          label: "ASC11",
          href: "https://asc11.com",
        },
        {
          label: "SVG Pattern",
          href: "https://svg.designcode.io",
        },
      ],
    },
    {
      title: "Legal",
      links: [
        {
          label: "Terms",
          href: "/terms",
        },
        {
          label: "Privacy",
          href: "/privacy",
        },
        {
          label: "Cookies",
          href: "/cookies",
        },
        {
          label: "Support",
          href: "/faq#sessions-support",
        },
      ],
    },
  ];
function z({ isLoggedIn: s = !1 }) {
  const [a, r] = React.useState(!1);
  return (
    React.useEffect(() => {
      if (!a) return;
      const n = document.body.style.overflow,
        d = (h) => {
          h.key === "Escape" && r(!1);
        };
      return (
        (document.body.style.overflow = "hidden"),
        window.addEventListener("keydown", d),
        () => {
          ((document.body.style.overflow = n),
            window.removeEventListener("keydown", d));
        }
      );
    }, [a]),
    (
      <header
        className={`site-header slack-site-header${a ? " is-mobile-nav-open" : ""}`}
      >
        <nav className="top-nav" aria-label="Main navigation">
          <a href="/" className="brand rp-brand" aria-label="Red Print Press home">
            <span className="brand-mark" aria-hidden="true">
              <img src="/redprint-icon.svg" alt="" />
            </span>
            <span className="brand-text">
              <span className="brand-text-label rp-wordmark">{"redprint"}</span>
            </span>
          </a>
          <div className="nav-links">
            {D.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </div>
          <div className="nav-actions">
            <button
              type="button"
              className={`specular-button nav-cta site-header-menu-toggle${a ? " is-open" : ""}`}
              aria-expanded={a}
              aria-controls="slack-site-mobile-nav"
              aria-label={a ? "Close menu" : "Open menu"}
              onClick={() => r((n) => !n)}
            >
              <span className="specular-button__label" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
            <a
              className="nav-cta nav-cta-login"
              href={s ? "/account" : `/login?next=${encodeURIComponent(T)}`}
            >
              {s ? "Account" : "Login"}
            </a>
          </div>
        </nav>
        {a ? (
          <div className="site-mobile-nav is-open" id="slack-site-mobile-nav">
            <button
              type="button"
              className="site-mobile-nav-backdrop"
              aria-label="Close menu"
              onClick={() => r(!1)}
            />
            <div
              className="site-mobile-nav-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
            >
              <div className="site-mobile-nav-group">
                <p className="site-mobile-nav-label">{"Browse"}</p>
                {D.map((n, d) => (
                  <a
                    key={n.href}
                    href={n.href}
                    style={{
                      "--nav-item-index": d + 1,
                    }}
                  >
                    <span className="site-mobile-nav-item-label">
                      {n.label}
                    </span>
                    <span
                      className="site-mobile-nav-item-arrow"
                      aria-hidden="true"
                    >
                      {jsxRuntime.jsx(l, {
                        icon: "solar:alt-arrow-right-linear",
                        width: 14,
                        height: 14,
                      })}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </header>
    )
  );
}
function K() {
  const s = React.useRef(null);
  return (
    <footer className="footer slack-site-footer">
      <section
        className="footer-engraved"
        ref={s}
        aria-label="DesignCode site links"
      >
        <div className="footer-engraved-content">
          <div className="footer-engraved-col footer-engraved-brand">
            <a className="footer-engraved-mark brand-case rp-brand-footer" href="/">
              <img src="/redprint-icon.svg" alt="" aria-hidden="true" />
              <span className="rp-wordmark">{"redprint"}</span>
            </a>
            <p className="footer-engraved-tagline">
              {
                "Join 120,000 people to learn how to prompt better user interfaces and ship top-tier products. Stand out from a sea of AI slops."
              }
            </p>
            <p className="footer-engraved-copy brand-case">
              {"© 2026 DesignCode. All rights reserved."}
            </p>
          </div>
          {Q.map((a) => (
            <div key={a.title} className="footer-engraved-col">
              <h3 className={a.title === "DesignCode" ? "brand-case" : ""}>
                {a.title}
              </h3>
              <ul>
                {a.links.map((r) => (
                  <li key={r.label}>
                    <a href={r.href} className="footer-engraved-link">
                      {r.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <J rootRef={s} />
      </section>
    </footer>
  );
}
const P = (s = "") => {
    if (!s) return "";
    const a = new Date(s);
    return Number.isNaN(a.getTime())
      ? ""
      : new Intl.DateTimeFormat("en", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }).format(a);
  },
  X = (s = null) =>
    s
      ? s.status === "active"
        ? {
            icon: "solar:verified-check-bold",
            eyebrow: "Access active",
            title: "You’re in the member channel.",
            body: s.lastSlackActivityAt
              ? `Your latest recorded participation was ${P(s.lastSlackActivityAt)}.`
              : "Your Slack guest account is connected to this membership.",
            tone: "success",
          }
        : s.status === "pending"
          ? {
              icon: "solar:letter-opened-linear",
              eyebrow: "Request received",
              title: "We’ll verify and send the invitation.",
              body: `The invitation will go to ${s.requestedEmail}.`,
              tone: "pending",
            }
          : s.status === "removal_required"
            ? {
                icon: "solar:shield-warning-linear",
                eyebrow: "Access review",
                title: "Your Slack access needs an account check.",
                body: "Renew your membership if needed, then submit a new request below.",
                tone: "warning",
              }
            : {
                icon: "solar:restart-linear",
                eyebrow: "Access ended",
                title: "You can request access again.",
                body:
                  s.removalReason === "inactive_30_days"
                    ? "The previous guest access was removed after 30 days without recorded channel participation."
                    : "The previous guest access ended with the associated membership.",
                tone: "neutral",
              }
      : null;
function ae() {
  const [s, a] = React.useState(!1),
    [r, n] = React.useState(null),
    [d, h] = React.useState(!1),
    [f, y] = React.useState(null),
    [o, x] = React.useState(null),
    [w, g] = React.useState(""),
    [v, I] = React.useState(!1),
    [M, N] = React.useState(!1),
    [j, q] = React.useState(!1),
    [m, p] = React.useState("");
  (React.useEffect(() => {
    document.title = "Private Slack Community | DesignCode";
    const i =
      "Request access to the private DesignCode member community on Slack.";
    let c = document.querySelector('meta[name="description"]');
    (c ||
      ((c = document.createElement("meta")),
      c.setAttribute("name", "description"),
      document.head.appendChild(c)),
      c.setAttribute("content", i));
  }, []),
    React.useEffect(() => {
      if (!E) {
        a(!0);
        return;
      }
      return $(E, (i) => {
        (n(i || null), g((c) => c || i?.email || ""), a(!0));
      });
    }, []),
    React.useEffect(() => {
      if (!s || !r) {
        (y(null), x(null));
        return;
      }
      let i = !0;
      return (
        (async () => {
          (h(!0), p(""));
          try {
            const b = await Y(r, !0),
              U = H(r, b.claims || {}),
              [_, S] = await Promise.all([V(U), B()]);
            if (!i) return;
            const F = _?.payload || null,
              A = W(F, b.claims || {});
            y({
              ...A,
              active: !!(
                S?.payload?.membershipActive && A.canAccessMemberLibrary
              ),
            });
            const k = S?.payload?.request || null;
            (x(k), k?.requestedEmail && g(k.requestedEmail));
          } catch (b) {
            if (!i) return;
            p(b?.message || "Unable to verify your membership right now.");
          } finally {
            i && h(!1);
          }
        })(),
        () => {
          i = !1;
        }
      );
    }, [s, r]));
  const u = React.useMemo(() => X(o), [o]),
    C = !!(
      r &&
      f?.active &&
      (M || !o || o.status === "removed" || o.status === "removal_required")
    ),
    L = async (i) => {
      if ((i.preventDefault(), !(!f?.active || j))) {
        (q(!0), p(""));
        try {
          const c = await G({
            slackEmail: w,
            rulesAccepted: v,
          });
          (x(c?.payload?.request || null), N(!1));
        } catch (c) {
          p(c?.message || "Unable to submit the invitation request.");
        } finally {
          q(!1);
        }
      }
    },
    O = `/login?next=${encodeURIComponent(T)}`;
  return (
    <main className="slack-request-page">
      {jsxRuntime.jsx(z, {
        isLoggedIn: !!r,
      })}
      <section className="slack-request-shell">
        <div className="slack-request-intro">
          <span className="slack-request-kicker">
            {jsxRuntime.jsx(l, {
              icon: "simple-icons:slack",
              width: 17,
              "aria-hidden": "true",
            })}
            {"Included with membership"}
          </span>
          <h1>
            {"Private Slack."}
            <br />
            {"One focused channel."}
          </h1>
          <p>
            {
              "Ask questions, share what you build, and connect with other DesignCode members without exposing the rest of the team workspace."
            }
          </p>
          <div className="slack-request-channel-card">
            <R />
            <div className="slack-request-channel-icon">
              {jsxRuntime.jsx(l, {
                icon: "solar:hashtag-square-bold",
                width: 26,
                "aria-hidden": "true",
              })}
            </div>
            <div className="slack-request-channel-copy">
              <span>{"Private channel"}</span>
              <strong>{"designcode-members"}</strong>
            </div>
            <span className="slack-request-channel-badge">
              {"Guest access"}
            </span>
          </div>
          <ul className="slack-request-benefits">
            <li>
              {jsxRuntime.jsx(l, {
                icon: "solar:lock-keyhole-minimalistic-linear",
                width: 18,
                "aria-hidden": "true",
              })}
              {"Only verified members are invited"}
            </li>
            <li>
              {jsxRuntime.jsx(l, {
                icon: "solar:chat-round-dots-linear",
                width: 18,
                "aria-hidden": "true",
              })}
              {"Threads keep questions and feedback organized"}
            </li>
            <li>
              {jsxRuntime.jsx(l, {
                icon: "solar:shield-check-linear",
                width: 18,
                "aria-hidden": "true",
              })}
              {"Access follows your DesignCode membership"}
            </li>
          </ul>
        </div>
        <div className="slack-request-panel">
          <R />
          {!s || d ? (
            <div
              className="slack-request-loading"
              role="status"
              aria-live="polite"
            >
              <span className="slack-request-spinner" aria-hidden="true" />
              <strong>{"Checking membership"}</strong>
              <p>
                {
                  "Connecting your DesignCode account to the invitation request."
                }
              </p>
            </div>
          ) : r ? (
            f?.active ? (
              u && !C ? (
                <div className={`slack-request-state is-${u.tone}`}>
                  <span className="slack-request-panel-icon">
                    {jsxRuntime.jsx(l, {
                      icon: u.icon,
                      width: 30,
                      "aria-hidden": "true",
                    })}
                  </span>
                  <span className="slack-request-panel-kicker">
                    {u.eyebrow}
                  </span>
                  <h2>{u.title}</h2>
                  <p>{u.body}</p>
                  {o?.membershipExpiresAt ? (
                    <div className="slack-request-meta-row">
                      <span>{"Current membership period"}</span>
                      <strong>
                        {"Through "}
                        {P(o.membershipExpiresAt)}
                      </strong>
                    </div>
                  ) : null}
                  {o.status === "pending" ? (
                    <button
                      className="slack-request-secondary"
                      type="button"
                      onClick={() => N(!0)}
                    >
                      {"Change invitation email"}
                    </button>
                  ) : null}
                </div>
              ) : (
                <form className="slack-request-form" onSubmit={L}>
                  <span className="slack-request-panel-kicker">
                    {"Invitation request"}
                  </span>
                  <h2>{"Where should Slack send your invite?"}</h2>
                  <p>
                    {
                      "You can use a personal email even if it differs from your DesignCode login."
                    }
                  </p>
                  <label className="slack-request-field">
                    <span>{"Slack email"}</span>
                    <span className="slack-request-input-wrap">
                      {jsxRuntime.jsx(l, {
                        icon: "solar:letter-linear",
                        width: 19,
                        "aria-hidden": "true",
                      })}
                      <input
                        type="email"
                        autoComplete="email"
                        value={w}
                        onChange={(i) => g(i.target.value)}
                        placeholder="you@example.com"
                        required={!0}
                      />
                    </span>
                  </label>
                  <label className="slack-request-consent">
                    <input
                      type="checkbox"
                      checked={v}
                      onChange={(i) => I(i.target.checked)}
                      required={!0}
                    />
                    <span>
                      {
                        "I understand that access ends when my membership expires and may be removed after 30 days without a recorded message or reaction in the channel."
                      }
                    </span>
                  </label>
                  {m ? (
                    <p className="slack-request-error" role="alert">
                      {m}
                    </p>
                  ) : null}
                  <button
                    className="slack-request-primary"
                    type="submit"
                    disabled={j || !v}
                  >
                    {j ? "Submitting…" : "Request invitation"}
                    {jsxRuntime.jsx(l, {
                      icon: "solar:arrow-right-linear",
                      width: 18,
                      "aria-hidden": "true",
                    })}
                  </button>
                  <small>
                    {
                      "Requests are checked against your current membership before an invitation is issued."
                    }
                  </small>
                </form>
              )
            ) : (
              <div className="slack-request-gate">
                <span className="slack-request-panel-icon is-warning">
                  {jsxRuntime.jsx(l, {
                    icon: "solar:shield-warning-linear",
                    width: 28,
                    "aria-hidden": "true",
                  })}
                </span>
                <span className="slack-request-panel-kicker">
                  {"Membership required"}
                </span>
                <h2>{"This account doesn’t have active member access."}</h2>
                <p>
                  {
                    "Join or renew DesignCode, then return here with the same account to request the private Slack invitation."
                  }
                </p>
                <a className="slack-request-primary" href="/pricing">
                  {"View membership"}
                  {jsxRuntime.jsx(l, {
                    icon: "solar:arrow-right-linear",
                    width: 18,
                    "aria-hidden": "true",
                  })}
                </a>
              </div>
            )
          ) : (
            <div className="slack-request-gate">
              <span className="slack-request-panel-icon">
                {jsxRuntime.jsx(l, {
                  icon: "solar:user-check-rounded-linear",
                  width: 28,
                  "aria-hidden": "true",
                })}
              </span>
              <span className="slack-request-panel-kicker">
                {"Member verification"}
              </span>
              <h2>{"Sign in before requesting access."}</h2>
              <p>
                {
                  "We use your DesignCode account to confirm that the membership is currently active."
                }
              </p>
              <a className="slack-request-primary" href={O}>
                {"Sign in to DesignCode"}
                {jsxRuntime.jsx(l, {
                  icon: "solar:arrow-right-linear",
                  width: 18,
                  "aria-hidden": "true",
                })}
              </a>
            </div>
          )}
          {m && !C ? (
            <p className="slack-request-error is-standalone" role="alert">
              {m}
            </p>
          ) : null}
        </div>
      </section>
      <K />
    </main>
  );
}
export { ae as default };
