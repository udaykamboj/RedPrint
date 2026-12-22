import { r as React, j as jsxRuntime } from "../recovered/runtime.js";
import { I as d } from "../recovered/FooterEngravedTerrain-DzLRD0X5.js";
import { S as b, g as w } from "../recovered/site.jsx";
const v = [
    {
      id: "logo",
      name: "Primary logo",
      description:
        "Our gradient symbol with the DesignCode name. The first choice for partner pages, articles, and presentations.",
      kind: "lockup",
      featured: !0,
    },
    {
      id: "logo-mono",
      name: "Monochrome logo",
      description:
        "A solid version for small placements, print, and single-color layouts.",
      kind: "lockup",
    },
    {
      id: "symbol",
      name: "Gradient symbol",
      description:
        "The signature mark, for places where the DesignCode name already appears.",
      kind: "symbol",
    },
    {
      id: "symbol-mono",
      name: "Monochrome symbol",
      description:
        "A simple, high-contrast mark that stays clear at smaller sizes.",
      kind: "symbol",
    },
    {
      id: "symbol-outline",
      name: "Outline symbol",
      description:
        "Our outlined mark for larger placements with room for the details.",
      kind: "symbol",
    },
  ],
  h = (r, a) =>
    r === "symbol"
      ? "/redprint-icon.svg"
      : r === "symbol-outline"
        ? `/press/redprint-icon-outline-${a}.svg`
        : `/press/redprint-icon-mono-${a}.svg`,
  g =
    "DesignCode teaches designers and developers to build websites, interfaces, and apps with design, code, and AI. Through practical courses, tutorials, templates, and live sessions, we help people turn ideas into polished products.";
