import { assignSiteLocation } from "@site/paths";
import { a as $e } from "../recovered/FooterEngravedTerrain-DzLRD0X5.js";
import { a3 as M1 } from "../recovered/FooterEngravedTerrain-DzLRD0X5.js";
import { a4 as P1 } from "../recovered/FooterEngravedTerrain-DzLRD0X5.js";
import React from "react";
import { m as Ro } from "../recovered/FooterEngravedTerrain-DzLRD0X5.js";
import SiteFooter from "../components/SiteFooter.jsx";
import SiteHeader from "../components/SiteHeader.jsx";
import { h as gm } from "../recovered/runtime.js";
import * as jsxRuntime from "@site/jsx-runtime";
import { Y as td } from "../recovered/FooterEngravedTerrain-DzLRD0X5.js";
import { a2 as xm } from "../recovered/FooterEngravedTerrain-DzLRD0X5.js";
import { s as ym } from "../recovered/FooterEngravedTerrain-DzLRD0X5.js";
import {
  $source_Cs as Cs,
  $source_Kx as Kx,
  $source_Qe as Qe,
  $source_Vd as Vd,
  $source_fC as fC,
  $source_hC as hC,
  $source_mC as mC,
  $source_pC as pC,
  $source_qd as qd,
  $source_qx as qx,
} from "../recovered/site.jsx";

