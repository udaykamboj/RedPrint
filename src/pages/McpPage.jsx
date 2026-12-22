import { r as React, j as jsxRuntime } from "../recovered/runtime.js";
import { I as M, h as k } from "../recovered/FooterEngravedTerrain-DzLRD0X5.js";
import {
  b as D,
  I,
  S as E,
  d4 as R,
  d5 as r,
  d6 as O,
  g as _,
  $ as A,
} from "../recovered/site.jsx";
const U = "designcode_project";
function q(o) {
  return (
    `Use the DesignCode MCP to help me with my project. If I need to connect, guide me through setup for this agent. Search the library and read the relevant sources. Link to what you use, suggest a next step and give me one short exercise.

My project or question: ` + o
  );
}
const T = {
    search_library:
      "Search titles, descriptions, and tags. Use short keywords, optionally filter by category. Pass nextOffset to continue.",
    list_lessons:
      "List lessons in curriculum order. Optionally find an exact phrase across lesson notes and transcripts. Follow nextOffset for more lessons.",
    read_reference:
      "Read the lesson notes, transcript, Vault prompt, shared source, skill instructions, or webinar notes for a search result. Use find to locate a passage and nextOffset to continue.",
    my_homework:
      "Read your latest saved assignment and available prompt for a lesson from search_library.",
  },
  g =
    "https://us-central1-designcodeio.cloudfunctions.net".replace(/\/$/, "") +
    "/designcodeMcp",
  C = {
    claude: {
      name: "Claude Code",
      icon: "solar:code-square-linear",
      description:
        "Use course notes, skills and templates while you work in the terminal.",
      guidance:
        "Set DESIGNCODE_MCP_TOKEN to your access key in the environment where you run Claude Code. Run this command in your project, then open /mcp in Claude Code to check the connection.",
      command:
        "claude mcp add --scope project --transport http designcode " +
        g +
        " --header 'Authorization: Bearer ${DESIGNCODE_MCP_TOKEN}'",
      documentation: "https://code.claude.com/docs/en/mcp",
    },
    codex: {
      name: "Codex",
      logo: "/brand/codex-logo-128.webp",
      description:
        "Bring DesignCode references into the project you’re building with Codex.",
      guidance:
        "Set DESIGNCODE_MCP_TOKEN to your access key in the environment used by Codex. Run this command, restart Codex and check that designcode appears in your MCP settings.",
      command:
        "codex mcp add designcode --url " +
        g +
        " --bearer-token-env-var DESIGNCODE_MCP_TOKEN",
      config:
        `[mcp_servers.designcode]
url = "` +
        g +
        `"
bearer_token_env_var = "DESIGNCODE_MCP_TOKEN"`,
    },
    desktop: {
      name: "Claude Code Desktop",
      logo: "/images/macos-app-icons/claude.png",
      description:
        "Use the member library in the Code tab of the Claude desktop app.",
      guidance:
        "Open the Code tab and choose a local project. Under Customize → Connectors, add a custom web connector named DesignCode. Use the server URL below and add Authorization under Request headers, with Bearer followed by a space and your personal access key. Enable the connector in your session.",
      documentation:
        "https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp",
    },
    other: {
      name: "Other agents",
      guidance:
        "Add a Streamable HTTP MCP server named designcode in your agent’s MCP settings. Paste the server URL below and enter your personal access key in its bearer token field. If it asks for a header, use Authorization with the value Bearer followed by a space and your key.",
    },
  },
  w = q("[Describe your project or ask a question.]"),
  F = [
    {
      id: "access",
      question: "How do I enable publishing?",
      answer:
        "Sign in with your staff account. Select “Include course publishing” when you create or replace your access key, then add that key to your assistant.",
    },
    {
      id: "outline",
      question: "What should I give my assistant?",
      answer:
        "Start with the course title, summary and lessons in reading order. Try “Use these three Markdown lessons to prepare a DesignCode course. Show me the title, URL and ordered outline for review before publishing.”",
    },
    {
      id: "publish",
      question: "What happens when I publish?",
      answer:
        "The publishing tool creates the course and all its sections together. It returns the course link and section count. If a URL is already in use, you can choose another and try again.",
    },
  ],
  L = [
    {
      node: "Staff key",
      system: "Access",
      metric: "Staff account",
      chip: "KEY",
      y: "0rem",
    },
    {
      node: "Course outline",
      system: "Preparation",
      metric: "Markdown lessons",
      chip: "MD",
      y: "0rem",
    },
    {
      node: "New course",
      system: "Publication",
      metric: "Course and sections",
      chip: "MCP",
      y: "0rem",
    },
  ];