function m({ href: r, children: a, label: n, className: i = "" }) {
  return (
    <a className={`press-download ${i}`} href={r} download={!0} aria-label={n}>
      {a}
      {jsxRuntime.jsx(d, {
        icon: "solar:download-minimalistic-linear",
        width: 16,
        "aria-hidden": "true",
      })}
    </a>
  );
}
function f({ pathname: r = "/press", isLoggedIn: a = !1, userEmail: n = "" }) {
  const [i, t] = React.useState("dark"),
    [x, c] = React.useState(""),
    l = i === "dark" ? "white" : "black";
  async function u() {
    try {
      (await navigator.clipboard.writeText(g), c("Description copied."));
    } catch {
      c("Copy unavailable. You can select and copy the description below.");
    }
  }
  return (
    <div className="page press-page">
      <div className="app-shell">
        {jsxRuntime.jsx(b, {
          pathname: r,
          isLoggedIn: a,
          userEmail: n,
          subNavKey: "press",
        })}
        <main id="top">
          <section
            className="press-hero press-container"
            aria-labelledby="press-title"
          >
            <div className="press-hero-copy">
              <p className="press-eyebrow">
                <span />
                {" PRESS & BRAND ASSETS"}
              </p>
              <h1 id="press-title">
                {"A little DesignCode."}
                <br />
                <span>{"Ready to share."}</span>
              </h1>
              <p className="press-lede">
                {
                  "Writing about us or building something together? Here are our logos and a few simple guidelines to help you get it right."
                }
              </p>
              {jsxRuntime.jsx(m, {
                className: "press-download-primary",
                href: "/press/designcode-brand-kit.zip",
                label: "Download the complete DesignCode brand kit as a ZIP",
                children: "Download brand kit",
              })}
              <p className="press-file-note">
                {"SVG + PNG · Light & dark versions · Guidelines included"}
              </p>
            </div>
            <div className="press-hero-art" aria-hidden="true">
              <span className="press-art-label">{"DESIGN MEETS CODE"}</span>
              <div className="press-art-cross press-art-cross-top" />
              <img src="/redprint-icon.svg" alt="" width="114" height="143" />
              <div className="press-art-cross press-art-cross-bottom" />
              <span className="press-art-caption">{"THE DESIGNCODE MARK"}</span>
            </div>
          </section>
          <section
            id="logos"
            className="press-assets press-container"
            aria-labelledby="press-logos-title"
          >
            <div className="press-section-heading">
              <div>
                <p className="press-eyebrow">{"01 / THE LOGOS"}</p>
                <h2 id="press-logos-title">{"Make yourself at home."}</h2>
                <p>
                  {
                    "Choose a version for your background. Every download is transparent."
                  }
                </p>
              </div>
              <div
                className="press-preview-control"
                role="group"
                aria-label="Logo preview background"
              >
                <button
                  type="button"
                  aria-pressed={i === "dark"}
                  onClick={() => t("dark")}
                >
                  <span className="press-swatch press-swatch-dark" />
                  {" On dark"}
                </button>
                <button
                  type="button"
                  aria-pressed={i === "light"}
                  onClick={() => t("light")}
                >
                  <span className="press-swatch press-swatch-light" />
                  {" On light"}
                </button>
              </div>
            </div>
            <div className="press-asset-grid">
              {v.map((e, j) => (
                <article
                  key={e.id}
                  className={`press-asset${e.featured ? " press-asset-featured" : ""}`}
                >
                  <div
                    className={`press-asset-preview press-preview-${i} press-preview-${e.kind}`}
                  >
                    <span className="press-preview-index" aria-hidden="true">
                      {"RP—0"}
                      {j + 1}
                    </span>
                    {e.kind === "lockup" ? (
                      <span
                        className={`rp-logo${e.id === "logo-mono" ? (l === "white" ? " rp-logo-mono-white" : " rp-logo-mono-black") : ""}`}
                        style={{
                          "--rp-size": e.featured ? "clamp(32px, 4.2vw, 54px)" : "clamp(26px, 3vw, 38px)",
                          color: l === "white" ? "#ffffff" : "#050608",
                        }}
                      >
                        {"redprint"}
                      </span>
                    ) : (
                      <img
                        src={h(e.id, l)}
                        alt={`${e.name}, ${l} version`}
                        width="102"
                        height="128"
                      />
                    )}
                    <span className="press-preview-caption">
                      {l === "white" ? "White" : "Black"}
                      {" / Transparent"}
                    </span>
                  </div>
                  <div className="press-asset-details">
                    <div>
                      <h3>{e.name}</h3>
                      <p>{e.description}</p>
                    </div>
                    <div
                      className="press-formats"
                      aria-label={`${e.name} downloads`}
                    >
                      {["svg"].map((o) =>
                        jsxRuntime.jsx(
                          m,
                          {
                            href: h(e.id, l),
                            label: `Download ${l} ${e.name.toLowerCase()} as ${o.toUpperCase()}`,
                            children: o.toUpperCase(),
                          },
                          o,
                        ),
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="press-format-guide">
              <p>
                <span>{"SVG"}</span>
                {
                  " Scales to any size. Best for websites, design tools, and print."
                }
              </p>
              <p>
                <span>{"PNG"}</span>
                {
                  " Ready for slides and social posts. Logos are 2,048 px wide; symbols are 1,024 px."
                }
              </p>
            </div>
          </section>
          <section
            id="guidelines"
            className="press-guidelines press-container"
            aria-labelledby="press-guidelines-title"
          >
            <div className="press-section-heading">
              <div>
                <p className="press-eyebrow">
                  {"02 / A FEW SIMPLE GUIDELINES"}
                </p>
                <h2 id="press-guidelines-title">
                  {"Give the logo room to be itself."}
                </h2>
                <p>
                  {
                    "A little care keeps DesignCode recognizable wherever it appears."
                  }
                </p>
              </div>
            </div>
            <div className="press-guideline-grid">
              <article className="press-guideline">
                <div
                  className="press-guideline-visual press-clearspace"
                  aria-hidden="true"
                >
                  <div>
                    <img
                      src="/press/redprint-icon-mono-white.svg"
                      alt=""
                      width="102"
                      height="128"
                    />
                  </div>
                  <span>{"¼ mark width on every side"}</span>
                </div>
                <h3>
                  <span>{"01"}</span>
                  {" Keep some clear space"}
                </h3>
                <p>
                  {
                    "Leave at least a quarter of the symbol’s width around the artwork. Keep text, other logos, and the edge of your layout outside that space."
                  }
                </p>
              </article>
              <article className="press-guideline">
                <div
                  className="press-guideline-visual press-size-guide"
                  aria-hidden="true"
                >
                  <div>
                    <span className="rp-logo rp-logo-mono-white" style={{ "--rp-size": "22px", color: "#fff" }}>{"redprint"}</span>
                    <span>{"128 px wide"}</span>
                  </div>
                  <div>
                    <img
                      src="/press/redprint-icon-mono-white.svg"
                      alt=""
                      width="26"
                      height="32"
                    />
                    <span>{"32 px wide"}</span>
                  </div>
                </div>
                <h3>
                  <span>{"02"}</span>
                  {" Make it easy to read"}
                </h3>
                <p>
                  {
                    "Keep the full logo at least 128 px wide and the symbol at least 32 px wide. Use the solid version at small sizes; keep the outline symbol at least 64 px wide."
                  }
                </p>
              </article>
              <article className="press-guideline">
                <div
                  className="press-guideline-visual press-contrast-guide"
                  aria-hidden="true"
                >
                  <div>
                    <img
                      src="/press/redprint-icon-mono-white.svg"
                      alt=""
                      width="57"
                      height="72"
                    />
                  </div>
                  <div>
                    <img
                      src="/press/redprint-icon-mono-black.svg"
                      alt=""
                      width="57"
                      height="72"
                    />
                  </div>
                </div>
                <h3>
                  <span>{"03"}</span>
                  {" Choose a clear background"}
                </h3>
                <p>
                  {
                    "Use the white artwork on dark backgrounds and black artwork on light backgrounds. Avoid busy photos or colors that make any part of the logo disappear."
                  }
                </p>
              </article>
              <article className="press-guideline">
                <div
                  className="press-guideline-visual press-original-guide"
                  aria-hidden="true"
                >
                  <img
                    src="/press/redprint-icon-mono-white.svg"
                    alt=""
                    width="67"
                    height="84"
                  />
                  {jsxRuntime.jsx(d, {
                    icon: "solar:check-circle-linear",
                    width: 22,
                  })}
                </div>
                <h3>
                  <span>{"04"}</span>
                  {" Stay true to the original"}
                </h3>
                <p>
                  {
                    "Use the supplied files as they are. Keep their proportions, colors, and spacing. Avoid stretching, rotating, adding effects, or recreating the lettering."
                  }
                </p>
              </article>
            </div>
            <p className="press-name-note">
              {"In writing, it’s "}
              <strong>{"DesignCode"}</strong>
              {" — one word, with a capital D and C. Link to "}
              <a href="https://designcode.io">{"designcode.io"}</a>
              {" when you can."}
            </p>
          </section>
          <section
            id="about"
            className="press-about press-container"
            aria-labelledby="press-about-title"
          >
            <div>
              <p className="press-eyebrow">{"03 / IN A FEW WORDS"}</p>
              <h2 id="press-about-title">{"A short introduction."}</h2>
              <p className="press-about-hint">
                {"For your article, partner page, or event listing."}
              </p>
              <button className="press-download" type="button" onClick={u}>
                {"Copy description "}
                {jsxRuntime.jsx(d, {
                  icon: "solar:copy-linear",
                  width: 16,
                  "aria-hidden": "true",
                })}
              </button>
              <p className="press-copy-status" role="status">
                {x}
              </p>
            </div>
            <div className="press-about-copy">
              <p>{g}</p>
              <a href="/faq#sessions-support">
                {"Need something else? Get in touch "}
                {jsxRuntime.jsx(d, {
                  icon: "solar:arrow-right-up-linear",
                  width: 16,
                  "aria-hidden": "true",
                })}
              </a>
            </div>
          </section>
        </main>
        {jsxRuntime.jsx(w, {})}
      </div>
    </div>
  );
}
export { f as PressPage };