export default function LoginPage({
  pathname: e = "/login",
  isLoggedIn: t = !1,
  userEmail: n = "",
  currentUser: s = null,
  authAvailable: r = !0,
  authReady: i = !0,
  subscriptionReady: o = !0,
  subscriptionStatus: l = null,
}) {
  const c = React.useRef(null);
  Cs(c);
  const [d, u] = React.useState("signin"),
    [h, m] = React.useState(""),
    [p, f] = React.useState(""),
    [y, b] = React.useState(() =>
      new URLSearchParams(window.location.search).get("account") === "deleted"
        ? "Your DesignCode account has been deleted."
        : "",
    ),
    [v, w] = React.useState(!1),
    [k, x] = React.useState(!1),
    C = Vd(l),
    T = qd(o, l, s?.claims, {
      checking: "Checking plan...",
      fallback: "No active plan yet",
    }),
    E =
      (typeof window < "u" &&
        new URLSearchParams(window.location.search).get("next")) ||
      "/templates",
    A = E.startsWith("/") ? E : "/templates",
    I = typeof window < "u" ? `${window.location.origin}/login` : void 0,
    P = async (R) => {
      if (!$e || v) return !1;
      (b(""), w(!0));
      try {
        return (await R(), !0);
      } catch (O) {
        return (b(pC(O)), !1);
      } finally {
        w(!1);
      }
    },
    j = async (R) => {
      (R.preventDefault(),
        !(!h || !p || !(await P(() => P1($e, h, p)))) &&
          (b(`Signed in successfully. Continue to ${A}.`),
          assignSiteLocation(A)));
    },
    N = async (R) => {
      (R.preventDefault(),
        !(
          !h ||
          !p ||
          !(await P(async () => {
            const _ = await M1($e, h, p);
            (gm("email"),
              _.user &&
                I &&
                (await ym(_.user, {
                  url: I,
                })));
          }))
        ) &&
          b("Account created. Check your inbox for the verification email."));
    },
    F = async () => {
      (await P(() => hC())) &&
        (b(`Signed in with Google. Continue to ${A}.`),
        assignSiteLocation(A));
    },
    S = async (R) => {
      if ((R.preventDefault(), !h)) return;
      if (!qx(h)) {
        b("Enter a valid email address.");
        return;
      }
      (await P(() =>
        xm(
          $e,
          h,
          I
            ? {
                url: I,
              }
            : void 0,
        ),
      )) && b("Password reset email sent. Check your inbox.");
    },
    M = async () => {
      (await P(() => Ro($e))) && b("Signed out.");
    },
    D = async () => {
      if (!k) {
        (b(""), x(!0));
        try {
          const R =
              typeof window < "u" ? `${window.location.origin}/login` : void 0,
            O = await td(R);
          if (!O) {
            b("Billing portal is unavailable right now.");
            return;
          }
          assignSiteLocation(O);
        } catch (R) {
          b(R instanceof Error ? R.message : "Billing portal failed to open.");
        } finally {
          x(!1);
        }
      }
    };
  return (
    <div ref={c} className={"page templates-library-page login-page"}>
      <Kx />
      <div className={"app-shell"}>
        <div className={"background-grid"} />
        <SiteHeader
          pathname={e}
          isLoggedIn={t}
          userEmail={n}
          subNavKey={"login"}
        />
        <main id={"top"}>
          <section
            className={
              "hero-section templates-library-hero templates-detail-hero"
            }
          >
            <div className={"hero-copy"}>
              <div
                className={"eyebrow animate-on-scroll"}
                style={{
                  animationDelay: "0.08s",
                }}
              >
                <span className={"dot"} />
                {"Account Access"}
              </div>
              <h1
                className={
                  "hero-title animate-on-scroll word-stagger-container"
                }
                style={{
                  animationDelay: "0.16s",
                }}
              >
                <span className={"word-stagger"}>
                  {Qe("Log in to unlock members content.", "login-hero-title")}
                </span>
              </h1>
              <p
                className={"hero-subtitle animate-on-scroll"}
                style={{
                  animationDelay: "0.24s",
                }}
              >
                {
                  "Template detail pages and collection vault content unlock when your Pro or Lifetime access is active."
                }
              </p>
            </div>
          </section>
          <section
            className={
              "templates-library-section templates-library-section-last"
            }
          >
            <article
              className={
                "spotlight-card templates-login-panel-shell animate-on-scroll"
              }
              style={{
                animationDelay: "0.32s",
              }}
            >
              <div className={"templates-login-panel"}>
                {!r && (
                  <p className={"templates-login-note"}>
                    {
                      "Firebase is not configured. Add the `VITE_FIREBASE_*` app keys in `.env.local`."
                    }
                  </p>
                )}
                {r && !t && (
                  <jsxRuntime.Fragment>
                    <div
                      className={"templates-auth-tabs"}
                      role={"tablist"}
                      aria-label={"Authentication mode"}
                    >
                      <button
                        type={"button"}
                        className={`templates-auth-tab ${d === "signin" ? "is-active" : ""}`}
                        onClick={() => u("signin")}
                      >
                        {"Sign in"}
                      </button>
                      <button
                        type={"button"}
                        className={`templates-auth-tab ${d === "signup" ? "is-active" : ""}`}
                        onClick={() => u("signup")}
                      >
                        {"Create account"}
                      </button>
                    </div>
                    {jsxRuntime.jsx(mC, {
                      mode: d,
                      isSubmitting: v,
                      authReady: i,
                      onClick: F,
                    })}
                    {jsxRuntime.jsx(fC, {})}
                    <form
                      className={"templates-login-form"}
                      onSubmit={d === "signup" ? N : j}
                    >
                      <label>
                        <span>{"Email"}</span>
                        <input
                          type={"email"}
                          value={h}
                          onChange={(R) => m(R.target.value)}
                          placeholder={"you@example.com"}
                          required={!0}
                        />
                      </label>
                      <label>
                        <span className={"templates-login-label-row"}>
                          <span>{"Password"}</span>
                          {d === "signin" && (
                            <button
                              type={"button"}
                              className={"templates-login-reset-link"}
                              onClick={S}
                              disabled={v || !h}
                            >
                              {"Reset password"}
                            </button>
                          )}
                        </span>
                        <input
                          type={"password"}
                          value={p}
                          onChange={(R) => f(R.target.value)}
                          placeholder={"At least 6 characters"}
                          minLength={6}
                          required={!0}
                        />
                      </label>
                      <div className={"templates-login-submit-row"}>
                        <button
                          type={"submit"}
                          className={"btn-primary"}
                          disabled={v || !i}
                        >
                          {v
                            ? "Processing..."
                            : d === "signup"
                              ? "Create account"
                              : "Sign in"}
                        </button>
                      </div>
                    </form>
                  </jsxRuntime.Fragment>
                )}
                {r && t && (
                  <div className={"templates-login-actions"}>
                    <p className={"templates-login-note"}>
                      {"Logged in as "}
                      {n}
                      {"."}
                    </p>
                    <p className={"templates-login-note"}>
                      {"Plan: "}
                      {T}
                      {"."}
                    </p>
                    <div className={"templates-login-submit-row"}>
                      <a href={A} className={"btn-primary"}>
                        {"Continue"}
                      </a>
                      {C ? (
                        <button
                          type={"button"}
                          className={"btn-secondary"}
                          onClick={D}
                          disabled={k}
                        >
                          {k ? "Opening..." : "Manage billing"}
                        </button>
                      ) : (
                        <a href={"/pricing"} className={"btn-secondary"}>
                          {"View plans"}
                        </a>
                      )}
                      <button
                        type={"button"}
                        className={"btn-secondary"}
                        onClick={M}
                      >
                        {"Sign out"}
                      </button>
                    </div>
                  </div>
                )}
                {!i && (
                  <p className={"templates-login-note"}>
                    {"Checking session…"}
                  </p>
                )}
                {y && <p className={"templates-login-note"}>{y}</p>}
              </div>
            </article>
          </section>
          <SiteFooter />
        </main>
      </div>
    </div>
  );
}