function G() {
  const [o, u] = React.useState("");
  async function n() {
    try {
      (await navigator.clipboard.writeText(w), u("Prompt copied."));
    } catch {
      u("Select the prompt above and copy it.");
    }
  }
  return jsxRuntime.jsxs(jsxRuntime.Fragment, {
    children: [
      <section
        id="prompt"
        className="curriculum-section curriculum-pricing-section"
      >
        <div className="section-title centered animate-on-scroll">
          <h2>{"Your starter prompt"}</h2>
          <p className="pricing-intro-note">
            {
              "Paste this into any connected agent and add your project or question."
            }
          </p>
        </div>
        <article className="spotlight-card curriculum-compare-shell mcp-prompt animate-on-scroll">
          <blockquote>{w}</blockquote>
          {jsxRuntime.jsx(r, {
            featured: !0,
            onClick: n,
            children: "Copy prompt",
          })}
          <span className="pricing-status-message mcp-feedback" role="status">
            {o}
          </span>
        </article>
      </section>,
      <section
        id="commands"
        className="curriculum-section curriculum-pricing-section"
      >
        <div className="section-title centered animate-on-scroll">
          <h2>{"Available commands"}</h2>
          <p className="pricing-intro-note">
            {
              "Ask in plain language. Your assistant can call these four tools or use the saved project prompt."
            }
          </p>
        </div>
        <div className="spotlight-card curriculum-compare-shell animate-on-scroll">
          <dl className="mcp-commands">
            {Object.entries(T).map(([s, l]) => (
              <div key={s}>
                <dt>
                  <code>{s}</code>
                </dt>
                <dd>{l}</dd>
              </div>
            ))}
            <div>
              <dt>
                <code>{U}</code>
              </dt>
              <dd>
                {
                  "Reusable prompt. Give it your project question to get references, a next step and a practice exercise."
                }
              </dd>
            </div>
          </dl>
        </div>
      </section>,
    ],
  });
}
function K() {
  return (
    <section
      id="publishing"
      className="curriculum-section curriculum-faq-section pricing-faq-section animate-on-scroll"
    >
      <div className="section-title centered animate-on-scroll">
        <h2>{"Publish a course"}</h2>
        <p data-reveal={!0}>
          {
            "Use your staff key to publish a new course and its lessons together."
          }
        </p>
      </div>
      <A
        items={F}
        sceneCards={L}
        defaultOpenId="outline"
        idPrefix="mcp-publishing"
      />
    </section>
  );
}
function B({ uid: o, onLogin: u, agent: n }) {
  const [s, l] = React.useState(null),
    [p, x] = React.useState(!1),
    [h, d] = React.useState(!1),
    [m, c] = React.useState(""),
    [j, y] = React.useState(""),
    [v, N] = React.useState(0);
  React.useEffect(() => {
    if (!o) return;
    let t = !0;
    return (
      k("designcodeMcpConnection", {
        action: "status",
      })
        .then(({ payload: a }) => {
          t && (l(a), x(!!a.publishing));
        })
        .catch(() => {
          t && c("Couldn’t load your connection.");
        }),
      () => {
        t = !1;
      }
    );
  }, [o, v]);
  async function f(t) {
    (d(!0), c(""), y(""));
    try {
      const { payload: a } = await k("designcodeMcpConnection", {
        action: t,
        publishing: p,
      });
      l((P) => ({
        ...P,
        token: "",
        ...a,
      }));
    } catch {
      (l(
        (a) =>
          a && {
            ...a,
            token: "",
          },
      ),
        c("Couldn’t update your connection. Check its status and try again."));
    } finally {
      d(!1);
    }
  }
  async function b(t, a) {
    try {
      (await navigator.clipboard.writeText(t), y(a + " copied."));
    } catch {
      y("Select the text and copy it manually.");
    }
  }
  const S = () => {
    (l(null), c(""), N((t) => t + 1));
  };
  return jsxRuntime.jsxs(jsxRuntime.Fragment, {
    children: [
      <section
        id="connect"
        className="curriculum-section curriculum-pricing-section"
      >
        <div className="section-title centered animate-on-scroll">
          <h2>{"Connect your assistant"}</h2>
          <p className="pricing-intro-note">
            {
              "Use a paid DesignCode account and an assistant that supports remote MCP servers with bearer tokens."
            }
          </p>
        </div>
        <article className="spotlight-card curriculum-compare-shell animate-on-scroll">
          <div className="mcp-settings">
            <div>
              <header className="curriculum-compare-head">
                <h3>{"Your access key"}</h3>
              </header>
              {!o && (
                <p>
                  {"Sign in with the account you use for the member library."}
                </p>
              )}
              {o
                ? s
                  ? s.eligible
                    ? jsxRuntime.jsxs(jsxRuntime.Fragment, {
                        children: [
                          s.staff && (
                            <label>
                              <input
                                type="checkbox"
                                checked={p}
                                onChange={(t) => x(t.target.checked)}
                              />
                              {" Include course publishing on the new key"}
                            </label>
                          ),
                          s.connected && (
                            <p>
                              {"Current key expires "}
                              {new Date(s.expiresAt).toLocaleDateString()}
                              {". Access includes "}
                              {s.staff && s.publishing
                                ? "the library and course publishing"
                                : "the library"}
                              {"."}
                            </p>
                          ),
                          jsxRuntime.jsx(r, {
                            featured: !0,
                            disabled: h,
                            onClick: () => f("create"),
                            children: s.connected
                              ? "Replace current key"
                              : "Create access key",
                          }),
                          s.connected &&
                            jsxRuntime.jsx(r, {
                              disabled: h,
                              onClick: () => f("revoke"),
                              children: "Revoke key",
                            }),
                          s.token &&
                            jsxRuntime.jsxs(jsxRuntime.Fragment, {
                              children: [
                                <label htmlFor="mcp-key">
                                  {"Save this key now. It is shown once."}
                                </label>,
                                <div className="mcp-copy curriculum-compare-wrap">
                                  <input
                                    id="mcp-key"
                                    readOnly={!0}
                                    value={s.token}
                                    onFocus={(t) => t.target.select()}
                                  />
                                  {jsxRuntime.jsx(r, {
                                    onClick: () => b(s.token, "Key"),
                                    children: "Copy key",
                                  })}
                                </div>,
                              ],
                            }),
                        ],
                      })
                    : jsxRuntime.jsxs(jsxRuntime.Fragment, {
                        children: [
                          <p>
                            {"This connection requires a paid membership. "}
                            <a href="/pricing">{"View plans ↗"}</a>
                          </p>,
                          s.connected &&
                            jsxRuntime.jsx(r, {
                              disabled: h,
                              onClick: () => f("revoke"),
                              children: "Revoke key",
                            }),
                        ],
                      })
                  : !m && <p role="status">{"Checking membership…"}</p>
                : jsxRuntime.jsx(r, {
                    featured: !0,
                    onClick: u,
                    children: "Sign in to connect",
                  })}
              {m && (
                <div role="alert">
                  <p>{m}</p>
                  {jsxRuntime.jsx(r, {
                    onClick: S,
                    children: "Check again",
                  })}
                </div>
              )}
            </div>
            <div>
              <header className="curriculum-compare-head">
                <h3>
                  {n.name}
                  {" setup"}
                </h3>
              </header>
              <p>{n.guidance}</p>
              {n.command &&
                jsxRuntime.jsxs(jsxRuntime.Fragment, {
                  children: [
                    <pre className="curriculum-compare-wrap">{n.command}</pre>,
                    jsxRuntime.jsx(r, {
                      onClick: () => b(n.command, "Command"),
                      children: "Copy setup command",
                    }),
                  ],
                })}
              <p>{"Server URL"}</p>
              <div className="mcp-copy curriculum-compare-wrap">
                <code>{g}</code>
                {jsxRuntime.jsx(r, {
                  onClick: () => b(g, "URL"),
                  children: "Copy URL",
                })}
              </div>
              {n.config && (
                <details>
                  <summary>{"Configure using TOML"}</summary>
                  <p>
                    {
                      "Add this entry to your Codex MCP configuration and restart the client."
                    }
                  </p>
                  <pre className="curriculum-compare-wrap">{n.config}</pre>
                </details>
              )}
              {n.documentation && (
                <p>
                  <a href={n.documentation}>{"Claude setup guide ↗"}</a>
                </p>
              )}
            </div>
          </div>
          <p role="status" className="pricing-status-message mcp-feedback">
            {j}
          </p>
        </article>
      </section>,
      <G />,
      s?.staff === !0 && <K />,
    ],
  });
}
function $({
  pathname: o,
  isLoggedIn: u,
  userEmail: n,
  currentUser: s,
  onLogin: l,
}) {
  const p = React.useRef(null),
    [x, h] = React.useState("codex");
  return (
    D(p),
    (
      <div ref={p} className="page pricing-page mcp-page">
        <div className="app-shell">
          <div className="background-grid" />
          <I />
          <E pathname={o} isLoggedIn={u} userEmail={n} subNavKey="mcp" />
          <main id="top">
            <R
              id="overview"
              label="DesignCode MCP"
              lines={["The DesignCode library.", "In your AI assistant."]}
              note="Ask questions about lessons, landing pages, templates and webinars. Get suggestions for your own homework, with links to the DesignCode material behind each answer."
            >
              <div className="mcp-hero-action animate-on-scroll">
                {jsxRuntime.jsx(r, {
                  href: "#prompt",
                  children: "Get the prompt",
                })}
              </div>
              <div className="pricing-plans-grid" aria-label="Connect an agent">
                {["claude", "codex", "desktop"].map((d, m) => {
                  const c = C[d],
                    j = d === "codex";
                  return (
                    <O key={d} featured={j} delay={0.58 + m * 0.08}>
                      {c.logo ? (
                        <img
                          className="mcp-agent-mark"
                          src={c.logo}
                          alt=""
                          width="36"
                          height="36"
                        />
                      ) : (
                        <M
                          icon={c.icon}
                          width={36}
                          height={36}
                          aria-hidden="true"
                        />
                      )}
                      <h2 className="pricing-kicker">{c.name}</h2>
                      <p className="pricing-note">{c.description}</p>
                      {jsxRuntime.jsxs(r, {
                        featured: j,
                        href: "#connect",
                        onClick: () => h(d),
                        children: ["Set up ", c.name],
                      })}
                    </O>
                  );
                })}
              </div>
              <div className="mcp-other-agents">
                {jsxRuntime.jsx(r, {
                  href: "#connect",
                  onClick: () => h("other"),
                  children: "Set up another agent",
                })}
              </div>
            </R>
            <B key={s?.uid || "guest"} uid={s?.uid} onLogin={l} agent={C[x]} />
            {jsxRuntime.jsx(_, {})}
          </main>
        </div>
      </div>
    )
  );
}
export { $ as default };
