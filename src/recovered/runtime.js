import { appPath, siteUrl } from "@site/paths";
import Yn from "react";
import * as Mt from "@site/jsx-runtime";
import * as ReactDOM from "react-dom";
function u0() {
  return ReactDOM;
}
// Vite loads the JavaScript chunks. The saved routes still declare separate
// stylesheets for graphics and other lazily rendered content.
const loadedStyles = new Map();
const entryStyles = new Set([
  "assets/index-j3WDZxJh.css",
  "assets/App-7Xed-Anv.css",
  "assets/FooterEngravedTerrain-Cf8F6sdm.css",
]);

function loadRouteStyle(path) {
  if (loadedStyles.has(path)) return loadedStyles.get(path);
  const href = siteUrl(`/${path}`);
  if (document.querySelector(`link[rel="stylesheet"][href="${href}"]`)) {
    return Promise.resolve();
  }

  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = href;
  stylesheet.crossOrigin = "";
  const nonce = document.querySelector('meta[property="csp-nonce"]');
  const nonceValue = nonce?.nonce || nonce?.getAttribute("nonce");
  if (nonceValue) stylesheet.setAttribute("nonce", nonceValue);

  const pending = new Promise((resolve, reject) => {
    stylesheet.addEventListener("load", resolve, { once: true });
    stylesheet.addEventListener(
      "error",
      () => {
        loadedStyles.delete(path);
        stylesheet.remove();
        reject(new Error(`Unable to load stylesheet for ${path}`));
      },
      { once: true },
    );
  });
  loadedStyles.set(path, pending);
  document.head.appendChild(stylesheet);
  return pending;
}

async function wp(importModule, dependencies = []) {
  try {
    await Promise.all(
      dependencies
        .filter((path) => path.endsWith(".css") && !entryStyles.has(path))
        .map(loadRouteStyle),
    );
    return await importModule();
  } catch (error) {
    const event = new Event("vite:preloadError", { cancelable: true });
    event.payload = error;
    if (window.dispatchEvent(event)) throw error;
  }
}
const Jv = "1",
  $v = 2160 * 60 * 60 * 1e3,
  Iv = new Set([
    "designcode.io",
    "www.designcode.io",
    "designcodeio.firebaseapp.com",
    "designcodeio.web.app",
  ]),
  ig = new Set([
    "checkout.stripe.com",
    "billing.stripe.com",
    "accounts.google.com",
    ...Iv,
  ]),
  Fv = new Map([
    ["google.com", ["google", "organic"]],
    ["www.google.com", ["google", "organic"]],
    ["bing.com", ["bing", "organic"]],
    ["www.bing.com", ["bing", "organic"]],
    ["duckduckgo.com", ["duckduckgo", "organic"]],
    ["search.yahoo.com", ["yahoo", "organic"]],
    ["t.co", ["x", "social"]],
    ["x.com", ["x", "social"]],
    ["twitter.com", ["x", "social"]],
    ["l.threads.com", ["threads", "social"]],
    ["threads.com", ["threads", "social"]],
    ["youtube.com", ["youtube", "video"]],
    ["www.youtube.com", ["youtube", "video"]],
    ["linkedin.com", ["linkedin", "social"]],
    ["www.linkedin.com", ["linkedin", "social"]],
    ["chatgpt.com", ["chatgpt", "ai_assistant"]],
    ["perplexity.ai", ["perplexity", "ai_assistant"]],
  ]),
  il = (a) =>
    typeof a == "string" && /^[a-z0-9][a-z0-9_-]{0,99}$/i.test(a)
      ? a.toLowerCase()
      : "",
  ug = (a) => {
    try {
      const i = new URL(a);
      return ["http:", "https:"].includes(i.protocol)
        ? i.hostname.toLowerCase()
        : "";
    } catch {
      return "";
    }
  };
function er(a, i = Date.now()) {
  if (!a || typeof a != "object") return null;
  const r = Number(a.observedAt);
  if (!Number.isFinite(r) || r > i + 6e4 || r < i - $v) return null;
  const o = il(a.source),
    s = il(a.medium),
    d = ug(`https://${a.referrerHost || ""}`);
  if (!o || !s || (d && ig.has(d))) return null;
  const p =
    typeof a.landingPath == "string" &&
    /^(\/|\/(?:courses|tutorials|handbook|pricing|workshops|templates)(?:\/[a-z0-9-]+)*\/?)(?:$)/.test(
      a.landingPath,
    )
      ? a.landingPath.slice(0, 180)
      : "/other";
  return {
    source: o,
    medium: s,
    campaign: il(a.campaign),
    content: il(a.content),
    referrerHost: d,
    landingPath: p,
    observedAt: r,
  };
}
function Wv(a, i = "", r = Date.now()) {
  let o;
  try {
    o = new URL(a);
  } catch {
    return null;
  }
  const s = ug(i),
    d = il(o.searchParams.get("utm_source")),
    p = il(o.searchParams.get("utm_medium"));
  if (d && p)
    return er(
      {
        source: d,
        medium: p,
        campaign: o.searchParams.get("utm_campaign"),
        content: o.searchParams.get("utm_content"),
        landingPath: o.pathname,
        observedAt: r,
      },
      r,
    );
  if (ig.has(s) || s.endsWith(".designcode.io")) return null;
  const [_, g] = Fv.get(s) || [
    s ? s.replaceAll(".", "_") : "direct",
    s ? "referral" : "none",
  ];
  return er(
    {
      source: _,
      medium: g,
      referrerHost: s,
      landingPath: o.pathname,
      observedAt: r,
    },
    r,
  );
}
function nr(a, i = Date.now()) {
  if (!a || a.enabled !== !0) return null;
  const r = er(a.first, i),
    o = er(a.last, i);
  if (!r && !o) return null;
  const s =
      typeof a.clientId == "string" && /^\d{1,20}\.\d{1,20}$/.test(a.clientId)
        ? a.clientId
        : "",
    d = /^\d{1,15}$/.test(String(a.sessionId || "")) ? String(a.sessionId) : "";
  return {
    version: Jv,
    enabled: !0,
    first: r || o,
    last: o || r,
    clientId: s,
    sessionId: d,
  };
}
function Pv(a, i, r = Date.now()) {
  const o = nr(i, r);
  if (!o) return null;
  const s = nr(a, r),
    d =
      s && (o.last.medium === "none" || o.last.observedAt <= s.last.observedAt)
        ? s.last
        : o.last;
  return { ...o, first: s?.first || o.first, last: d };
}
const ul = "G-97BR5P0F1X",
  Yp = "designcode-google-analytics",
  t0 = new Set(["designcode.io", "www.designcode.io"]);
function rg(a = typeof window < "u" ? window.location.hostname : "") {
  return t0.has(a.toLowerCase());
}
function e0() {
  if (!rg() || typeof document > "u") return !1;
  if (
    ((window.dataLayer = window.dataLayer || []),
    (window.gtag =
      window.gtag ||
      function () {
        window.dataLayer.push(arguments);
      }),
    !document.getElementById(Yp))
  ) {
    const a = document.createElement("script");
    ((a.id = Yp),
      (a.async = !0),
      (a.src = `https://www.googletagmanager.com/gtag/js?id=${ul}`),
      document.head.appendChild(a));
  }
  return (
    window.__designcodeGoogleAnalyticsInitialized ||
      (window.gtag("js", new Date()),
      window.gtag("config", ul),
      (window.__designcodeGoogleAnalyticsInitialized = !0)),
    !0
  );
}
const Lo = "designcode.acquisition.v1";
let al = null;
const Gp = new Set();
function rr() {
  if (
    typeof window > "u" ||
    !rg() ||
    window.navigator?.globalPrivacyControl ||
    window.navigator?.doNotTrack === "1" ||
    window[`ga-disable-${ul}`]
  )
    return !1;
  let a = !1;
  for (const i of window.dataLayer || [])
    i?.[0] === "consent" &&
      ["default", "update"].includes(i[1]) &&
      i[2]?.analytics_storage &&
      (a = i[2].analytics_storage === "denied");
  return !a;
}
function cg() {
  try {
    if (!rr()) {
      al = null;
      try {
        window.localStorage.removeItem(Lo);
      } catch {}
      return null;
    }
    let a = al;
    try {
      a = JSON.parse(window.localStorage.getItem(Lo)) || a;
    } catch {}
    const i = Wv(window.location.href, document.referrer);
    if (((al = i ? Pv(a, { enabled: !0, first: i, last: i }) : nr(a)), al))
      try {
        window.localStorage.setItem(Lo, JSON.stringify(al));
      } catch {}
    return al;
  } catch {
    return null;
  }
}
function Xp(a) {
  return new Promise((i) => {
    const r = setTimeout(() => i(""), 250);
    try {
      if (typeof window.gtag != "function") {
        (clearTimeout(r), i(""));
        return;
      }
      window.gtag("get", ul, a, (o) => {
        (clearTimeout(r), i(o || ""));
      });
    } catch {
      (clearTimeout(r), i(""));
    }
  });
}
async function AA() {
  try {
    const a = cg();
    if (!a) return null;
    const [i, r] = await Promise.all([Xp("client_id"), Xp("session_id")]);
    return rr() ? nr({ ...a, clientId: i, sessionId: r }) : null;
  } catch {
    return null;
  }
}
function OA(a) {
  try {
    rr() && window.gtag?.("event", "sign_up", { method: a, send_to: ul });
  } catch {}
}
function DA(a, i) {
  try {
    if (!a || !rr() || Gp.has(a)) return;
    const r = `designcode.checkout.${a}`;
    try {
      if (window.sessionStorage.getItem(r)) return;
    } catch {}
    (window.gtag?.("event", "begin_checkout", {
      send_to: ul,
      items: [{ item_id: i, item_name: i, quantity: 1 }],
    }),
      Gp.add(a));
    try {
      window.sessionStorage.setItem(r, "1");
    } catch {}
  } catch {}
}
const RA = "https://designcode.promotekit.com",
  Ku = "chonnect20",
  Go = "designcode.checkout-offer",
  s0 = /^[A-Za-z0-9._~-]{1,128}$/,
  f0 = (a = "") => {
    if (typeof a != "string") return "";
    const i = a.trim();
    return s0.test(i) ? i : "";
  },
  NA = (a = typeof window > "u" ? null : window) => f0(a?.promotekit_referral),
  d0 = (a = typeof window > "u" ? null : window) => {
    if (!a) return "";
    const i = new URLSearchParams(a.location?.search || ""),
      r = ["via", "ref", "aff", "promocode"].some((o) => i.has(o));
    if (i.has("offer") || r) {
      const o =
        i.getAll("offer").length === 1 &&
        i.get("offer") === Ku &&
        i.getAll("via").length === 1 &&
        i.get("via") === "chonnect" &&
        !["ref", "aff", "promocode"].some((s) => i.has(s))
          ? Ku
          : "";
      try {
        o ? a.sessionStorage.setItem(Go, o) : a.sessionStorage.removeItem(Go);
      } catch {}
      return o;
    }
    try {
      return a.sessionStorage.getItem(Go) === Ku ? Ku : "";
    } catch {
      return "";
    }
  },
  MA = (a = "", i = 0.5) => {
    const r = String(a).replace(/[^0-9.]/g, "");
    if (!r) return "";
    const o = Number(r),
      s = Number(i);
    return !Number.isFinite(o) || !Number.isFinite(s) || o < 0 || s < 0
      ? ""
      : new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(o * s);
  };
function m0() {
  return Mt.jsxs("main", {
    className: "route-loading-screen",
    "aria-busy": "true",
    "aria-live": "polite",
    children: [
      Mt.jsxs("span", {
        className: "route-loading-brand rp-brand-loading",
        "aria-hidden": "true",
        children: [
          Mt.jsx("img", { src: "/redprint-icon.svg", alt: "" }),
          Mt.jsx("span", { className: "brand-case rp-wordmark", children: "redprint" }),
        ],
      }),
      Mt.jsx("span", {
        className: "route-loading-pulse",
        "aria-hidden": "true",
      }),
      Mt.jsx("span", {
        className: "route-loading-label",
        children: "Loading page",
      }),
    ],
  });
}
function p0({ eventId: a = "", resetError: i = () => {} }) {
  const r = () => {
    (i(), window.location.reload());
  };
  return Mt.jsx("main", {
    className: "app-error-screen",
    children: Mt.jsxs("section", {
      className: "app-error-card",
      role: "alert",
      children: [
        Mt.jsx("span", {
          className: "app-error-kicker",
          children: "Something went wrong",
        }),
        Mt.jsx("h1", { children: "This page could not load." }),
        Mt.jsx("p", {
          children:
            "The error was recorded. Reload the page to try again, or return home if the problem continues.",
        }),
        Mt.jsxs("div", {
          className: "app-error-actions",
          children: [
            Mt.jsx("button", {
              type: "button",
              onClick: r,
              children: "Reload page",
            }),
            Mt.jsx("a", { href: "/", children: "Return home" }),
          ],
        }),
        a ? Mt.jsxs("small", { children: ["Report ID: ", a] }) : null,
      ],
    }),
  });
}
const Z = typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__,
  at = globalThis,
  da = "10.72.0";
function cr() {
  return (or(at), at);
}
function or(a) {
  const i = (a.__SENTRY__ = a.__SENTRY__ || {});
  return ((i.version = i.version || da), (i[da] = i[da] || {}));
}
function fl(a, i, r = at) {
  const o = (r.__SENTRY__ = r.__SENTRY__ || {}),
    s = (o[da] = o[da] || {});
  return s[a] || (s[a] = i());
}
const h0 = ["debug", "info", "warn", "error", "log", "assert", "trace"],
  g0 = "Sentry Logger ",
  ar = {};
function dl(a) {
  if (!("console" in at)) return a();
  const i = at.console,
    r = {},
    o = Object.keys(ar);
  o.forEach((s) => {
    const d = ar[s];
    ((r[s] = i[s]), (i[s] = d));
  });
  try {
    return a();
  } finally {
    o.forEach((s) => {
      i[s] = r[s];
    });
  }
}
function y0() {
  Es().enabled = !0;
}
function _0() {
  Es().enabled = !1;
}
function og() {
  return Es().enabled;
}
function v0(...a) {
  Ss("log", ...a);
}
function S0(...a) {
  Ss("warn", ...a);
}
function E0(...a) {
  Ss("error", ...a);
}
function Ss(a, ...i) {
  Z &&
    og() &&
    dl(() => {
      at.console[a](`${g0}[${a}]:`, ...i);
    });
}
function Es() {
  return Z ? fl("loggerSettings", () => ({ enabled: !1 })) : { enabled: !1 };
}
const G = {
    enable: y0,
    disable: _0,
    isEnabled: og,
    log: v0,
    warn: S0,
    error: E0,
  },
  sg = 50,
  pa = "?",
  Fp = /\(error: (.*)\)/,
  Wp = /captureMessage|captureException/;
function fg(...a) {
  const i = a.sort((r, o) => r[0] - o[0]).map((r) => r[1]);
  return (r, o = 0, s = 0) => {
    const d = [],
      p = r.split(`
`);
    for (let _ = o; _ < p.length; _++) {
      let g = p[_];
      g.length > 1024 && (g = g.slice(0, 1024));
      const y = Fp.test(g) ? g.replace(Fp, "$1") : g;
      if (!y.includes("Error: ")) {
        for (const M of i) {
          const D = M(y);
          if (D) {
            d.push(D);
            break;
          }
        }
        if (d.length >= sg + s) break;
      }
    }
    return T0(d.slice(s));
  };
}
function b0(a) {
  return Array.isArray(a) ? fg(...a) : a;
}
function T0(a) {
  if (!a.length) return [];
  const i = Array.from(a);
  return (
    /sentryWrapped/.test(Ju(i).function || "") && i.pop(),
    i.reverse(),
    Wp.test(Ju(i).function || "") &&
      (i.pop(), Wp.test(Ju(i).function || "") && i.pop()),
    i.slice(0, sg).map((r) => ({
      ...r,
      filename: r.filename || Ju(i).filename,
      function: r.function || pa,
    }))
  );
}
function Ju(a) {
  return a[a.length - 1] || {};
}
const Xo = "<anonymous>";
function Gn(a) {
  try {
    return !a || typeof a != "function" ? Xo : a.name || Xo;
  } catch {
    return Xo;
  }
}
function Pp(a) {
  const i = a.exception;
  if (i) {
    const r = [];
    try {
      return (
        i.values.forEach((o) => {
          o.stacktrace.frames && r.push(...o.stacktrace.frames);
        }),
        r
      );
    } catch {
      return;
    }
  }
}
const hi = {},
  th = {};
function ga(a, i) {
  return (
    (hi[a] = hi[a] || []),
    hi[a].push(i),
    () => {
      const r = hi[a];
      if (r) {
        const o = r.indexOf(i);
        o !== -1 && r.splice(o, 1);
      }
    }
  );
}
function ya(a, i) {
  if (!th[a]) {
    th[a] = !0;
    try {
      i();
    } catch (r) {
      Z && G.error(`Error while instrumenting ${a}`, r);
    }
  }
}
function Ce(a, i) {
  const r = a && hi[a];
  if (r)
    for (const o of r)
      try {
        o(i);
      } catch (s) {
        Z &&
          G.error(
            `Error while triggering instrumentation handler.
Type: ${a}
Name: ${Gn(o)}
Error:`,
            s,
          );
      }
}
let Qo = null;
function A0(a) {
  const i = "error";
  (ga(i, a), ya(i, O0));
}
function O0() {
  ((Qo = at.onerror),
    (at.onerror = function (a, i, r, o, s) {
      return (
        Ce("error", { column: o, error: s, line: r, msg: a, url: i }),
        Qo ? Qo.apply(this, arguments) : !1
      );
    }),
    (at.onerror.__SENTRY_INSTRUMENTED__ = !0));
}
let Vo = null;
function D0(a) {
  const i = "unhandledrejection";
  (ga(i, a), ya(i, R0));
}
function R0() {
  ((Vo = at.onunhandledrejection),
    (at.onunhandledrejection = function (a) {
      return (Ce("unhandledrejection", a), Vo ? Vo.apply(this, arguments) : !0);
    }),
    (at.onunhandledrejection.__SENTRY_INSTRUMENTED__ = !0));
}
const dg = Object.prototype.toString;
function Ye(a) {
  switch (dg.call(a)) {
    case "[object Error]":
    case "[object Exception]":
    case "[object DOMException]":
    case "[object WebAssembly.Exception]":
      return !0;
    default:
      return Ts(a, Error);
  }
}
function ml(a, i) {
  return dg.call(a) === `[object ${i}]`;
}
function mg(a) {
  return ml(a, "ErrorEvent");
}
function eh(a) {
  return ml(a, "DOMError");
}
function N0(a) {
  return ml(a, "DOMException");
}
function fn(a) {
  return ml(a, "String");
}
function bs(a) {
  return (
    typeof a == "object" &&
    a !== null &&
    "__sentry_template_string__" in a &&
    "__sentry_template_values__" in a
  );
}
function bi(a) {
  return (
    a === null || bs(a) || (typeof a != "object" && typeof a != "function")
  );
}
function _i(a) {
  return ml(a, "Object");
}
function sr(a) {
  return typeof a == "object" && a !== null;
}
function fr(a) {
  return typeof Event < "u" && Ts(a, Event);
}
function M0(a) {
  return ml(a, "RegExp");
}
function Ti(a) {
  return !!(a?.then && typeof a.then == "function");
}
function Ts(a, i) {
  try {
    return a instanceof i;
  } catch {
    return !1;
  }
}
function pg(a) {
  return typeof Request < "u" && Ts(a, Request);
}
function me(a, i, r) {
  if (!(i in a)) return;
  const o = a[i];
  if (typeof o != "function") return;
  const s = r(o);
  typeof s == "function" && hg(s, o);
  try {
    a[i] = s;
  } catch {
    Z && G.log(`Failed to replace method "${i}" in object`, a);
  }
}
function Xn(a, i, r) {
  try {
    Object.defineProperty(a, i, { value: r, writable: !0, configurable: !0 });
  } catch {
    Z &&
      G.log(
        `Failed to add non-enumerable property "${String(i)}" to object`,
        a,
      );
  }
}
function hg(a, i) {
  try {
    const r = i.prototype || {};
    ((a.prototype = i.prototype = r), Xn(a, "__sentry_original__", i));
  } catch {}
}
function As(a) {
  return a.__sentry_original__;
}
function gg(a) {
  if (Ye(a))
    return { message: a.message, name: a.name, stack: a.stack, ...nh(a) };
  if (fr(a)) {
    const { type: i, target: r, currentTarget: o, detail: s } = a;
    return {
      type: i,
      target: r,
      currentTarget: o,
      ...(s ? { detail: s } : {}),
      ...nh(a),
    };
  }
  return a;
}
function nh(a) {
  return sr(a) ? Object.fromEntries(Object.entries(a)) : {};
}
function z0(a) {
  const i = Object.keys(gg(a));
  return (i.sort(), i[0] ? i.join(", ") : "[object has no keys]");
}
let ll;
function dr(a) {
  if (ll !== void 0) return ll ? ll(a) : a();
  const i = Symbol.for("__SENTRY_SAFE_RANDOM_ID_WRAPPER__"),
    r = at;
  return i in r && typeof r[i] == "function"
    ? ((ll = r[i]), ll(a))
    : ((ll = null), a());
}
function lr() {
  return dr(() => Math.random());
}
function pl() {
  return dr(() => Date.now());
}
const C0 = Symbol.for("sentry.skipNormalization"),
  U0 = Symbol.for("sentry.overrideNormalizationDepth");
function x0(a) {
  return !!a[C0];
}
function H0(a) {
  const i = a[U0];
  return typeof i == "number" ? i : void 0;
}
let Po;
function yg(a) {
  Po = a;
}
function on(a, i = 100, r = 1 / 0) {
  try {
    return ts("", a, i, r);
  } catch (o) {
    return { ERROR: `**non-serializable** (${o})` };
  }
}
function _g(a, i = 3, r = 100 * 1024) {
  const o = on(a, i);
  return w0(o) > r ? _g(a, i - 1, r) : o;
}
function ts(a, i, r = 1 / 0, o = 1 / 0, s = j0()) {
  const [d, p] = s;
  if (
    i == null ||
    ["boolean", "string"].includes(typeof i) ||
    (typeof i == "number" && Number.isFinite(i))
  )
    return i;
  const _ = vg(a, i);
  if (!_.startsWith("[object ")) return _;
  if (x0(i)) return i;
  const g = H0(i),
    y = g !== void 0 ? g : r;
  if (y === 0) return _.replace("object ", "");
  if (d(i)) return "[Circular ~]";
  const M = i;
  if (M && typeof M.toJSON == "function")
    try {
      const V = M.toJSON();
      return ts("", V, y - 1, o, s);
    } catch {}
  const D = Array.isArray(i) ? [] : {};
  let H = 0;
  const x = gg(i);
  for (const V in x) {
    if (!Object.prototype.hasOwnProperty.call(x, V)) continue;
    if (H >= o) {
      D[V] = "[MaxProperties ~]";
      break;
    }
    const ct = x[V];
    ((D[V] = ts(V, ct, y - 1, o, s)), H++);
  }
  return (p(i), D);
}
function vg(a, i) {
  try {
    if (Po) {
      const o = Po(i);
      if (o) return o;
    }
    return typeof global < "u" && i === global
      ? "[Global]"
      : typeof i == "number" && !Number.isFinite(i)
        ? `[${i}]`
        : typeof i == "function"
          ? `[Function: ${Gn(i)}]`
          : typeof i == "symbol"
            ? `[${String(i)}]`
            : typeof i == "bigint"
              ? `[BigInt: ${String(i)}]`
              : `[object ${L0(i)}]`;
  } catch (r) {
    return `**non-serializable** (${r})`;
  }
}
function L0(a) {
  const i = Object.getPrototypeOf(a);
  return i?.constructor ? i.constructor.name : "null prototype";
}
function B0(a) {
  return ~-encodeURI(a).split(/%..|./).length;
}
function w0(a) {
  return B0(JSON.stringify(a));
}
function j0() {
  const a = new WeakSet();
  function i(o) {
    return a.has(o) ? !0 : (a.add(o), !1);
  }
  function r(o) {
    a.delete(o);
  }
  return [i, r];
}
function es(a, i = 0) {
  return typeof a != "string" || i === 0 || a.length <= i
    ? a
    : `${a.slice(0, i)}...`;
}
function ah(a, i) {
  if (!Array.isArray(a)) return "";
  const r = [];
  for (let o = 0; o < a.length; o++) {
    const s = a[o];
    bi(s)
      ? r.push(String(s))
      : s instanceof Error
        ? r.push(s.message ? `${s.name}: ${s.message}` : s.name)
        : r.push(vg(void 0, s));
  }
  return r.join(i);
}
function yi(a, i, r = !1) {
  return fn(a)
    ? M0(i)
      ? i.test(a)
      : fn(i)
        ? r
          ? a === i
          : a.includes(i)
        : typeof i == "function"
          ? i(a)
          : !1
    : !1;
}
function Ai(a, i = [], r = !1) {
  for (const o of i) if (yi(a, o, r)) return !0;
  return !1;
}
function q0() {
  const a = at;
  return a.crypto || a.msCrypto;
}
let Zo;
function Y0() {
  return lr() * 16;
}
function Oe(a = q0()) {
  try {
    if (a?.randomUUID) return dr(() => a.randomUUID()).replace(/-/g, "");
  } catch {}
  return (
    Zo || (Zo = "10000000100040008000" + 1e11),
    Zo.replace(/[018]/g, (i) => (i ^ ((Y0() & 15) >> (i / 4))).toString(16))
  );
}
function Sg(a) {
  return a.exception?.values?.[0];
}
function fa(a) {
  const { message: i, event_id: r } = a;
  if (i) return i;
  const o = Sg(a);
  return o
    ? o.type && o.value
      ? `${o.type}: ${o.value}`
      : o.type || o.value || r || "<unknown>"
    : r || "<unknown>";
}
function ns(a, i, r) {
  const o = (a.exception = a.exception || {}),
    s = (o.values = o.values || []),
    d = (s[0] = s[0] || {});
  (d.value || (d.value = i || ""), d.type || (d.type = "Error"));
}
function ma(a, i) {
  const r = Sg(a);
  if (!r) return;
  const o = { type: "generic", handled: !0 },
    s = r.mechanism;
  if (((r.mechanism = { ...o, ...s, ...i }), i && "data" in i)) {
    const d = { ...s?.data, ...i.data };
    r.mechanism.data = d;
  }
}
function lh(a) {
  if (G0(a)) return !0;
  try {
    Xn(a, "__sentry_captured__", !0);
  } catch {}
  return !1;
}
function G0(a) {
  try {
    return a.__sentry_captured__;
  } catch {}
}
const Eg = 1e3;
function Oi() {
  return pl() / Eg;
}
function X0() {
  const { performance: a } = at;
  if (!a?.now || !a.timeOrigin) return Oi;
  const i = a.timeOrigin;
  return () => (i + dr(() => a.now())) / Eg;
}
let ih;
function dn() {
  return (ih ?? (ih = X0()))();
}
function Q0(a) {
  const i = dn(),
    r = {
      sid: Oe(),
      init: !0,
      timestamp: i,
      started: i,
      duration: 0,
      status: "ok",
      errors: 0,
      ignoreDuration: !1,
      toJSON: () => Z0(r),
    };
  return (a && rl(r, a), r);
}
function rl(a, i = {}) {
  if (
    (i.user &&
      (!a.ipAddress && i.user.ip_address && (a.ipAddress = i.user.ip_address),
      !a.did &&
        !i.did &&
        (a.did = i.user.id || i.user.email || i.user.username)),
    (a.timestamp = i.timestamp || dn()),
    i.abnormal_mechanism && (a.abnormal_mechanism = i.abnormal_mechanism),
    i.ignoreDuration && (a.ignoreDuration = i.ignoreDuration),
    i.sid && (a.sid = i.sid.length === 32 ? i.sid : Oe()),
    i.init !== void 0 && (a.init = i.init),
    !a.did && i.did && (a.did = `${i.did}`),
    typeof i.started == "number" && (a.started = i.started),
    a.ignoreDuration)
  )
    a.duration = void 0;
  else if (typeof i.duration == "number") a.duration = i.duration;
  else {
    const r = a.timestamp - a.started;
    a.duration = r >= 0 ? r : 0;
  }
  (i.release && (a.release = i.release),
    i.environment && (a.environment = i.environment),
    !a.ipAddress && i.ipAddress && (a.ipAddress = i.ipAddress),
    !a.userAgent && i.userAgent && (a.userAgent = i.userAgent),
    typeof i.errors == "number" && (a.errors = i.errors),
    i.status && (a.status = i.status));
}
function V0(a, i) {
  let r = {};
  (a.status === "ok" && (r = { status: "exited" }), rl(a, r));
}
function Z0(a) {
  return {
    sid: `${a.sid}`,
    init: a.init,
    started: new Date(a.started * 1e3).toISOString(),
    timestamp: new Date(a.timestamp * 1e3).toISOString(),
    status: a.status,
    errors: a.errors,
    did:
      typeof a.did == "number" || typeof a.did == "string"
        ? `${a.did}`
        : void 0,
    duration: a.duration,
    abnormal_mechanism: a.abnormal_mechanism,
    attrs: {
      release: a.release,
      environment: a.environment,
      ip_address: a.ipAddress,
      user_agent: a.userAgent,
    },
  };
}
function Di(a, i, r = 2) {
  if (!i || typeof i != "object" || r <= 0) return i;
  if (a && Object.keys(i).length === 0) return a;
  const o = { ...a };
  for (const s in i)
    Object.prototype.hasOwnProperty.call(i, s) &&
      (o[s] = Di(o[s], i[s], r - 1));
  return o;
}
function uh() {
  return Oe();
}
function bg() {
  return Oe().substring(16);
}
function k0(a) {
  try {
    const i = at.WeakRef;
    if (typeof i == "function") return new i(a);
  } catch {}
  return a;
}
function Tg(a) {
  if (a) {
    if (typeof a == "object" && "deref" in a && typeof a.deref == "function")
      try {
        return a.deref();
      } catch {
        return;
      }
    return a;
  }
}
const as = "_sentrySpan";
function rh(a, i) {
  i ? Xn(a, as, k0(i)) : delete a[as];
}
function ch(a) {
  return Tg(a[as]);
}
const K0 = 100;
class Ge {
  constructor() {
    ((this._notifyingListeners = !1),
      (this._scopeListeners = []),
      (this._eventProcessors = []),
      (this._breadcrumbs = []),
      (this._attachments = []),
      (this._user = {}),
      (this._tags = {}),
      (this._attributes = {}),
      (this._extra = {}),
      (this._contexts = {}),
      (this._sdkProcessingMetadata = {}),
      (this._propagationContext = { traceId: uh(), sampleRand: lr() }));
  }
  clone() {
    const i = new Ge();
    return (
      (i._breadcrumbs = [...this._breadcrumbs]),
      (i._tags = { ...this._tags }),
      (i._attributes = { ...this._attributes }),
      (i._extra = { ...this._extra }),
      (i._contexts = { ...this._contexts }),
      this._contexts.flags &&
        (i._contexts.flags = { values: [...this._contexts.flags.values] }),
      (i._user = this._user),
      (i._level = this._level),
      (i._session = this._session),
      (i._transactionName = this._transactionName),
      (i._fingerprint = this._fingerprint),
      (i._eventProcessors = [...this._eventProcessors]),
      (i._attachments = [...this._attachments]),
      (i._sdkProcessingMetadata = { ...this._sdkProcessingMetadata }),
      (i._propagationContext = { ...this._propagationContext }),
      (i._client = this._client),
      (i._lastEventId = this._lastEventId),
      (i._conversationId = this._conversationId),
      rh(i, ch(this)),
      i
    );
  }
  setClient(i) {
    this._client = i;
  }
  setLastEventId(i) {
    this._lastEventId = i;
  }
  getClient() {
    return this._client;
  }
  lastEventId() {
    return this._lastEventId;
  }
  addScopeListener(i) {
    this._scopeListeners.push(i);
  }
  addEventProcessor(i) {
    return (this._eventProcessors.push(i), this);
  }
  setUser(i) {
    return (
      (this._user = i || {
        email: void 0,
        id: void 0,
        ip_address: void 0,
        username: void 0,
      }),
      this._session && rl(this._session, { user: i }),
      this._notifyScopeListeners(),
      this
    );
  }
  getUser() {
    return this._user;
  }
  setConversationId(i) {
    return (
      (this._conversationId = i || void 0),
      this._notifyScopeListeners(),
      this
    );
  }
  setTags(i) {
    return (
      (this._tags = { ...this._tags, ...i }),
      this._notifyScopeListeners(),
      this
    );
  }
  setTag(i, r) {
    return this.setTags({ [i]: r });
  }
  setAttributes(i) {
    return (
      (this._attributes = { ...this._attributes, ...i }),
      this._notifyScopeListeners(),
      this
    );
  }
  setAttribute(i, r) {
    return this.setAttributes({ [i]: r });
  }
  removeAttribute(i) {
    return (
      i in this._attributes &&
        (delete this._attributes[i], this._notifyScopeListeners()),
      this
    );
  }
  setExtras(i) {
    return (
      (this._extra = { ...this._extra, ...i }),
      this._notifyScopeListeners(),
      this
    );
  }
  setExtra(i, r) {
    return (
      (this._extra = { ...this._extra, [i]: r }),
      this._notifyScopeListeners(),
      this
    );
  }
  setFingerprint(i) {
    return ((this._fingerprint = i), this._notifyScopeListeners(), this);
  }
  setLevel(i) {
    return ((this._level = i), this._notifyScopeListeners(), this);
  }
  setTransactionName(i) {
    return ((this._transactionName = i), this._notifyScopeListeners(), this);
  }
  setContext(i, r) {
    return (
      r === null ? delete this._contexts[i] : (this._contexts[i] = r),
      this._notifyScopeListeners(),
      this
    );
  }
  setSession(i) {
    return (
      i ? (this._session = i) : delete this._session,
      this._notifyScopeListeners(),
      this
    );
  }
  getSession() {
    return this._session;
  }
  update(i) {
    if (!i) return this;
    const r = typeof i == "function" ? i(this) : i,
      o = r instanceof Ge ? r.getScopeData() : _i(r) ? i : void 0,
      {
        tags: s,
        attributes: d,
        extra: p,
        user: _,
        contexts: g,
        level: y,
        fingerprint: M = [],
        propagationContext: D,
        conversationId: H,
      } = o || {};
    return (
      (this._tags = { ...this._tags, ...s }),
      (this._attributes = { ...this._attributes, ...d }),
      (this._extra = { ...this._extra, ...p }),
      (this._contexts = { ...this._contexts, ...g }),
      _ && Object.keys(_).length && (this._user = _),
      y && (this._level = y),
      M.length && (this._fingerprint = M),
      D && (this._propagationContext = D),
      H && (this._conversationId = H),
      this
    );
  }
  clear() {
    return (
      (this._breadcrumbs = []),
      (this._tags = {}),
      (this._attributes = {}),
      (this._extra = {}),
      (this._user = {}),
      (this._contexts = {}),
      (this._level = void 0),
      (this._transactionName = void 0),
      (this._fingerprint = void 0),
      (this._session = void 0),
      (this._conversationId = void 0),
      rh(this, void 0),
      (this._attachments = []),
      this.setPropagationContext({ traceId: uh(), sampleRand: lr() }),
      this._notifyScopeListeners(),
      this
    );
  }
  addBreadcrumb(i, r) {
    const o = typeof r == "number" ? r : K0;
    if (o <= 0) return this;
    const s = {
      timestamp: Oi(),
      ...i,
      message: i.message ? es(i.message, 2048) : i.message,
    };
    return (
      this._breadcrumbs.push(s),
      this._breadcrumbs.length > o &&
        ((this._breadcrumbs = this._breadcrumbs.slice(-o)),
        this._client?.recordDroppedEvent("buffer_overflow", "log_item")),
      this._notifyScopeListeners(),
      this
    );
  }
  getLastBreadcrumb() {
    return this._breadcrumbs[this._breadcrumbs.length - 1];
  }
  clearBreadcrumbs() {
    return ((this._breadcrumbs = []), this._notifyScopeListeners(), this);
  }
  addAttachment(i) {
    return (this._attachments.push(i), this);
  }
  clearAttachments() {
    return ((this._attachments = []), this);
  }
  getScopeData() {
    return {
      breadcrumbs: this._breadcrumbs,
      attachments: this._attachments,
      contexts: this._contexts,
      tags: this._tags,
      attributes: this._attributes,
      extra: this._extra,
      user: this._user,
      level: this._level,
      fingerprint: this._fingerprint || [],
      eventProcessors: this._eventProcessors,
      propagationContext: this._propagationContext,
      sdkProcessingMetadata: this._sdkProcessingMetadata,
      transactionName: this._transactionName,
      span: ch(this),
      conversationId: this._conversationId,
    };
  }
  setSDKProcessingMetadata(i) {
    return (
      (this._sdkProcessingMetadata = Di(this._sdkProcessingMetadata, i, 2)),
      this
    );
  }
  setPropagationContext(i) {
    return ((this._propagationContext = i), this);
  }
  getPropagationContext() {
    return this._propagationContext;
  }
  captureException(i, r) {
    const o = r?.event_id || Oe();
    if (!this._client)
      return (
        Z &&
          G.warn("No client configured on scope - will not capture exception!"),
        o
      );
    const s = new Error("Sentry syntheticException");
    return (
      this._client.captureException(
        i,
        { originalException: i, syntheticException: s, ...r, event_id: o },
        this,
      ),
      o
    );
  }
  captureMessage(i, r, o) {
    const s = o?.event_id || Oe();
    if (!this._client)
      return (
        Z &&
          G.warn("No client configured on scope - will not capture message!"),
        s
      );
    const d = o?.syntheticException ?? new Error(i);
    return (
      this._client.captureMessage(
        i,
        r,
        { originalException: i, syntheticException: d, ...o, event_id: s },
        this,
      ),
      s
    );
  }
  captureEvent(i, r) {
    const o = i.event_id || r?.event_id || Oe();
    return this._client
      ? (this._client.captureEvent(i, { ...r, event_id: o }, this), o)
      : (Z && G.warn("No client configured on scope - will not capture event!"),
        o);
  }
  _notifyScopeListeners() {
    this._notifyingListeners ||
      ((this._notifyingListeners = !0),
      this._scopeListeners.forEach((i) => {
        i(this);
      }),
      (this._notifyingListeners = !1));
  }
}
function J0() {
  return fl("defaultCurrentScope", () => new Ge());
}
function $0() {
  return fl("defaultIsolationScope", () => new Ge());
}
const oh = (a) => a instanceof Promise && !a[Ag],
  Ag = Symbol("chained PromiseLike"),
  I0 = (a, i, r) => {
    const o = a.then(
      (s) => (i(s), s),
      (s) => {
        throw (r(s), s);
      },
    );
    return oh(o) && oh(a) ? o : F0(a, o);
  },
  F0 = (a, i) => {
    if (!i) return a;
    let r = !1;
    for (const o in a) {
      if (o in i) continue;
      r = !0;
      const s = a[o];
      typeof s == "function"
        ? Object.defineProperty(i, o, {
            value: (...d) => s.apply(a, d),
            enumerable: !0,
            configurable: !0,
            writable: !0,
          })
        : (i[o] = s);
    }
    return (r && Object.assign(i, { [Ag]: !0 }), i);
  };
class W0 {
  constructor(i, r) {
    let o;
    i ? (o = i) : (o = new Ge());
    let s;
    (r ? (s = r) : (s = new Ge()),
      (this._stack = [{ scope: o }]),
      (this._isolationScope = s));
  }
  withScope(i) {
    const r = this._pushScope();
    let o;
    try {
      o = i(r);
    } catch (s) {
      throw (this._popScope(), s);
    }
    return Ti(o)
      ? I0(
          o,
          () => this._popScope(),
          () => this._popScope(),
        )
      : (this._popScope(), o);
  }
  getClient() {
    return this.getStackTop().client;
  }
  getScope() {
    return this.getStackTop().scope;
  }
  getIsolationScope() {
    return this._isolationScope;
  }
  getStackTop() {
    return this._stack[this._stack.length - 1];
  }
  _pushScope() {
    const i = this.getScope().clone();
    return (this._stack.push({ client: this.getClient(), scope: i }), i);
  }
  _popScope() {
    return this._stack.length <= 1 ? !1 : !!this._stack.pop();
  }
}
function cl() {
  const a = cr(),
    i = or(a);
  return (i.stack = i.stack || new W0(J0(), $0()));
}
function P0(a) {
  return cl().withScope(a);
}
function tS(a, i) {
  const r = cl();
  return r.withScope(() => ((r.getStackTop().scope = a), i(a)));
}
function sh(a) {
  return cl().withScope(() => a(cl().getIsolationScope()));
}
function eS() {
  return {
    withIsolationScope: sh,
    withScope: P0,
    withSetScope: tS,
    withSetIsolationScope: (a, i) => sh(i),
    getCurrentScope: () => cl().getScope(),
    getIsolationScope: () => cl().getIsolationScope(),
  };
}
function Os(a) {
  const i = or(a);
  return i.acs ? i.acs : eS();
}
function nS(a) {
  return (
    typeof a == "object" &&
    a != null &&
    !Array.isArray(a) &&
    Object.keys(a).includes("value")
  );
}
function aS(a, i) {
  const { value: r, unit: o } = nS(a) ? a : { value: a, unit: void 0 },
    s = lS(r),
    d = o && typeof o == "string" ? { unit: o } : {};
  if (s) return { ...s, ...d };
  if (!i || (i === "skip-undefined" && r === void 0)) return;
  let p = "";
  try {
    p = JSON.stringify(r) ?? "";
  } catch {}
  return { value: p, type: "string", ...d };
}
function fh(a, i = !1) {
  const r = {};
  for (const [o, s] of Object.entries(a ?? {})) {
    const d = aS(s, i);
    d && (r[o] = d);
  }
  return r;
}
function lS(a) {
  if (Array.isArray(a)) return { value: a, type: "array" };
  const i =
    typeof a == "string"
      ? "string"
      : typeof a == "boolean"
        ? "boolean"
        : typeof a == "number" && !Number.isNaN(a)
          ? Number.isInteger(a)
            ? "integer"
            : "double"
          : null;
  if (i) return { value: a, type: i };
}
function Ue() {
  const a = cr();
  return Os(a).getCurrentScope();
}
function Xe() {
  const a = cr();
  return Os(a).getIsolationScope();
}
function iS() {
  return fl("globalScope", () => new Ge());
}
function hl(...a) {
  const i = cr(),
    r = Os(i);
  if (a.length === 2) {
    const [o, s] = a;
    return o ? r.withSetScope(o, s) : r.withScope(s);
  }
  return r.withScope(a[0]);
}
function Ht() {
  return Ue().getClient();
}
function uS(a) {
  const i = a.getPropagationContext(),
    { traceId: r, parentSpanId: o, propagationSpanId: s } = i,
    d = { trace_id: r, span_id: s || bg() };
  return (o && (d.parent_span_id = o), d);
}
const rS = "sentry.source",
  cS = "sentry.sample_rate",
  oS = "sentry.previous_trace_sample_rate",
  Og = "sentry.op",
  sS = "sentry.origin",
  Dg = "sentry.profile_id",
  Rg = "sentry.exclusive_time",
  fS = "gen_ai.conversation.id",
  dS = 0,
  mS = 1,
  pS = "_sentryScope",
  hS = "_sentryIsolationScope";
function ls(a) {
  const i = a;
  return { scope: i[pS], isolationScope: Tg(i[hS]) };
}
const dh = "sentry-";
function gS(a) {
  const i = yS(a);
  if (!i) return;
  const r = Object.entries(i).reduce((o, [s, d]) => {
    if (s.startsWith(dh)) {
      const p = s.slice(dh.length);
      o[p] = d;
    }
    return o;
  }, {});
  if (Object.keys(r).length > 0) return r;
}
function yS(a) {
  if (!(!a || (!fn(a) && !Array.isArray(a))))
    return Array.isArray(a)
      ? a.reduce((i, r) => {
          const o = mh(r);
          return (
            Object.entries(o).forEach(([s, d]) => {
              i[s] = d;
            }),
            i
          );
        }, {})
      : mh(a);
}
function mh(a) {
  return a
    .split(",")
    .map((i) => {
      const r = i.indexOf("=");
      if (r === -1) return [];
      const o = i.slice(0, r),
        s = i.slice(r + 1);
      return [o, s].map((d) => {
        try {
          return decodeURIComponent(d.trim());
        } catch {
          return;
        }
      });
    })
    .reduce((i, [r, o]) => (r && o && (i[r] = o), i), {});
}
const _S = /^o(\d+)\./,
  vS =
    /^(?:(\w+):)\/\/(?:(\w+)(?::(\w+)?)?@)((?:\[[:.%\w]+\]|[\w.-]+))(?::(\d+))?\/(.+)/;
function SS(a) {
  return a === "http" || a === "https";
}
function gl(a, i = !1) {
  const {
    host: r,
    path: o,
    pass: s,
    port: d,
    projectId: p,
    protocol: _,
    publicKey: g,
  } = a;
  return `${_}://${g}${i && s ? `:${s}` : ""}@${r}${d ? `:${d}` : ""}/${o && `${o}/`}${p}`;
}
function ES(a) {
  const i = vS.exec(a);
  if (!i) {
    dl(() => {
      console.error(`Invalid Sentry Dsn: ${a}`);
    });
    return;
  }
  const [r, o, s = "", d = "", p = "", _ = ""] = i.slice(1);
  let g = "",
    y = _;
  const M = y.split("/");
  if ((M.length > 1 && ((g = M.slice(0, -1).join("/")), (y = M.pop())), y)) {
    const D = y.match(/^\d+/);
    D && (y = D[0]);
  }
  return Ng({
    host: d,
    pass: s,
    path: g,
    projectId: y,
    port: p,
    protocol: r,
    publicKey: o,
  });
}
function Ng(a) {
  return {
    protocol: a.protocol,
    publicKey: a.publicKey || "",
    pass: a.pass || "",
    host: a.host,
    port: a.port || "",
    path: a.path || "",
    projectId: a.projectId,
  };
}
function bS(a) {
  if (!Z) return !0;
  const { port: i, projectId: r, protocol: o } = a;
  return ["protocol", "publicKey", "host", "projectId"].find((p) =>
    a[p] ? !1 : (G.error(`Invalid Sentry Dsn: ${p} missing`), !0),
  )
    ? !1
    : r.match(/^\d+$/)
      ? SS(o)
        ? i && isNaN(parseInt(i, 10))
          ? (G.error(`Invalid Sentry Dsn: Invalid port ${i}`), !1)
          : !0
        : (G.error(`Invalid Sentry Dsn: Invalid protocol ${o}`), !1)
      : (G.error(`Invalid Sentry Dsn: Invalid projectId ${r}`), !1);
}
function TS(a) {
  return a.match(_S)?.[1];
}
function AS(a) {
  const i = a.getOptions(),
    { host: r } = a.getDsn() || {};
  let o;
  return (i.orgId ? (o = String(i.orgId)) : r && (o = TS(r)), o);
}
function Mg(a) {
  const i = typeof a == "string" ? ES(a) : Ng(a);
  if (!(!i || !bS(i))) return i;
}
function OS(a) {
  if (typeof a == "boolean") return Number(a);
  const i = typeof a == "string" ? parseFloat(a) : a;
  if (!(typeof i != "number" || isNaN(i) || i < 0 || i > 1)) return i;
}
const zg = 1;
let ph = !1;
function DS(a) {
  const { spanId: i, traceId: r, isRemote: o } = a.spanContext(),
    s = o ? i : mr(a).parent_span_id,
    d = ls(a).scope,
    p = o ? d?.getPropagationContext().propagationSpanId || bg() : i;
  return { parent_span_id: s, span_id: p, trace_id: r };
}
function RS(a) {
  if (a && a.length > 0)
    return a.map(
      ({
        context: { spanId: i, traceId: r, traceFlags: o, ...s },
        attributes: d,
      }) => ({
        span_id: i,
        trace_id: r,
        sampled: o === zg,
        attributes: d,
        ...s,
      }),
    );
}
function hh(a) {
  return typeof a == "number"
    ? gh(a)
    : Array.isArray(a)
      ? a[0] + a[1] / 1e9
      : a instanceof Date
        ? gh(a.getTime())
        : dn();
}
function gh(a) {
  return a > 9999999999 ? a / 1e3 : a;
}
function mr(a) {
  if (CS(a)) return a.getSpanJSON();
  const { spanId: i, traceId: r } = a.spanContext();
  if (zS(a)) {
    const {
      attributes: o,
      startTime: s,
      name: d,
      endTime: p,
      status: _,
      links: g,
    } = a;
    return {
      span_id: i,
      trace_id: r,
      data: o,
      description: d,
      parent_span_id: NS(a),
      start_timestamp: hh(s),
      timestamp: hh(p) || void 0,
      status: xS(_),
      op: o[Og],
      origin: o[sS],
      links: RS(g),
    };
  }
  return { span_id: i, trace_id: r, start_timestamp: 0, data: {} };
}
function NS(a) {
  return "parentSpanId" in a
    ? a.parentSpanId
    : "parentSpanContext" in a
      ? a.parentSpanContext?.spanId
      : void 0;
}
function MS(a) {
  return {
    ...a,
    attributes: fh(a.attributes),
    links: a.links?.map((i) => ({ ...i, attributes: fh(i.attributes) })),
  };
}
function zS(a) {
  const i = a;
  return (
    !!i.attributes && !!i.startTime && !!i.name && !!i.endTime && !!i.status
  );
}
function CS(a) {
  return typeof a.getSpanJSON == "function";
}
function US(a) {
  const { traceFlags: i } = a.spanContext();
  return i === zg;
}
function xS(a) {
  if (!(!a || a.code === dS))
    return a.code === mS ? "ok" : a.message || "internal_error";
}
const HS = "_sentryRootSpan",
  Cg = LS;
function LS(a) {
  return a[HS] || a;
}
function yh() {
  ph ||
    (dl(() => {
      console.warn(
        "[Sentry] Returning null from `beforeSendSpan` is disallowed. To drop certain spans, configure the respective integrations directly or use `ignoreSpans`.",
      );
    }),
    (ph = !0));
}
function _h(a) {
  if (typeof __SENTRY_TRACING__ == "boolean" && !__SENTRY_TRACING__) return !1;
  const i = a || Ht()?.getOptions();
  return !!i && (i.tracesSampleRate != null || !!i.tracesSampler);
}
function vh(a) {
  G.log(
    `Ignoring span ${a.op} - ${a.description} because it matches \`ignoreSpans\`.`,
  );
}
function Sh(a, i) {
  if (!i?.length) return !1;
  for (const r of i) {
    if (jS(r)) {
      if (a.description && yi(a.description, r)) return (Z && vh(a), !0);
      continue;
    }
    const o = !!r.attributes && Object.keys(r.attributes).length > 0;
    if (!r.name && !r.op && !o) continue;
    const s = r.name ? a.description && yi(a.description, r.name) : !0,
      d = r.op ? a.op && yi(a.op, r.op) : !0,
      p = r.attributes
        ? Object.entries(r.attributes).every(([_, g]) =>
            BS(a.attributes?.[_], g),
          )
        : !0;
    if (s && d && p) return (Z && vh(a), !0);
  }
  return !1;
}
function BS(a, i) {
  return typeof a == "string" && (typeof i == "string" || i instanceof RegExp)
    ? yi(a, i)
    : Array.isArray(a) && Array.isArray(i)
      ? a.length === i.length && a.every((r, o) => r === i[o])
      : a === i;
}
function wS(a, i) {
  const r = i.parent_span_id,
    o = i.span_id;
  if (r) for (const s of a) s.parent_span_id === o && (s.parent_span_id = r);
}
function jS(a) {
  return typeof a == "string" || a instanceof RegExp;
}
const qS = Symbol.for("sentry.nonRecordingSpan");
function YS(a) {
  return !!a && a[qS] === !0;
}
const Ds = "production",
  GS = "_frozenDsc";
function Ug(a, i) {
  const r = i.getOptions(),
    { publicKey: o } = i.getDsn() || {},
    s = {
      environment: r.environment || Ds,
      release: r.release,
      public_key: o,
      trace_id: a,
      org_id: AS(i),
    };
  return (i.emit("createDsc", s), s);
}
function xg(a, i) {
  const r = i.getPropagationContext();
  return r.dsc || Ug(r.traceId, a);
}
function XS(a) {
  const i = Ht();
  if (!i) return {};
  const r = Cg(a),
    o = mr(r),
    s = o.data,
    d = r.spanContext().traceState,
    p = d?.get("sentry.sample_rate") ?? s[cS] ?? s[oS];
  function _(Ot) {
    return (
      (typeof p == "number" || typeof p == "string") &&
        (Ot.sample_rate = `${p}`),
      Ot
    );
  }
  const g = r[GS];
  if (g) return _(g);
  const y = YS(r),
    M = y && r.dropReason === "ignored";
  if (y && (!_h(i.getOptions()) || M)) {
    const Ot = ls(r).scope;
    if (Ot) {
      const gt = { ...xg(i, Ot) };
      return (M && (gt.sampled = "false"), _(gt));
    }
  }
  const D = d?.get("sentry.dsc"),
    H = D && gS(D);
  if (H) return _(H);
  const x = Ug(a.spanContext().traceId, i),
    V = s[rS] ?? s["sentry.segment.name.source"],
    ct = o.description;
  return (
    V !== "url" && ct && (x.transaction = ct),
    _h() &&
      ((x.sampled = String(US(r))),
      (x.sample_rand =
        d?.get("sentry.sample_rand") ??
        ls(r).scope?.getPropagationContext().sampleRand.toString())),
    _(x),
    i.emit("createDsc", x, r),
    x
  );
}
function QS(a) {
  return !!a && typeof a == "function" && "_streamed" in a && !!a._streamed;
}
function yl(a, i = []) {
  return [a, i];
}
function Eh(a, i) {
  const [r, o] = a;
  return [r, [...o, i]];
}
function is(a, i) {
  const r = a[1];
  for (const o of r) {
    const s = o[0].type;
    if (i(o, s)) return !0;
  }
  return !1;
}
function VS(a, i) {
  return is(a, (r, o) => i.includes(o));
}
function us(a) {
  const i = or(at);
  return i.encodePolyfill ? i.encodePolyfill(a) : new TextEncoder().encode(a);
}
function ZS(a) {
  const [i, r] = a;
  let o = JSON.stringify(i);
  function s(d) {
    typeof o == "string"
      ? (o = typeof d == "string" ? o + d : [us(o), d])
      : o.push(typeof d == "string" ? us(d) : d);
  }
  for (const d of r) {
    const [p, _] = d;
    if (
      (s(`
${JSON.stringify(p)}
`),
      typeof _ == "string" || _ instanceof Uint8Array)
    )
      s(_);
    else {
      let g;
      try {
        g = JSON.stringify(_);
      } catch {
        g = JSON.stringify(on(_));
      }
      s(g);
    }
  }
  return typeof o == "string" ? o : kS(o);
}
function kS(a) {
  const i = a.reduce((s, d) => s + d.length, 0),
    r = new Uint8Array(i);
  let o = 0;
  for (const s of a) (r.set(s, o), (o += s.length));
  return r;
}
function KS(a) {
  const i = typeof a.data == "string" ? us(a.data) : a.data;
  return [
    {
      type: "attachment",
      length: i.length,
      filename: a.filename,
      content_type: a.contentType,
      attachment_type: a.attachmentType,
    },
    i,
  ];
}
const Hg = {
  sessions: "session",
  event: "error",
  client_report: "internal",
  user_report: "default",
  profile_chunk: "profile",
  replay_event: "replay",
  replay_recording: "replay",
  check_in: "monitor",
  raw_security: "security",
  log: "log_item",
  trace_metric: "metric",
};
function JS(a) {
  return a in Hg;
}
function bh(a) {
  return JS(a) ? Hg[a] : a;
}
function Lg(a) {
  if (!a?.sdk) return;
  const { name: i, version: r } = a.sdk;
  return { name: i, version: r };
}
function $S(a, i, r, o) {
  const s = a.sdkProcessingMetadata?.dynamicSamplingContext;
  return {
    event_id: a.event_id,
    sent_at: new Date(pl()).toISOString(),
    ...(i && { sdk: i }),
    ...(!!r && o && { dsn: gl(o) }),
    ...(s && { trace: s }),
  };
}
function IS(a, i) {
  if (!i) return a;
  const r = a.sdk || {};
  return (
    (a.sdk = {
      ...r,
      name: r.name || i.name,
      version: r.version || i.version,
      integrations: [...(a.sdk?.integrations || []), ...(i.integrations || [])],
      packages: [...(a.sdk?.packages || []), ...(i.packages || [])],
      settings:
        a.sdk?.settings || i.settings
          ? { ...a.sdk?.settings, ...i.settings }
          : void 0,
    }),
    a
  );
}
function FS(a, i, r, o) {
  const s = Lg(r),
    d = {
      sent_at: new Date(pl()).toISOString(),
      ...(s && { sdk: s }),
      ...(!!o && i && { dsn: gl(i) }),
    },
    p =
      "aggregates" in a
        ? [{ type: "sessions" }, a]
        : [{ type: "session" }, a.toJSON()];
  return yl(d, [p]);
}
function WS(a, i, r, o) {
  const s = Lg(r),
    d = a.type && a.type !== "replay_event" ? a.type : "event";
  IS(a, r?.sdk);
  const p = $S(a, s, o, i);
  return (delete a.sdkProcessingMetadata, yl(p, [[{ type: d }, a]]));
}
function PS(a) {
  return a.getOptions().traceLifecycle === "stream";
}
function tE(a, i) {
  const {
    fingerprint: r,
    span: o,
    breadcrumbs: s,
    sdkProcessingMetadata: d,
  } = i;
  (eE(a, i), o && lE(a, o), iE(a, r), nE(a, s), aE(a, d));
}
function Th(a, i) {
  const {
    extra: r,
    tags: o,
    attributes: s,
    user: d,
    contexts: p,
    level: _,
    sdkProcessingMetadata: g,
    breadcrumbs: y,
    fingerprint: M,
    eventProcessors: D,
    attachments: H,
    propagationContext: x,
    transactionName: V,
    span: ct,
  } = i;
  (pi(a, "extra", r),
    pi(a, "tags", o),
    pi(a, "attributes", s),
    pi(a, "user", d),
    pi(a, "contexts", p),
    (a.sdkProcessingMetadata = Di(a.sdkProcessingMetadata, g, 2)),
    _ && (a.level = _),
    V && (a.transactionName = V),
    ct && (a.span = ct),
    y.length && (a.breadcrumbs = [...a.breadcrumbs, ...y]),
    M.length && (a.fingerprint = [...a.fingerprint, ...M]),
    D.length && (a.eventProcessors = [...a.eventProcessors, ...D]),
    H.length && (a.attachments = [...a.attachments, ...H]),
    (a.propagationContext = { ...a.propagationContext, ...x }));
}
function pi(a, i, r) {
  a[i] = Di(a[i], r, 1);
}
function Bg(a, i) {
  const r = iS().getScopeData();
  return (a && Th(r, a.getScopeData()), i && Th(r, i.getScopeData()), r);
}
function eE(a, i) {
  const {
    extra: r,
    tags: o,
    user: s,
    contexts: d,
    level: p,
    transactionName: _,
  } = i;
  (Object.keys(r).length && (a.extra = { ...r, ...a.extra }),
    Object.keys(o).length && (a.tags = { ...o, ...a.tags }),
    Object.keys(s).length && (a.user = { ...s, ...a.user }),
    Object.keys(d).length && (a.contexts = { ...d, ...a.contexts }),
    p && (a.level = p),
    _ && a.type !== "transaction" && (a.transaction = _));
}
function nE(a, i) {
  const r = [...(a.breadcrumbs || []), ...i];
  a.breadcrumbs = r.length ? r : void 0;
}
function aE(a, i) {
  a.sdkProcessingMetadata = { ...a.sdkProcessingMetadata, ...i };
}
function lE(a, i) {
  ((a.contexts = { trace: DS(i), ...a.contexts }),
    (a.sdkProcessingMetadata = {
      dynamicSamplingContext: XS(i),
      ...a.sdkProcessingMetadata,
    }));
  const r = Cg(i),
    o = mr(r).description;
  o && !a.transaction && a.type === "transaction" && (a.transaction = o);
}
function iE(a, i) {
  ((a.fingerprint = a.fingerprint
    ? Array.isArray(a.fingerprint)
      ? a.fingerprint
      : [a.fingerprint]
    : []),
    i && (a.fingerprint = a.fingerprint.concat(i)),
    a.fingerprint.length || delete a.fingerprint);
}
const uE = "url.full";
function wg(a, i) {
  const r = a.attributes ?? (a.attributes = {});
  Object.entries(i).forEach(([o, s]) => {
    s != null && !(o in r) && (r[o] = s);
  });
}
const ko = 0,
  Ah = 1,
  Oh = 2;
function Ri(a) {
  return new vi((i) => {
    i(a);
  });
}
function jg(a) {
  return new vi((i, r) => {
    r(a);
  });
}
class vi {
  constructor(i) {
    ((this._state = ko), (this._handlers = []), this._runExecutor(i));
  }
  then(i, r) {
    return new vi((o, s) => {
      (this._handlers.push([
        !1,
        (d) => {
          if (!i) o(d);
          else
            try {
              o(i(d));
            } catch (p) {
              s(p);
            }
        },
        (d) => {
          if (!r) s(d);
          else
            try {
              o(r(d));
            } catch (p) {
              s(p);
            }
        },
      ]),
        this._executeHandlers());
    });
  }
  catch(i) {
    return this.then((r) => r, i);
  }
  finally(i) {
    return new vi((r, o) => {
      let s, d;
      return this.then(
        (p) => {
          ((d = !1), (s = p), i && i());
        },
        (p) => {
          ((d = !0), (s = p), i && i());
        },
      ).then(() => {
        if (d) {
          o(s);
          return;
        }
        r(s);
      });
    });
  }
  _executeHandlers() {
    if (this._state === ko) return;
    const i = this._handlers.slice();
    ((this._handlers = []),
      i.forEach((r) => {
        r[0] ||
          (this._state === Ah && r[1](this._value),
          this._state === Oh && r[2](this._value),
          (r[0] = !0));
      }));
  }
  _runExecutor(i) {
    const r = (d, p) => {
        if (this._state === ko) {
          if (Ti(p)) {
            p.then(o, s);
            return;
          }
          ((this._state = d), (this._value = p), this._executeHandlers());
        }
      },
      o = (d) => {
        r(Ah, d);
      },
      s = (d) => {
        r(Oh, d);
      };
    try {
      i(o, s);
    } catch (d) {
      s(d);
    }
  }
}
function rE(a, i, r, o = 0) {
  try {
    const s = rs(i, r, a, o);
    return Ti(s) ? s : Ri(s);
  } catch (s) {
    return jg(s);
  }
}
function rs(a, i, r, o) {
  const s = r[o];
  if (!a || !s) return a;
  const d = s({ ...a }, i);
  return (
    Z && d === null && G.log(`Event processor "${s.id || "?"}" dropped event`),
    Ti(d) ? d.then((p) => rs(p, i, r, o + 1)) : rs(d, i, r, o + 1)
  );
}
let oa, Dh, Rh, jn;
function cE(a) {
  const i = at._sentryDebugIds,
    r = at._debugIds;
  if (!i && !r) return {};
  const o = i ? Object.keys(i) : [],
    s = r ? Object.keys(r) : [];
  if (jn && o.length === Dh && s.length === Rh) return jn;
  ((Dh = o.length), (Rh = s.length), (jn = {}), oa || (oa = {}));
  const d = (p, _) => {
    for (const g of p) {
      const y = _[g],
        M = oa?.[g];
      if (M && jn && y) ((jn[M[0]] = y), oa && (oa[g] = [M[0], y]));
      else if (y) {
        const D = a(g);
        for (let H = D.length - 1; H >= 0; H--) {
          const V = D[H]?.filename;
          if (V && jn && oa) {
            ((jn[V] = y), (oa[g] = [V, y]));
            break;
          }
        }
      }
    }
  };
  return (i && d(o, i), r && d(s, r), jn);
}
function oE(a, i, r, o, s, d) {
  const { normalizeDepth: p = 3, normalizeMaxBreadth: _ = 1e3 } = a,
    g = {
      ...i,
      event_id: i.event_id || r.event_id || Oe(),
      timestamp: i.timestamp || Oi(),
    },
    y = r.integrations || a.integrations.map((gt) => gt.name);
  (sE(g, a),
    mE(g, y),
    s && s.emit("applyFrameMetadata", i),
    i.type === void 0 && fE(g, a.stackParser));
  const M = hE(o, r.captureContext);
  r.mechanism && ma(g, r.mechanism);
  const D = s ? s.getEventProcessors() : [],
    H = Bg(d, M),
    x = [...(r.attachments || []), ...H.attachments];
  (x.length && (r.attachments = x), tE(g, H));
  const V = [...D, ...H.eventProcessors];
  return (r.data && r.data.__sentry__ === !0 ? Ri(g) : rE(V, g, r)).then(
    (gt) => (gt && dE(gt), typeof p == "number" && p > 0 ? pE(gt, p, _) : gt),
  );
}
function sE(a, i) {
  const { environment: r, release: o, dist: s, maxValueLength: d } = i;
  ((a.environment = a.environment || r || Ds),
    !a.release && o && (a.release = o),
    !a.dist && s && (a.dist = s));
  const p = a.request;
  (p?.url && d && (p.url = es(p.url, d)),
    d &&
      a.exception?.values?.forEach((_) => {
        _.value && (_.value = es(_.value, d));
      }));
}
function fE(a, i) {
  const r = cE(i);
  a.exception?.values?.forEach((o) => {
    o.stacktrace?.frames?.forEach((s) => {
      s.filename && (s.debug_id = r[s.filename]);
    });
  });
}
function dE(a) {
  const i = {};
  if (
    (a.exception?.values?.forEach((o) => {
      o.stacktrace?.frames?.forEach((s) => {
        s.debug_id &&
          (s.abs_path
            ? (i[s.abs_path] = s.debug_id)
            : s.filename && (i[s.filename] = s.debug_id),
          delete s.debug_id);
      });
    }),
    Object.keys(i).length === 0)
  )
    return;
  ((a.debug_meta = a.debug_meta || {}),
    (a.debug_meta.images = a.debug_meta.images || []));
  const r = a.debug_meta.images;
  Object.entries(i).forEach(([o, s]) => {
    r.push({ type: "sourcemap", code_file: o, debug_id: s });
  });
}
function mE(a, i) {
  i.length > 0 &&
    ((a.sdk = a.sdk || {}),
    (a.sdk.integrations = [...(a.sdk.integrations || []), ...i]));
}
function pE(a, i, r) {
  if (!a) return null;
  const o = {
    ...a,
    ...(a.breadcrumbs && {
      breadcrumbs: a.breadcrumbs.map((s) => ({
        ...s,
        ...(s.data && { data: on(s.data, i, r) }),
      })),
    }),
    ...(a.user && { user: on(a.user, i, r) }),
    ...(a.contexts && { contexts: on(a.contexts, i, r) }),
    ...(a.extra && { extra: on(a.extra, i, r) }),
  };
  return (
    a.contexts?.trace &&
      o.contexts &&
      ((o.contexts.trace = a.contexts.trace),
      a.contexts.trace.data &&
        (o.contexts.trace.data = on(a.contexts.trace.data, i, r))),
    a.spans &&
      (o.spans = a.spans.map((s) => ({
        ...s,
        ...(s.data && { data: on(s.data, i, r) }),
      }))),
    a.contexts?.flags &&
      o.contexts &&
      (o.contexts.flags = on(a.contexts.flags, 3, r)),
    o
  );
}
function hE(a, i) {
  if (!i) return a;
  const r = a ? a.clone() : new Ge();
  return (r.update(i), r);
}
function gE(a) {
  if (a)
    return yE(a) ? { captureContext: a } : vE(a) ? { captureContext: a } : a;
}
function yE(a) {
  return a instanceof Ge || typeof a == "function";
}
const _E = [
  "user",
  "level",
  "extra",
  "contexts",
  "tags",
  "fingerprint",
  "propagationContext",
];
function vE(a) {
  return Object.keys(a).some((i) => _E.includes(i));
}
function Ni(a, i) {
  return Ue().captureException(a, gE(i));
}
function SE(a, i) {
  const o = { captureContext: i };
  return Ue().captureMessage(a, void 0, o);
}
function qg(a, i) {
  return Ue().captureEvent(a, i);
}
function EE(a, i) {
  Xe().setContext(a, i);
}
function ir(a, i) {
  Xe().setTag(a, i);
}
function bE() {
  return Xe().lastEventId();
}
async function TE(a) {
  const i = Ht();
  return i
    ? i.flush(a)
    : (Z && G.warn("Cannot flush events. No client defined."),
      Promise.resolve(!1));
}
function _l() {
  return !!Ht();
}
function Nh(a) {
  const i = Xe(),
    { user: r } = Bg(i, Ue()),
    { userAgent: o } = at.navigator || {},
    s = Q0({ user: r, ...(o && { userAgent: o }), ...a }),
    d = i.getSession();
  return (
    d?.status === "ok" && rl(d, { status: "exited" }),
    Yg(),
    i.setSession(s),
    s
  );
}
function Yg() {
  const a = Xe(),
    r = Ue().getSession() || a.getSession();
  (r && V0(r), Gg(), a.setSession());
}
function Gg() {
  const a = Xe(),
    i = Ht(),
    r = a.getSession();
  r && i && i.captureSession(r);
}
function Ko(a = !1) {
  if (a) {
    Yg();
    return;
  }
  Gg();
}
function Xg(a) {
  return (typeof a == "object" && typeof a.unref == "function" && a.unref(), a);
}
const AE = "7";
function Qg(a) {
  const i = a.protocol ? `${a.protocol}:` : "",
    r = a.port ? `:${a.port}` : "";
  return `${i}//${a.host}${r}${a.path ? `/${a.path}` : ""}/api/`;
}
function OE(a) {
  return `${Qg(a)}${a.projectId}/envelope/`;
}
function DE(a, i) {
  const r = { sentry_version: AE };
  return (
    a.publicKey && (r.sentry_key = a.publicKey),
    i && (r.sentry_client = `${i.name}/${i.version}`),
    new URLSearchParams(r).toString()
  );
}
function RE(a, i, r) {
  return i || `${OE(a)}?${DE(a, r)}`;
}
function NE(a, i) {
  const r = Mg(a);
  if (!r) return "";
  const o = `${Qg(r)}embed/error-page/`;
  let s = `dsn=${gl(r)}`;
  for (const d in i)
    if (d !== "dsn" && d !== "onClose")
      if (d === "user") {
        const p = i.user;
        if (!p) continue;
        (p.name && (s += `&name=${encodeURIComponent(p.name)}`),
          p.email && (s += `&email=${encodeURIComponent(p.email)}`));
      } else s += `&${encodeURIComponent(d)}=${encodeURIComponent(i[d])}`;
  return `${o}?${s}`;
}
const Mh = [];
function ME(a) {
  const i = {};
  return (
    a.forEach((r) => {
      const { name: o } = r,
        s = i[o];
      (s && !s.isDefaultInstance && r.isDefaultInstance) || (i[o] = r);
    }),
    Object.values(i)
  );
}
function zE(a) {
  const i = a.defaultIntegrations || [],
    r = a.integrations;
  i.forEach((s) => {
    s.isDefaultInstance = !0;
  });
  let o;
  if (Array.isArray(r)) o = [...i, ...r];
  else if (typeof r == "function") {
    const s = r(i);
    o = Array.isArray(s) ? s : [s];
  } else o = i;
  return ME(o);
}
function CE(a, i) {
  const r = {};
  return (
    i.forEach((o) => {
      o?.beforeSetup && o.beforeSetup(a);
    }),
    i.forEach((o) => {
      o && Vg(a, o, r);
    }),
    r
  );
}
function zh(a, i) {
  for (const r of i) r?.afterAllSetup && r.afterAllSetup(a);
}
function Vg(a, i, r) {
  if (r[i.name]) {
    Z &&
      G.log(`Integration skipped because it was already installed: ${i.name}`);
    return;
  }
  if (
    ((r[i.name] = i),
    !Mh.includes(i.name) &&
      typeof i.setupOnce == "function" &&
      (i.setupOnce(), Mh.push(i.name)),
    i.setup && typeof i.setup == "function" && i.setup(a),
    typeof i.preprocessEvent == "function")
  ) {
    const o = i.preprocessEvent.bind(i);
    a.on("preprocessEvent", (s, d) => o(s, d, a));
  }
  if (typeof i.processEvent == "function") {
    const o = i.processEvent.bind(i),
      s = Object.assign((d, p) => o(d, p, a), { id: i.name });
    a.addEventProcessor(s);
  }
  (["processSpan", "processSegmentSpan"].forEach((o) => {
    const s = i[o];
    typeof s == "function" && a.on(o, (d) => s.call(i, d, a));
  }),
    Z && G.log(`Integration installed: ${i.name}`));
}
function UE() {
  return typeof __SENTRY_BROWSER_BUNDLE__ < "u" && !!__SENTRY_BROWSER_BUNDLE__;
}
function xE() {
  return "npm";
}
function HE() {
  return (
    !UE() &&
    Object.prototype.toString.call(typeof process < "u" ? process : 0) ===
      "[object process]"
  );
}
function Rs() {
  return typeof window < "u" && (!HE() || LE());
}
function LE() {
  return at.process?.type === "renderer";
}
function BE(a, i) {
  const r = i ? "auto" : "never";
  return [
    {
      type: "log",
      item_count: a.length,
      content_type: "application/vnd.sentry.items.log+json",
    },
    {
      version: 2,
      ...(Rs() && { ingest_settings: { infer_ip: r, infer_user_agent: r } }),
      items: a,
    },
  ];
}
function wE(a, i, r, o, s) {
  const d = {};
  return (
    i?.sdk && (d.sdk = { name: i.sdk.name, version: i.sdk.version }),
    r && o && (d.dsn = gl(o)),
    yl(d, [BE(a, s)])
  );
}
function jE(a, i) {
  const r = i ?? qE(a) ?? [];
  if (r.length === 0) return;
  const o = a.getOptions(),
    s = wE(
      r,
      o._metadata,
      o.tunnel,
      a.getDsn(),
      a.getDataCollectionOptions().userInfo,
    );
  (Zg().set(a, []), a.emit("flushLogs"), a.sendEnvelope(s));
}
function qE(a) {
  return Zg().get(a);
}
function Zg() {
  return fl("clientToLogBufferMap", () => new WeakMap());
}
function YE(a, i) {
  const r = i ? "auto" : "never";
  return [
    {
      type: "trace_metric",
      item_count: a.length,
      content_type: "application/vnd.sentry.items.trace-metric+json",
    },
    {
      version: 2,
      ...(Rs() && { ingest_settings: { infer_ip: r, infer_user_agent: r } }),
      items: a,
    },
  ];
}
function GE(a, i, r, o, s) {
  const d = {};
  return (
    i?.sdk && (d.sdk = { name: i.sdk.name, version: i.sdk.version }),
    r && o && (d.dsn = gl(o)),
    yl(d, [YE(a, s)])
  );
}
function XE(a, i) {
  const r = i ?? QE(a) ?? [];
  if (r.length === 0) return;
  const o = a.getOptions(),
    s = GE(
      r,
      o._metadata,
      o.tunnel,
      a.getDsn(),
      a.getDataCollectionOptions().userInfo,
    );
  (kg().set(a, []), a.emit("flushMetrics"), a.sendEnvelope(s));
}
function QE(a) {
  return kg().get(a);
}
function kg() {
  return fl("clientToMetricBufferMap", () => new WeakMap());
}
function VE(a) {
  const i = {
    trace_id: a.trace_id,
    span_id: a.span_id,
    parent_span_id: a.parent_span_id,
    name: a.description || "",
    start_timestamp: a.start_timestamp,
    end_timestamp: a.timestamp || a.start_timestamp,
    status:
      !a.status || a.status === "ok" || a.status === "cancelled"
        ? "ok"
        : "error",
    is_segment: !1,
    attributes: { ...a.data },
    links: a.links,
  };
  return MS(i);
}
function ZE(a, i) {
  if (
    a.type !== "transaction" ||
    !a.spans?.length ||
    !a.sdkProcessingMetadata?.hasGenAiSpans ||
    i.getOptions().streamGenAiSpans === !1 ||
    PS(i)
  )
    return;
  const r = [],
    o = [];
  for (const d of a.spans)
    d.op?.startsWith("gen_ai.") ? r.push(VE(d)) : o.push(d);
  if (r.length === 0) return;
  a.spans = o;
  const s = i.getDataCollectionOptions().userInfo ? "auto" : "never";
  return [
    {
      type: "span",
      item_count: r.length,
      content_type: "application/vnd.sentry.items.span.v2+json",
    },
    {
      version: 2,
      ...(Rs() && { ingest_settings: { infer_ip: s, infer_user_agent: s } }),
      items: r,
    },
  ];
}
const Ns = Symbol.for("SentryBufferFullError");
function Ms(a = 100) {
  const i = new Set();
  function r() {
    return i.size < a;
  }
  function o(p) {
    i.delete(p);
  }
  function s(p) {
    if (!r()) return jg(Ns);
    const _ = p();
    return (
      i.add(_),
      _.then(
        () => o(_),
        () => o(_),
      ),
      _
    );
  }
  function d(p) {
    if (!i.size) return Ri(!0);
    const _ = Promise.allSettled(Array.from(i)).then(() => !0);
    if (!p) return _;
    const g = [_, new Promise((y) => Xg(setTimeout(() => y(!1), p)))];
    return Promise.race(g);
  }
  return {
    get $() {
      return Array.from(i);
    },
    add: s,
    drain: d,
  };
}
const kE = 60 * 1e3;
function KE(a, i = pl()) {
  const r = parseInt(`${a}`, 10);
  if (!isNaN(r)) return r * 1e3;
  const o = Date.parse(`${a}`);
  return isNaN(o) ? kE : o - i;
}
function JE(a, i) {
  return a[i] || a.all || 0;
}
function $E(a, i, r = pl()) {
  return JE(a, i) > r;
}
function IE(a, { statusCode: i, headers: r }, o = pl()) {
  const s = { ...a },
    d = r?.["x-sentry-rate-limits"],
    p = r?.["retry-after"];
  if (d)
    for (const _ of d.trim().split(",")) {
      const [g, y, , , M] = _.split(":", 5),
        D = parseInt(g, 10),
        H = (isNaN(D) ? 60 : D) * 1e3;
      if (!y) s.all = o + H;
      else
        for (const x of y.split(";"))
          x === "metric_bucket"
            ? (!M || M.split(";").includes("custom")) && (s[x] = o + H)
            : (s[x] = o + H);
    }
  else p ? (s.all = o + KE(p, o)) : i === 429 && (s.all = o + 60 * 1e3);
  return s;
}
const Kg = 64;
function FE(a, i, r = Ms(a.bufferSize || Kg)) {
  let o = {};
  const s = (p) => r.drain(p);
  function d(p) {
    const _ = [];
    if (
      (is(p, (D, H) => {
        const x = bh(H);
        $E(o, x) ? a.recordDroppedEvent("ratelimit_backoff", x) : _.push(D);
      }),
      _.length === 0)
    )
      return Promise.resolve({});
    const g = yl(p[0], _),
      y = (D) => {
        if (VS(g, ["client_report"])) {
          Z &&
            G.warn(
              `Dropping client report. Will not send outcomes (reason: ${D}).`,
            );
          return;
        }
        is(g, (H, x) => {
          a.recordDroppedEvent(D, bh(x));
        });
      },
      M = () =>
        i({ body: ZS(g) }).then(
          (D) =>
            D.statusCode === 413
              ? (Z &&
                  G.error(
                    "Sentry responded with status code 413. Envelope was discarded due to exceeding size limits.",
                  ),
                y("send_error"),
                D)
              : (Z &&
                  D.statusCode !== void 0 &&
                  (D.statusCode < 200 || D.statusCode >= 300) &&
                  G.warn(
                    `Sentry responded with status code ${D.statusCode} to sent event.`,
                  ),
                (o = IE(o, D)),
                D),
          (D) => {
            throw (
              y("network_error"),
              Z && G.error("Encountered error running transport request:", D),
              D
            );
          },
        );
    return r.add(M).then(
      (D) => D,
      (D) => {
        if (D === Ns)
          return (
            Z && G.error("Skipped sending event because buffer is full."),
            y("queue_overflow"),
            Promise.resolve({})
          );
        throw D;
      },
    );
  }
  return { send: d, flush: s };
}
function WE(a, i, r) {
  const o = [
    { type: "client_report" },
    { timestamp: Oi(), discarded_events: a },
  ];
  return yl(i ? { dsn: i } : {}, [o]);
}
function Jg(a) {
  const i = [];
  a.message && i.push(a.message);
  try {
    const r = a.exception.values[a.exception.values.length - 1];
    r?.value && (i.push(r.value), r.type && i.push(`${r.type}: ${r.value}`));
  } catch {}
  return i;
}
function PE(a) {
  const {
    trace_id: i,
    parent_span_id: r,
    span_id: o,
    status: s,
    origin: d,
    data: p,
    op: _,
  } = a.contexts?.trace ?? {};
  return {
    data: p ?? {},
    description: a.transaction,
    op: _,
    parent_span_id: r,
    span_id: o ?? "",
    start_timestamp: a.start_timestamp ?? 0,
    status: s,
    timestamp: a.timestamp,
    trace_id: i ?? "",
    origin: d,
    profile_id: p?.[Dg],
    exclusive_time: p?.[Rg],
    measurements: a.measurements,
    is_segment: !0,
  };
}
function tb(a) {
  return {
    type: "transaction",
    timestamp: a.timestamp,
    start_timestamp: a.start_timestamp,
    transaction: a.description,
    contexts: {
      trace: {
        trace_id: a.trace_id,
        span_id: a.span_id,
        parent_span_id: a.parent_span_id,
        op: a.op,
        status: a.status,
        origin: a.origin,
        data: {
          ...a.data,
          ...(a.profile_id && { [Dg]: a.profile_id }),
          ...(a.exclusive_time && { [Rg]: a.exclusive_time }),
        },
      },
    },
    measurements: a.measurements,
  };
}
const $u = ["forwarded", "-ip", "remote-", "via", "-user"];
function eb(a) {
  return a === !0
    ? {
        userInfo: !0,
        cookies: !0,
        httpHeaders: { request: !0, response: !0 },
        httpBodies: [
          "incomingRequest",
          "outgoingRequest",
          "incomingResponse",
          "outgoingResponse",
        ],
        urlQueryParams: !0,
        graphQL: { document: !0, variables: !0 },
        genAI: { inputs: !0, outputs: !0 },
        databaseQueryData: !0,
        stackFrameVariables: !0,
        frameContextLines: 7,
      }
    : {
        userInfo: !1,
        cookies: { deny: $u },
        httpHeaders: { request: { deny: $u }, response: { deny: $u } },
        httpBodies: [],
        urlQueryParams: { deny: $u },
        graphQL: { document: !0, variables: !0 },
        genAI: { inputs: !1, outputs: !1 },
        databaseQueryData: !1,
        stackFrameVariables: !0,
        frameContextLines: 7,
      };
}
const nb = {
  userInfo: !0,
  cookies: !0,
  httpHeaders: { request: !0, response: !0 },
  httpBodies: [
    "incomingRequest",
    "outgoingRequest",
    "incomingResponse",
    "outgoingResponse",
  ],
  urlQueryParams: !0,
  graphQL: { document: !0, variables: !0 },
  genAI: { inputs: !0, outputs: !0 },
  databaseQueryData: !0,
  stackFrameVariables: !0,
  frameContextLines: 5,
};
function ab(a) {
  const i = a.dataCollection != null ? nb : eb(a.sendDefaultPii),
    r = a.dataCollection ?? {};
  return {
    userInfo: r.userInfo ?? i.userInfo,
    cookies: r.cookies ?? i.cookies,
    httpHeaders: {
      request: r.httpHeaders?.request ?? i.httpHeaders.request,
      response: r.httpHeaders?.response ?? i.httpHeaders.response,
    },
    httpBodies: r.httpBodies ?? i.httpBodies,
    urlQueryParams: r.urlQueryParams ?? r.queryParams ?? i.urlQueryParams,
    graphQL: {
      document: r.graphQL?.document ?? i.graphQL.document,
      variables: r.graphQL?.variables ?? i.graphQL.variables,
    },
    genAI: {
      inputs: r.genAI?.inputs ?? i.genAI.inputs,
      outputs: r.genAI?.outputs ?? i.genAI.outputs,
    },
    databaseQueryData: r.databaseQueryData ?? i.databaseQueryData,
    stackFrameVariables: r.stackFrameVariables ?? i.stackFrameVariables,
    frameContextLines: r.frameContextLines ?? i.frameContextLines,
  };
}
const Ch = "Not capturing exception because it's already been captured.",
  Uh = "Discarded session because of missing or non-string release",
  $g = Symbol.for("SentryInternalError"),
  Ig = Symbol.for("SentryDoNotSendEventError"),
  lb = 5e3;
function Wu(a) {
  return { message: a, [$g]: !0 };
}
function Jo(a) {
  return { message: a, [Ig]: !0 };
}
function xh(a) {
  return sr(a) && $g in a;
}
function Hh(a) {
  return sr(a) && Ig in a;
}
function Lh(a, i, r, o, s) {
  let d = 0,
    p,
    _ = !1;
  (a.on(r, () => {
    ((d = 0), clearTimeout(p), (_ = !1));
  }),
    a.on(i, (g) => {
      if (((d += o(g)), d >= 8e5)) s(a);
      else if (!_) {
        const y = a.getOptions()._flushInterval ?? lb;
        y > 0 &&
          ((_ = !0),
          (p = Xg(
            setTimeout(() => {
              s(a);
            }, y),
          )));
      }
    }),
    a.on("flush", () => {
      s(a);
    }));
}
class ib {
  constructor(i) {
    if (
      ((this._options = i),
      (this._integrations = {}),
      (this._numProcessing = 0),
      (this._outcomes = {}),
      (this._hooks = {}),
      (this._eventProcessors = []),
      (this._promiseBuffer = Ms(i.transportOptions?.bufferSize ?? Kg)),
      (this._dataCollection = ab(i)),
      i.dsn
        ? (this._dsn = Mg(i.dsn))
        : Z && G.warn("No DSN provided, client will not send events."),
      this._dsn)
    ) {
      const o = RE(this._dsn, i.tunnel, i._metadata ? i._metadata.sdk : void 0);
      this._transport = i.transport({
        tunnel: this._options.tunnel,
        recordDroppedEvent: this.recordDroppedEvent.bind(this),
        ...i.transportOptions,
        url: o,
      });
    }
    ((this._options.enableLogs =
      this._options.enableLogs ?? this._options._experiments?.enableLogs ?? !0),
      this._options.enableLogs &&
        Lh(this, "afterCaptureLog", "flushLogs", ob, jE),
      (this._options.enableMetrics ??
        this._options._experiments?.enableMetrics ??
        !0) &&
        Lh(this, "afterCaptureMetric", "flushMetrics", cb, XE));
  }
  captureException(i, r, o) {
    const s = Oe();
    if (lh(i)) return (Z && G.log(Ch), s);
    const d = { event_id: s, ...r };
    return (
      this._process(
        () =>
          this.eventFromException(i, d)
            .then((p) => this._captureEvent(p, d, o))
            .then((p) => p),
        "error",
      ),
      d.event_id
    );
  }
  captureMessage(i, r, o, s) {
    const d = { event_id: Oe(), ...o },
      p = bs(i) ? i : String(i),
      _ = bi(i),
      g = _ ? this.eventFromMessage(p, r, d) : this.eventFromException(i, d);
    return (
      this._process(
        () => g.then((y) => this._captureEvent(y, d, s)),
        _ ? "unknown" : "error",
      ),
      d.event_id
    );
  }
  captureEvent(i, r, o) {
    const s = Oe();
    if (r?.originalException && lh(r.originalException))
      return (Z && G.log(Ch), s);
    const d = { event_id: s, ...r },
      p = i.sdkProcessingMetadata || {},
      _ = p.capturedSpanScope,
      g = p.capturedSpanIsolationScope,
      y = Bh(i.type);
    return (
      this._process(() => this._captureEvent(i, d, _ || o, g), y),
      d.event_id
    );
  }
  captureSession(i) {
    (this.sendSession(i), rl(i, { init: !1 }));
  }
  getDsn() {
    return this._dsn;
  }
  getOptions() {
    return this._options;
  }
  getDataCollectionOptions() {
    return this._dataCollection;
  }
  getSdkMetadata() {
    return this._options._metadata;
  }
  getTransport() {
    return this._transport;
  }
  async flush(i) {
    const r = this._transport;
    if ((this.emit("flush"), !r)) return !0;
    const o = await this._isClientDoneProcessing(i),
      s = await r.flush(i);
    return o && s;
  }
  async close(i) {
    const r = await this.flush(i);
    return ((this.getOptions().enabled = !1), this.emit("close"), r);
  }
  getEventProcessors() {
    return this._eventProcessors;
  }
  addEventProcessor(i) {
    this._eventProcessors.push(i);
  }
  init() {
    (this._isEnabled() ||
      this._options.integrations.some(({ name: i }) =>
        i.startsWith("Spotlight"),
      )) &&
      this._setupIntegrations();
  }
  getIntegrationByName(i) {
    return this._integrations[i];
  }
  getIntegrationNames() {
    return Object.keys(this._integrations);
  }
  addIntegration(i) {
    const r = this._integrations[i.name];
    (!r && i.beforeSetup && i.beforeSetup(this),
      Vg(this, i, this._integrations),
      r || zh(this, [i]));
  }
  sendEvent(i, r = {}) {
    this.emit("beforeSendEvent", i, r);
    const o = ZE(i, this);
    let s = WS(i, this._dsn, this._options._metadata, this._options.tunnel);
    for (const d of r.attachments || []) s = Eh(s, KS(d));
    (o && (s = Eh(s, o)),
      this.sendEnvelope(s).then((d) => this.emit("afterSendEvent", i, d)));
  }
  sendSession(i) {
    const { release: r, environment: o = Ds } = this._options;
    if ("aggregates" in i) {
      const d = i.attrs || {};
      if (!d.release && !r) {
        Z && G.warn(Uh);
        return;
      }
      ((d.release = d.release || r),
        (d.environment = d.environment || o),
        (i.attrs = d));
    } else {
      if (!i.release && !r) {
        Z && G.warn(Uh);
        return;
      }
      ((i.release = i.release || r), (i.environment = i.environment || o));
    }
    this.emit("beforeSendSession", i);
    const s = FS(i, this._dsn, this._options._metadata, this._options.tunnel);
    this.sendEnvelope(s);
  }
  recordDroppedEvent(i, r, o = 1) {
    if (this._options.sendClientReports) {
      const s = `${i}:${r}`;
      (Z && G.log(`Recording outcome: "${s}"${o > 1 ? ` (${o} times)` : ""}`),
        (this._outcomes[s] = (this._outcomes[s] || 0) + o));
    }
  }
  on(i, r) {
    const o = (this._hooks[i] = this._hooks[i] || new Set()),
      s = (...d) => r(...d);
    return (
      o.add(s),
      () => {
        o.delete(s);
      }
    );
  }
  emit(i, ...r) {
    const o = this._hooks[i];
    o && o.forEach((s) => s(...r));
  }
  async sendEnvelope(i) {
    if ((this.emit("beforeEnvelope", i), this._isEnabled() && this._transport))
      try {
        return await this._transport.send(i);
      } catch (r) {
        return (Z && G.error("Error while sending envelope:", r), {});
      }
    return (Z && G.error("Transport disabled"), {});
  }
  registerCleanup(i) {}
  dispose() {}
  _setupIntegrations() {
    const { integrations: i } = this._options;
    ((this._integrations = CE(this, i)), zh(this, i));
  }
  _updateSessionFromEvent(i, r) {
    let o = r.level === "fatal",
      s = !1;
    const d = r.exception?.values;
    if (d) {
      ((s = !0), (o = !1));
      for (const g of d)
        if (g.mechanism?.handled === !1) {
          o = !0;
          break;
        }
    }
    const p = i.status === "ok";
    ((p && i.errors === 0) || (p && o)) &&
      (rl(i, {
        ...(o && { status: "crashed" }),
        errors: i.errors || Number(s || o),
      }),
      this.captureSession(i));
  }
  async _isClientDoneProcessing(i) {
    let r = 0;
    for (; !i || r < i;) {
      if ((await new Promise((o) => setTimeout(o, 1)), !this._numProcessing))
        return !0;
      r++;
    }
    return !1;
  }
  _isEnabled() {
    return this.getOptions().enabled !== !1 && this._transport !== void 0;
  }
  _prepareEvent(i, r, o, s) {
    const d = this.getOptions(),
      p = this.getIntegrationNames();
    return (
      !r.integrations && p.length && (r.integrations = p),
      this.emit("preprocessEvent", i, r),
      i.type || s.setLastEventId(i.event_id || r.event_id),
      oE(d, i, r, o, this, s).then((_) => {
        if (_ === null) return _;
        (this.emit("postprocessEvent", _, r),
          (_.contexts = {
            trace: { ..._.contexts?.trace, ...uS(o) },
            ..._.contexts,
          }));
        const g = xg(this, o);
        return (
          (_.sdkProcessingMetadata = {
            dynamicSamplingContext: g,
            ..._.sdkProcessingMetadata,
          }),
          _
        );
      })
    );
  }
  _captureEvent(i, r = {}, o = Ue(), s = Xe()) {
    return (
      Z &&
        cs(i) &&
        G.log(`Captured error event \`${Jg(i)[0] || "<unknown>"}\``),
      this._processEvent(i, r, o, s).then(
        (d) => d.event_id,
        (d) => {
          Z &&
            (Hh(d) ? G.log(d.message) : xh(d) ? G.warn(d.message) : G.warn(d));
        },
      )
    );
  }
  _processEvent(i, r, o, s) {
    const d = this.getOptions(),
      { sampleRate: p } = d,
      _ = Fg(i),
      g = cs(i),
      M = `before send for type \`${i.type || "error"}\``,
      D = typeof p > "u" ? void 0 : OS(p),
      H = Bh(i.type);
    return this._prepareEvent(i, r, o, s)
      .then((x) => {
        if (x === null)
          throw (
            this.recordDroppedEvent("event_processor", H),
            Jo("An event processor returned `null`, will not send event.")
          );
        if (r.data?.__sentry__ === !0) return x;
        const ct = rb(this, d, x, r);
        return ub(ct, M);
      })
      .then((x) => {
        if (x === null) {
          if ((this.recordDroppedEvent("before_send", H), _)) {
            const gt = 1 + (i.spans || []).length;
            this.recordDroppedEvent("before_send", "span", gt);
          }
          throw Jo(`${M} returned \`null\`, will not send event.`);
        }
        const V = o.getSession() || s.getSession();
        if (
          (g && V && this._updateSessionFromEvent(V, x),
          g && typeof D == "number" && lr() > D)
        )
          throw (
            this.recordDroppedEvent("sample_rate", "error"),
            Jo(
              `Discarding event because it's not included in the random sample (sampling rate = ${p})`,
            )
          );
        if (_) {
          const Ot = x.sdkProcessingMetadata?.spanCountBeforeProcessing || 0,
            gt = x.spans ? x.spans.length : 0,
            De = Ot - gt;
          De > 0 && this.recordDroppedEvent("before_send", "span", De);
        }
        const ct = x.transaction_info;
        if (_ && ct && x.transaction !== i.transaction) {
          const Ot = "custom";
          x.transaction_info = { ...ct, source: Ot };
        }
        return (this.sendEvent(x, r), x);
      })
      .then(null, (x) => {
        throw Hh(x) || xh(x)
          ? x
          : (this.captureException(x, {
              mechanism: { handled: !1, type: "internal" },
              data: { __sentry__: !0 },
              originalException: x,
            }),
            Wu(`Event processing pipeline threw an error, original event will not be sent. Details have been sent as a new event.
Reason: ${x}`));
      });
  }
  _process(i, r) {
    (this._numProcessing++,
      this._promiseBuffer.add(i).then(
        (o) => (this._numProcessing--, o),
        (o) => (
          this._numProcessing--,
          o === Ns && this.recordDroppedEvent("queue_overflow", r),
          o
        ),
      ));
  }
  _clearOutcomes() {
    const i = this._outcomes;
    return (
      (this._outcomes = {}),
      Object.entries(i).map(([r, o]) => {
        const [s, d] = r.split(":");
        return { reason: s, category: d, quantity: o };
      })
    );
  }
  _flushOutcomes() {
    Z && G.log("Flushing outcomes...");
    const i = this._clearOutcomes();
    if (i.length === 0) {
      Z && G.log("No outcomes to send");
      return;
    }
    if (!this._dsn) {
      Z && G.log("No dsn provided, will not send outcomes");
      return;
    }
    Z && G.log("Sending outcomes:", i);
    const r = WE(i, this._options.tunnel && gl(this._dsn));
    this.sendEnvelope(r);
  }
}
function Bh(a) {
  return a === "replay_event" ? "replay" : a || "error";
}
function ub(a, i) {
  const r = `${i} must return \`null\` or a valid event.`;
  if (Ti(a))
    return a.then(
      (o) => {
        if (!_i(o) && o !== null) throw Wu(r);
        return o;
      },
      (o) => {
        throw Wu(`${i} rejected with ${o}`);
      },
    );
  if (!_i(a) && a !== null) throw Wu(r);
  return a;
}
function rb(a, i, r, o) {
  const { beforeSend: s, beforeSendTransaction: d, ignoreSpans: p } = i,
    _ = !QS(i.beforeSendSpan) && i.beforeSendSpan;
  let g = r;
  if (cs(g) && s) return s(g, o);
  if (Fg(g)) {
    if (_ || p) {
      const y = PE(g);
      if (
        p?.length &&
        Sh({ description: y.description, op: y.op, attributes: y.data }, p)
      )
        return null;
      if (_) {
        const M = _(y);
        M ? (g = Di(r, tb(M))) : yh();
      }
      if (g.spans) {
        const M = [],
          D = g.spans;
        for (const x of D) {
          if (
            p?.length &&
            Sh({ description: x.description, op: x.op, attributes: x.data }, p)
          ) {
            wS(D, x);
            continue;
          }
          if (_) {
            const V = _(x);
            V ? M.push(V) : (yh(), M.push(x));
          } else M.push(x);
        }
        const H = g.spans.length - M.length;
        (H && a.recordDroppedEvent("before_send", "span", H), (g.spans = M));
      }
    }
    if (d) {
      if (g.spans) {
        const y = g.spans.length;
        g.sdkProcessingMetadata = {
          ...r.sdkProcessingMetadata,
          spanCountBeforeProcessing: y,
        };
      }
      return d(g, o);
    }
  }
  return g;
}
function cs(a) {
  return a.type === void 0;
}
function Fg(a) {
  return a.type === "transaction";
}
function cb(a) {
  let i = 0;
  return (a.name && (i += a.name.length * 2), (i += 8), i + Wg(a.attributes));
}
function ob(a) {
  let i = 0;
  return (a.message && (i += a.message.length * 2), i + Wg(a.attributes));
}
function Wg(a) {
  if (!a) return 0;
  let i = 0;
  return (
    Object.values(a).forEach((r) => {
      Array.isArray(r)
        ? (i += r.length * wh(r[0]))
        : bi(r)
          ? (i += wh(r))
          : (i += 100);
    }),
    i
  );
}
function wh(a) {
  return typeof a == "string"
    ? a.length * 2
    : typeof a == "number"
      ? 8
      : typeof a == "boolean"
        ? 4
        : 0;
}
function sb(a, i) {
  (i.debug === !0 &&
    (Z
      ? G.enable()
      : dl(() => {
          console.warn(
            "[Sentry] Cannot initialize SDK with `debug` option using a non-debug bundle.",
          );
        })),
    Ue().update(i.initialScope));
  const o = new a(i);
  return (fb(o), o.init(), o);
}
function fb(a) {
  Ue().setClient(a);
}
function $o(a) {
  if (!a) return {};
  const i = a.match(
    /^(([^:/?#]+):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?$/,
  );
  if (!i) return {};
  const r = i[6] || "",
    o = i[8] || "";
  return {
    host: i[4],
    path: i[5],
    protocol: i[2],
    search: r,
    hash: o,
    relative: i[5] + r + o,
  };
}
function db(a, i = !0) {
  if (a.startsWith("data:")) {
    const r = a.match(/^data:([^;,]+)/),
      o = r ? r[1] : "text/plain",
      s = a.includes(";base64,"),
      d = a.indexOf(",");
    let p = "";
    if (i && d !== -1) {
      const _ = a.slice(d + 1);
      p = _.length > 10 ? `${_.slice(0, 10)}... [truncated]` : _;
    }
    return `data:${o}${s ? ",base64" : ""}${p ? `,${p}` : ""}`;
  }
  return a;
}
function mb(a) {
  "aggregates" in a
    ? a.attrs?.ip_address === void 0 &&
      (a.attrs = { ...a.attrs, ip_address: "{{auto}}" })
    : a.ipAddress === void 0 && (a.ipAddress = "{{auto}}");
}
function Pg(a, i, r = [i], o = "npm") {
  const s = ((a._metadata = a._metadata || {}).sdk = a._metadata.sdk || {});
  s.name ||
    ((s.name = `sentry.javascript.${i}`),
    (s.packages = r.map((d) => ({ name: `${o}:@sentry/${d}`, version: da }))),
    (s.version = da));
}
const pb = 100;
function ha(a, i) {
  const r = Ht(),
    o = Xe();
  if (!r) return;
  const { beforeBreadcrumb: s = null, maxBreadcrumbs: d = pb } = r.getOptions();
  if (d <= 0) return;
  const _ = { timestamp: Oi(), ...a },
    g = s ? dl(() => s(_, i)) : _;
  g !== null &&
    (r.emit && r.emit("beforeAddBreadcrumb", g, i), o.addBreadcrumb(g, d));
}
const hb = "FunctionToString",
  jh = new WeakMap(),
  gb = () => ({
    name: hb,
    setupOnce() {
      const a = Function.prototype.toString;
      try {
        Function.prototype.toString = function (...i) {
          const r = As(this);
          let o;
          try {
            jh.has(Ht()) && r !== void 0 && (o = r);
          } catch {}
          return a.apply(o ?? this, i);
        };
      } catch {}
    },
    setup(a) {
      jh.set(a, !0);
    },
  }),
  yb = gb,
  _b = [
    /^Script error\.?$/,
    /^Javascript error: Script error\.? on line 0$/,
    /^ResizeObserver loop completed with undelivered notifications.$/,
    /^Cannot redefine property: googletag$/,
    /^Can't find variable: gmo$/,
    /^undefined is not an object \(evaluating 'a\.[A-Z]'\)$/,
    /can't redefine non-configurable property "solana"/,
    /vv\(\)\.getRestrictions is not a function/,
    /Can't find variable: _AutofillCallbackHandler/,
    /Object Not Found Matching Id:\d+, MethodName:simulateEvent/,
    /^Java exception was raised during method invocation$/,
  ],
  vb = "EventFilters",
  Sb = (a = {}) => {
    let i;
    return {
      name: vb,
      setup(r) {
        const o = r.getOptions();
        i = qh(a, o);
      },
      processEvent(r, o, s) {
        if (!i) {
          const d = s.getOptions();
          i = qh(a, d);
        }
        return bb(r, i) ? null : r;
      },
    };
  },
  Eb = (a = {}) => ({ ...Sb(a), name: "InboundFilters" });
function qh(a = {}, i = {}) {
  return {
    allowUrls: [...(a.allowUrls || []), ...(i.allowUrls || [])],
    denyUrls: [...(a.denyUrls || []), ...(i.denyUrls || [])],
    ignoreErrors: [
      ...(a.ignoreErrors || []),
      ...(i.ignoreErrors || []),
      ...(a.disableErrorDefaults ? [] : _b),
    ],
    ignoreTransactions: [
      ...(a.ignoreTransactions || []),
      ...(i.ignoreTransactions || []),
    ],
  };
}
function bb(a, i) {
  if (a.type) {
    if (a.type === "transaction" && Ab(a, i.ignoreTransactions))
      return (
        Z &&
          G.warn(`Event dropped due to being matched by \`ignoreTransactions\` option.
Event: ${fa(a)}`),
        !0
      );
  } else {
    if (Tb(a, i.ignoreErrors))
      return (
        Z &&
          G.warn(`Event dropped due to being matched by \`ignoreErrors\` option.
Event: ${fa(a)}`),
        !0
      );
    if (Nb(a))
      return (
        Z &&
          G.warn(`Event dropped due to not having an error message, error type or stacktrace.
Event: ${fa(a)}`),
        !0
      );
    if (Ob(a, i.denyUrls))
      return (
        Z &&
          G.warn(`Event dropped due to being matched by \`denyUrls\` option.
Event: ${fa(a)}.
Url: ${ur(a)}`),
        !0
      );
    if (!Db(a, i.allowUrls))
      return (
        Z &&
          G.warn(`Event dropped due to not being matched by \`allowUrls\` option.
Event: ${fa(a)}.
Url: ${ur(a)}`),
        !0
      );
  }
  return !1;
}
function Tb(a, i) {
  return i?.length ? Jg(a).some((r) => Ai(r, i)) : !1;
}
function Ab(a, i) {
  if (!i?.length) return !1;
  const r = a.transaction;
  return r ? Ai(r, i) : !1;
}
function Ob(a, i) {
  if (!i?.length) return !1;
  const r = ur(a);
  return r ? Ai(r, i) : !1;
}
function Db(a, i) {
  if (!i?.length) return !0;
  const r = ur(a);
  return r ? Ai(r, i) : !0;
}
function Rb(a = []) {
  for (let i = a.length - 1; i >= 0; i--) {
    const r = a[i];
    if (r && r.filename !== "<anonymous>" && r.filename !== "[native code]")
      return r.filename || null;
  }
  return null;
}
function ur(a) {
  try {
    const r = [...(a.exception?.values ?? [])]
      .reverse()
      .find(
        (o) =>
          o.mechanism?.parent_id === void 0 && o.stacktrace?.frames?.length,
      )?.stacktrace?.frames;
    return r ? Rb(r) : null;
  } catch {
    return (Z && G.error(`Cannot extract url for event ${fa(a)}`), null);
  }
}
function Nb(a) {
  return a.exception?.values?.length
    ? !a.message &&
        !a.exception.values.some(
          (i) => i.stacktrace || (i.type && i.type !== "Error") || i.value,
        )
    : !1;
}
function Mb(a, i, r, o, s, d) {
  if (!s.exception?.values || !d || !Ye(d.originalException)) return;
  const p =
    s.exception.values.length > 0
      ? s.exception.values[s.exception.values.length - 1]
      : void 0;
  p &&
    (s.exception.values = os(
      a,
      i,
      o,
      d.originalException,
      r,
      s.exception.values,
      p,
      0,
    ));
}
function os(a, i, r, o, s, d, p, _) {
  if (d.length >= r + 1) return d;
  let g = [...d];
  if (Ye(o[s])) {
    Yh(p, _, o);
    const y = a(i, o[s]),
      M = g.length;
    (Gh(y, s, M, _), (g = os(a, i, r, o[s], s, [y, ...g], y, M)));
  }
  return (
    ty(o) &&
      o.errors.forEach((y, M) => {
        if (Ye(y)) {
          Yh(p, _, o);
          const D = a(i, y),
            H = g.length;
          (Gh(D, `errors[${M}]`, H, _),
            (g = os(a, i, r, y, s, [D, ...g], D, H)));
        }
      }),
    g
  );
}
function ty(a) {
  return Array.isArray(a.errors);
}
function Yh(a, i, r) {
  a.mechanism = {
    handled: !0,
    type: "auto.core.linked_errors",
    ...(ty(r) && { is_exception_group: !0 }),
    ...a.mechanism,
    exception_id: i,
  };
}
function Gh(a, i, r, o) {
  a.mechanism = {
    handled: !0,
    ...a.mechanism,
    type: "chained",
    source: i,
    exception_id: r,
    parent_id: o,
  };
}
function zb(a) {
  return (
    Ye(a) &&
    "__sentry_fetch_url_host__" in a &&
    typeof a.__sentry_fetch_url_host__ == "string"
  );
}
function Xh(a) {
  return zb(a) ? `${a.message} (${a.__sentry_fetch_url_host__})` : a.message;
}
const Qh = new Set([]);
function Cb(a) {
  const i = "console",
    r = ga(i, a);
  return (ya(i, Ub), r);
}
const Vh = new Set();
function Ub() {
  "console" in at &&
    h0.forEach(function (a) {
      Vh.has(a) ||
        !(a in at.console) ||
        (Vh.add(a),
        me(at.console, a, function (i) {
          return (
            (ar[a] = i),
            function (...r) {
              const o = r[0],
                s = ar[a],
                d = Qh.size && typeof o == "string" && Ai(o, Qh);
              (d || Ce("console", { args: r, level: a }),
                (!d || (Z && G.isEnabled())) && s?.apply(at.console, r));
            }
          );
        }));
    });
}
function xb(a) {
  return a === "warn"
    ? "warning"
    : ["fatal", "error", "warning", "log", "info", "debug"].includes(a)
      ? a
      : "log";
}
const Hb = "Dedupe",
  Lb = () => {
    let a;
    return {
      name: Hb,
      processEvent(i) {
        if (i.type) return i;
        try {
          if (wb(i, a))
            return (
              Z &&
                G.warn(
                  "Event dropped due to being a duplicate of previously captured event.",
                ),
              null
            );
        } catch {}
        return (a = i);
      },
    };
  },
  Bb = Lb;
function wb(a, i) {
  return i ? !!(jb(a, i) || qb(a, i)) : !1;
}
function jb(a, i) {
  const r = a.message,
    o = i.message;
  return !(
    (!r && !o) ||
    (r && !o) ||
    (!r && o) ||
    r !== o ||
    !ny(a, i) ||
    !ey(a, i)
  );
}
function qb(a, i) {
  const r = Zh(i),
    o = Zh(a);
  return !(
    !r ||
    !o ||
    r.type !== o.type ||
    r.value !== o.value ||
    !ny(a, i) ||
    !ey(a, i)
  );
}
function ey(a, i) {
  let r = Pp(a),
    o = Pp(i);
  if (!r && !o) return !0;
  if ((r && !o) || (!r && o) || ((r = r), (o = o), o.length !== r.length))
    return !1;
  for (let s = 0; s < o.length; s++) {
    const d = o[s],
      p = r[s];
    if (
      d.filename !== p.filename ||
      d.lineno !== p.lineno ||
      d.colno !== p.colno ||
      d.function !== p.function
    )
      return !1;
  }
  return !0;
}
function ny(a, i) {
  let r = a.fingerprint,
    o = i.fingerprint;
  if (!r && !o) return !0;
  if ((r && !o) || (!r && o)) return !1;
  ((r = r), (o = o));
  try {
    return r.join("") === o.join("");
  } catch {
    return !1;
  }
}
function Zh(a) {
  return a.exception?.values?.[0];
}
const Yb = "ConversationId",
  Gb = () => ({
    name: Yb,
    setup(a) {
      a.on("spanStart", (i) => {
        const r = Ue().getScopeData(),
          o = Xe().getScopeData(),
          s = r.conversationId || o.conversationId;
        if (s) {
          const { op: d, data: p, description: _ } = mr(i);
          if (
            !d?.startsWith("gen_ai.") &&
            !p["ai.operationId"] &&
            !_?.startsWith("ai.")
          )
            return;
          i.setAttribute(fS, s);
        }
      });
    },
  }),
  Xb = Gb;
function ay(a) {
  if (a !== void 0)
    return a >= 400 && a < 500 ? "warning" : a >= 500 ? "error" : void 0;
}
const Si = at;
function Qb() {
  return "history" in Si && !!Si.history;
}
function Vb() {
  if (!("fetch" in Si)) return !1;
  try {
    return (new Headers(), new Request("data:,"), new Response(), !0);
  } catch {
    return !1;
  }
}
function ss(a) {
  return (
    a && /^function\s+\w+\(\)\s+\{\s+\[native code\]\s+\}$/.test(a.toString())
  );
}
function Zb() {
  if (typeof EdgeRuntime == "string") return !0;
  if (!Vb()) return !1;
  if (ss(Si.fetch)) return !0;
  let a = !1;
  const i = Si.document;
  if (i && typeof i.createElement == "function")
    try {
      const r = i.createElement("iframe");
      ((r.hidden = !0),
        i.head.appendChild(r),
        r.contentWindow?.fetch && (a = ss(r.contentWindow.fetch)),
        i.head.removeChild(r));
    } catch (r) {
      Z &&
        G.warn(
          "Could not create sandbox iframe for pure fetch check, bailing to window.fetch: ",
          r,
        );
    }
  return a;
}
function kb(a, i) {
  const r = "fetch",
    o = ga(r, a);
  return (ya(r, () => Kb(void 0, i)), o);
}
function Kb(a, i = !1) {
  (i && !Zb()) ||
    me(at, "fetch", function (r) {
      return function (...o) {
        const s = new Error(),
          { method: d, url: p } = Jb(o),
          _ = {
            args: o,
            fetchData: { method: d, url: p },
            startTimestamp: dn() * 1e3,
            virtualError: s,
            headers: $b(o),
          };
        return (
          Ce("fetch", { ..._ }),
          r.apply(at, o).then(
            async (g) => (
              Ce("fetch", { ..._, endTimestamp: dn() * 1e3, response: g }),
              g
            ),
            (g) => {
              (Ce("fetch", { ..._, endTimestamp: dn() * 1e3, error: g }),
                Ye(g) &&
                  g.stack === void 0 &&
                  ((g.stack = s.stack), Xn(g, "framesToPop", 1)));
              const M =
                Ht()?.getOptions().enhanceFetchErrorMessages ?? "always";
              if (
                M !== !1 &&
                Ye(g) &&
                g.name === "TypeError" &&
                (g.message === "Failed to fetch" ||
                  g.message === "Load failed" ||
                  g.message ===
                    "NetworkError when attempting to fetch resource.")
              )
                try {
                  const x = new URL(_.fetchData.url).host;
                  M === "always"
                    ? (g.message = `${g.message} (${x})`)
                    : Xn(g, "__sentry_fetch_url_host__", x);
                } catch {}
              throw g;
            },
          )
        );
      };
    });
}
function Pu(a, i) {
  return sr(a) && !!a[i];
}
function kh(a) {
  return typeof a == "string"
    ? a
    : a
      ? Pu(a, "url")
        ? a.url
        : a.toString
          ? a.toString()
          : ""
      : "";
}
function Jb(a) {
  if (a.length === 0) return { method: "GET", url: "" };
  if (a.length === 2) {
    const [r, o] = a;
    return {
      url: kh(r),
      method: Pu(o, "method")
        ? String(o.method).toUpperCase()
        : pg(r) && Pu(r, "method")
          ? String(r.method).toUpperCase()
          : "GET",
    };
  }
  const i = a[0];
  return {
    url: kh(i),
    method: Pu(i, "method") ? String(i.method).toUpperCase() : "GET",
  };
}
function $b(a) {
  const [i, r] = a;
  try {
    if (typeof r == "object" && r !== null && "headers" in r && r.headers)
      return new Headers(r.headers);
    if (pg(i)) return new Headers(i.headers);
  } catch {}
}
const ly = at;
function zs() {
  try {
    return ly.document.location.href;
  } catch {
    return "";
  }
}
function Ib(a, i = 5) {
  if (!ly.HTMLElement) return null;
  let r = a;
  for (let o = 0; o < i; o++) {
    if (!r) return null;
    if (r instanceof HTMLElement) {
      if (r.dataset.sentryComponent) return r.dataset.sentryComponent;
      if (r.dataset.sentryElement) return r.dataset.sentryElement;
    }
    r = r.parentNode;
  }
  return null;
}
const ft = at;
let fs = 0;
function iy() {
  return fs > 0;
}
function Fb() {
  (fs++,
    setTimeout(() => {
      fs--;
    }));
}
function ol(a, i = {}) {
  function r(s) {
    return typeof s == "function";
  }
  if (!r(a)) return a;
  try {
    if (Object.prototype.hasOwnProperty.call(a, "__sentry_wrapped__")) {
      const d = a.__sentry_wrapped__;
      return typeof d == "function" ? d : a;
    }
    if (As(a)) return a;
  } catch {
    return a;
  }
  const o = function (...s) {
    at._sentryWrappedDepth = (at._sentryWrappedDepth || 0) + 1;
    try {
      const d = s.map((p) => ol(p, i));
      return a.apply(this, d);
    } catch (d) {
      throw (
        Fb(),
        hl((p) => {
          (p.addEventProcessor(
            (_) => (
              i.mechanism && (ns(_, void 0), ma(_, i.mechanism)),
              (_.extra = { ..._.extra, arguments: s }),
              _
            ),
          ),
            Ni(d));
        }),
        d
      );
    } finally {
      at._sentryWrappedDepth = (at._sentryWrappedDepth || 0) - 1;
    }
  };
  try {
    for (const s in a)
      Object.prototype.hasOwnProperty.call(a, s) && (o[s] = a[s]);
  } catch {}
  (hg(o, a), Xn(a, "__sentry_wrapped__", o));
  try {
    Object.getOwnPropertyDescriptor(o, "name").configurable &&
      Object.defineProperty(o, "name", {
        get() {
          return a.name;
        },
      });
  } catch {}
  return o;
}
function Kh() {
  const a = zs(),
    { referrer: i } = ft.document || {},
    { userAgent: r } = ft.navigator || {},
    o = { ...(i && { Referer: i }), ...(r && { "User-Agent": r }) };
  return { url: a, headers: o };
}
function Cs(a, i) {
  const r = pr(a, i),
    o = { type: n1(i), value: a1(i) };
  return (
    r.length && (o.stacktrace = { frames: r }),
    o.type === void 0 &&
      o.value === "" &&
      (o.value = "Unrecoverable error caught"),
    o
  );
}
function Wb(a, i, r, o) {
  const d = Ht()?.getOptions().normalizeDepth,
    p = c1(i),
    _ = { __serialized__: _g(i, d) };
  if (p) return { exception: { values: [Cs(a, p)] }, extra: _ };
  const g = {
    exception: {
      values: [
        {
          type: fr(i) ? i.constructor.name : o ? "UnhandledRejection" : "Error",
          value: u1(i, { isUnhandledRejection: o }),
        },
      ],
    },
    extra: _,
  };
  if (r) {
    const y = pr(a, r);
    y.length && (g.exception.values[0].stacktrace = { frames: y });
  }
  return g;
}
function Io(a, i) {
  return { exception: { values: [Cs(a, i)] } };
}
function pr(a, i) {
  const r = i.stacktrace || i.stack || "",
    o = t1(i),
    s = e1(i);
  try {
    return a(r, o, s);
  } catch {}
  return [];
}
const Pb = /Minified React error #\d+;/i;
function t1(a) {
  return a && Pb.test(a.message) ? 1 : 0;
}
function e1(a) {
  return typeof a.framesToPop == "number" ? a.framesToPop : 0;
}
function uy(a) {
  return typeof WebAssembly < "u" && typeof WebAssembly.Exception < "u"
    ? a instanceof WebAssembly.Exception
    : !1;
}
function n1(a) {
  const i = a?.name;
  return !i && uy(a)
    ? a.message && Array.isArray(a.message) && a.message.length == 2
      ? a.message[0]
      : "WebAssembly.Exception"
    : i;
}
function a1(a) {
  const i = a?.message;
  return uy(a)
    ? Array.isArray(a.message) && a.message.length == 2
      ? a.message[1]
      : "wasm exception"
    : i
      ? i.error && typeof i.error.message == "string"
        ? Xh(i.error)
        : Xh(a)
      : "No error message";
}
function l1(a, i, r, o) {
  const s = r?.syntheticException || void 0,
    d = Us(a, i, s, o);
  return (
    ma(d),
    (d.level = "error"),
    r?.event_id && (d.event_id = r.event_id),
    Ri(d)
  );
}
function i1(a, i, r = "info", o, s) {
  const d = o?.syntheticException || void 0,
    p = ds(a, i, d, s);
  return ((p.level = r), o?.event_id && (p.event_id = o.event_id), Ri(p));
}
function Us(a, i, r, o, s) {
  let d;
  if (mg(i) && i.error) return Io(a, i.error);
  if (eh(i) || N0(i)) {
    const p = i;
    if ("stack" in i) {
      d = Io(a, i);
      const _ = d.exception?.values?.[0];
      if (o && r && _ && !_.stacktrace) {
        const g = pr(a, r);
        g.length && ((_.stacktrace = { frames: g }), ma(d, { synthetic: !0 }));
      }
    } else {
      const _ = p.name || (eh(p) ? "DOMError" : "DOMException"),
        g = p.message ? `${_}: ${p.message}` : _;
      ((d = ds(a, g, r, o)), ns(d, g));
    }
    return (
      "code" in p && (d.tags = { ...d.tags, "DOMException.code": `${p.code}` }),
      d
    );
  }
  return Ye(i)
    ? Io(a, i)
    : _i(i) || fr(i)
      ? ((d = Wb(a, i, r, s)), ma(d, { synthetic: !0 }), d)
      : ((d = ds(a, i, r, o)), ns(d, `${i}`), ma(d, { synthetic: !0 }), d);
}
function ds(a, i, r, o) {
  const s = {};
  if (o && r) {
    const d = pr(a, r);
    (d.length &&
      (s.exception = { values: [{ value: i, stacktrace: { frames: d } }] }),
      ma(s, { synthetic: !0 }));
  }
  if (bs(i)) {
    const { __sentry_template_string__: d, __sentry_template_values__: p } = i;
    return ((s.logentry = { message: d, params: p }), s);
  }
  return ((s.message = i), s);
}
function u1(a, { isUnhandledRejection: i }) {
  const r = z0(a),
    o = i ? "promise rejection" : "exception";
  return mg(a)
    ? `Event \`ErrorEvent\` captured as ${o} with message \`${a.message}\``
    : fr(a)
      ? `Event \`${r1(a)}\` (type=${a.type}) captured as ${o}`
      : `Object captured as ${o} with keys: ${r}`;
}
function r1(a) {
  try {
    const i = Object.getPrototypeOf(a);
    return i ? i.constructor.name : void 0;
  } catch {}
}
function c1(a) {
  return Object.values(a).find(Ye);
}
class o1 extends ib {
  constructor(i) {
    const r = s1(i),
      o = ft.SENTRY_SDK_SOURCE || xE();
    (Pg(r, "browser", ["browser"], o), super(r));
    const { userInfo: s } = this.getDataCollectionOptions();
    r._metadata?.sdk &&
      (r._metadata.sdk.settings = {
        infer_ip: s ? "auto" : "never",
        ...r._metadata.sdk.settings,
      });
    const { sendClientReports: d } = this._options;
    (ft.document &&
      ft.document.addEventListener("visibilitychange", () => {
        ft.document.visibilityState === "hidden" &&
          (d && this._flushOutcomes(),
          queueMicrotask(() => {
            this.flush();
          }));
      }),
      s && this.on("beforeSendSession", mb));
  }
  eventFromException(i, r) {
    return l1(this._options.stackParser, i, r, this._options.attachStacktrace);
  }
  eventFromMessage(i, r = "info", o) {
    return i1(
      this._options.stackParser,
      i,
      r,
      o,
      this._options.attachStacktrace,
    );
  }
  _prepareEvent(i, r, o, s) {
    return (
      (i.platform = i.platform || "javascript"),
      super._prepareEvent(i, r, o, s)
    );
  }
}
function s1(a) {
  return {
    release:
      typeof __SENTRY_RELEASE__ == "string"
        ? __SENTRY_RELEASE__
        : ft.SENTRY_RELEASE?.id,
    sendClientReports: !0,
    parentSpanIsAlwaysRootSpan: !0,
    ...a,
  };
}
const f1 = typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__,
  At = at;
function Jh(a, i, r) {
  At.document && At.addEventListener(a, i, r);
}
function $h(a, i, r) {
  At.document && At.removeEventListener(a, i, r);
}
const d1 = (a) => {
    let i = !1;
    return () => {
      i || (a(), (i = !0));
    };
  },
  m1 = (a) => {
    const i = At.requestIdleCallback || At.setTimeout;
    At.document?.visibilityState === "hidden"
      ? a()
      : ((a = d1(a)),
        Jh("visibilitychange", a, { once: !0, capture: !0 }),
        Jh("pagehide", a, { once: !0, capture: !0 }),
        i(() => {
          (a(),
            $h("visibilitychange", a, { capture: !0 }),
            $h("pagehide", a, { capture: !0 }));
        }));
  },
  p1 = 80,
  sa = {};
try {
  (typeof Node < "u" &&
    (sa.parentNode = Object.getOwnPropertyDescriptor(
      Node.prototype,
      "parentNode",
    ).get),
    typeof Element < "u" &&
      ((sa.tagName = Object.getOwnPropertyDescriptor(
        Element.prototype,
        "tagName",
      ).get),
      (sa.id = Object.getOwnPropertyDescriptor(Element.prototype, "id").get),
      (sa.className = Object.getOwnPropertyDescriptor(
        Element.prototype,
        "className",
      ).get),
      (sa.getAttribute = Element.prototype.getAttribute)),
    typeof HTMLElement < "u" &&
      (sa.dataset = Object.getOwnPropertyDescriptor(
        HTMLElement.prototype,
        "dataset",
      ).get));
} catch {}
function qn(a, i, r) {
  const o = sa[i];
  if (o)
    try {
      return o.call(a, r);
    } catch {}
  const s = a[i];
  return typeof s == "function" ? s.call(a, r) : s;
}
function ry(a, i = {}) {
  if (!a) return "<unknown>";
  try {
    let r = a;
    const o = 5,
      s = [];
    let d = 0,
      p = 0;
    const _ = " > ",
      g = _.length;
    let y;
    const M = Array.isArray(i) ? i : i.keyAttrs,
      D = (!Array.isArray(i) && i.maxStringLength) || p1;
    for (
      ;
      r &&
      d++ < o &&
      ((y = h1(r, M)),
      !(y === "html" || (d > 1 && p + s.length * g + y.length >= D)));
    )
      (s.push(y), (p += y.length), (r = qn(r, "parentNode")));
    return s.reverse().join(_);
  } catch {
    return "<unknown>";
  }
}
function h1(a, i) {
  const r = [],
    o = qn(a, "tagName");
  if (!o) return "";
  if (typeof HTMLElement < "u" && a instanceof HTMLElement) {
    const d = qn(a, "dataset");
    if (d) {
      if (d.sentryComponent) return d.sentryComponent;
      if (d.sentryElement) return d.sentryElement;
    }
  }
  r.push(o.toLowerCase());
  const s = i?.length
    ? i
        .filter((d) => qn(a, "getAttribute", d))
        .map((d) => [d, qn(a, "getAttribute", d)])
    : null;
  if (s?.length)
    s.forEach((d) => {
      r.push(`[${d[0]}="${d[1]}"]`);
    });
  else {
    const d = qn(a, "id");
    d && r.push(`#${d}`);
    const p = qn(a, "className");
    if (p && fn(p)) {
      const _ = p.split(/\s+/);
      for (const g of _) r.push(`.${g}`);
    }
  }
  for (const d of ["aria-label", "type", "name", "title", "alt"]) {
    const p = qn(a, "getAttribute", d);
    p && r.push(`[${d}="${p}"]`);
  }
  return r.join("");
}
const g1 = 1e3;
let Ih, ms, ps;
function y1(a) {
  (ga("dom", a), ya("dom", _1));
}
function _1() {
  if (!At.document) return;
  const a = Ce.bind(null, "dom"),
    i = Fh(a, !0);
  (At.document.addEventListener("click", i, !1),
    At.document.addEventListener("keypress", i, !1),
    ["EventTarget", "Node"].forEach((r) => {
      const s = At[r]?.prototype;
      s?.hasOwnProperty?.("addEventListener") &&
        (me(s, "addEventListener", function (d) {
          return function (p, _, g) {
            if (p === "click" || p == "keypress")
              try {
                const y = (this.__sentry_instrumentation_handlers__ =
                    this.__sentry_instrumentation_handlers__ || {}),
                  M = (y[p] = y[p] || { refCount: 0 });
                if (!M.handler) {
                  const D = Fh(a);
                  ((M.handler = D), d.call(this, p, D, g));
                }
                M.refCount++;
              } catch {}
            return d.call(this, p, _, g);
          };
        }),
        me(s, "removeEventListener", function (d) {
          return function (p, _, g) {
            if (p === "click" || p == "keypress")
              try {
                const y = this.__sentry_instrumentation_handlers__ || {},
                  M = y[p];
                M &&
                  (M.refCount--,
                  M.refCount <= 0 &&
                    (d.call(this, p, M.handler, g),
                    (M.handler = void 0),
                    delete y[p]),
                  Object.keys(y).length === 0 &&
                    delete this.__sentry_instrumentation_handlers__);
              } catch {}
            return d.call(this, p, _, g);
          };
        }));
    }));
}
function v1(a) {
  if (a.type !== ms) return !1;
  try {
    if (!a.target || a.target._sentryId !== ps) return !1;
  } catch {}
  return !0;
}
function S1(a, i) {
  return a !== "keypress"
    ? !1
    : i?.tagName
      ? !(
          i.tagName === "INPUT" ||
          i.tagName === "TEXTAREA" ||
          i.isContentEditable
        )
      : !0;
}
function Fh(a, i = !1) {
  return (r) => {
    if (!r || r._sentryCaptured) return;
    const o = E1(r);
    if (S1(r.type, o)) return;
    (Xn(r, "_sentryCaptured", !0),
      o && !o._sentryId && Xn(o, "_sentryId", Oe()));
    const s = r.type === "keypress" ? "input" : r.type;
    (v1(r) ||
      (a({ event: r, name: s, global: i }),
      (ms = r.type),
      (ps = o ? o._sentryId : void 0)),
      clearTimeout(Ih),
      (Ih = At.setTimeout(() => {
        ((ps = void 0), (ms = void 0));
      }, g1)));
  };
}
function E1(a) {
  try {
    return a.target;
  } catch {
    return null;
  }
}
let Iu;
function cy(a) {
  const i = "history";
  (ga(i, a), ya(i, b1));
}
function b1() {
  if (
    (At.addEventListener("popstate", () => {
      const i = At.location.href,
        r = Iu;
      if (((Iu = i), r === i)) return;
      Ce("history", { from: r, to: i });
    }),
    !Qb())
  )
    return;
  function a(i) {
    return function (...r) {
      const o = r.length > 2 ? r[2] : void 0;
      if (o) {
        const s = Iu,
          d = T1(String(o));
        if (((Iu = d), s === d)) return i.apply(this, r);
        Ce("history", { from: s, to: d });
      }
      return i.apply(this, r);
    };
  }
  (me(At.history, "pushState", a), me(At.history, "replaceState", a));
}
function T1(a) {
  try {
    return new URL(a, At.location.origin).toString();
  } catch {
    return a;
  }
}
const tr = {};
function A1(a) {
  const i = tr[a];
  if (i) return i;
  let r = At[a];
  if (ss(r)) return (tr[a] = r.bind(At));
  const o = At.document;
  if (o && typeof o.createElement == "function")
    try {
      const s = o.createElement("iframe");
      ((s.hidden = !0), o.head.appendChild(s));
      const d = s.contentWindow;
      (d?.[a] && (r = d[a]), o.head.removeChild(s));
    } catch (s) {
      f1 &&
        G.warn(
          `Could not create sandbox iframe for ${a} check, bailing to window.${a}: `,
          s,
        );
    }
  return r && (tr[a] = r.bind(At));
}
function O1(a) {
  tr[a] = void 0;
}
const gi = "__sentry_xhr_v3__";
function D1(a) {
  (ga("xhr", a), ya("xhr", R1));
}
function R1() {
  if (!At.XMLHttpRequest) return;
  const a = XMLHttpRequest.prototype;
  ((a.open = new Proxy(a.open, {
    apply(i, r, o) {
      const s = new Error(),
        d = dn() * 1e3,
        p = fn(o[0]) ? o[0].toUpperCase() : void 0,
        _ = N1(o[1]);
      if (!p || !_) return i.apply(r, o);
      ((r[gi] = { method: p, url: _, request_headers: {} }),
        p === "POST" &&
          _.match(/sentry_key/) &&
          (r.__sentry_own_request__ = !0));
      const g = () => {
        const y = r[gi];
        if (y && r.readyState === 4) {
          try {
            y.status_code = r.status;
          } catch {}
          const M = {
            endTimestamp: dn() * 1e3,
            startTimestamp: d,
            xhr: r,
            virtualError: s,
          };
          (Ce("xhr", M), r.removeEventListener("readystatechange", g));
        }
      };
      return (
        "onreadystatechange" in r && typeof r.onreadystatechange == "function"
          ? (r.onreadystatechange = new Proxy(r.onreadystatechange, {
              apply(y, M, D) {
                return (g(), y.apply(M, D));
              },
            }))
          : r.addEventListener("readystatechange", g),
        (r.setRequestHeader = new Proxy(r.setRequestHeader, {
          apply(y, M, D) {
            const [H, x] = D,
              V = M[gi];
            return (
              V && fn(H) && fn(x) && (V.request_headers[H.toLowerCase()] = x),
              y.apply(M, D)
            );
          },
        })),
        i.apply(r, o)
      );
    },
  })),
    (a.send = new Proxy(a.send, {
      apply(i, r, o) {
        const s = r[gi];
        if (!s) return i.apply(r, o);
        o[0] !== void 0 && (s.body = o[0]);
        const d = { startTimestamp: dn() * 1e3, xhr: r };
        return (Ce("xhr", d), i.apply(r, o));
      },
    })));
}
function N1(a) {
  if (fn(a)) return a;
  try {
    return a.toString();
  } catch {}
}
function M1(a) {
  if (typeof Element > "u") return !1;
  try {
    return a instanceof Element;
  } catch {
    return !1;
  }
}
const z1 = 40;
function C1(a, i = A1("fetch")) {
  let r = 0,
    o = 0;
  async function s(d) {
    const p = d.body.length;
    ((r += p), o++);
    const _ = {
      body: d.body,
      method: "POST",
      referrerPolicy: "strict-origin",
      headers: a.headers,
      keepalive: r <= 6e4 && o < 15,
      ...a.fetchOptions,
    };
    try {
      const g = await i(a.url, _);
      return {
        statusCode: g.status,
        headers: {
          "x-sentry-rate-limits": g.headers.get("X-Sentry-Rate-Limits"),
          "retry-after": g.headers.get("Retry-After"),
        },
      };
    } catch (g) {
      throw (O1("fetch"), g);
    } finally {
      ((r -= p), o--);
    }
  }
  return FE(a, s, Ms(a.bufferSize || z1));
}
const sl = typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__,
  U1 = 30,
  x1 = 50;
function hs(a, i, r, o) {
  const s = { filename: a, function: i === "<anonymous>" ? pa : i, in_app: !0 };
  return (r !== void 0 && (s.lineno = r), o !== void 0 && (s.colno = o), s);
}
const H1 = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
  L1 =
    /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
  B1 = /\((\S*)(?::(\d+))(?::(\d+))\)/,
  w1 = /at (.+?) ?\(data:(.+?),/,
  j1 = (a) => {
    const i = a.match(w1);
    if (i) return { filename: `<data:${i[2]}>`, function: i[1] };
    const r = H1.exec(a);
    if (r) {
      const [, s, d, p] = r;
      return hs(s, pa, +d, +p);
    }
    const o = L1.exec(a);
    if (o) {
      if (o[2]?.indexOf("eval") === 0) {
        const _ = B1.exec(o[2]);
        _ && ((o[2] = _[1]), (o[3] = _[2]), (o[4] = _[3]));
      }
      const [d, p] = oy(o[1] || pa, o[2]);
      return hs(p, d, o[3] ? +o[3] : void 0, o[4] ? +o[4] : void 0);
    }
  },
  q1 = [U1, j1],
  Y1 =
    /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
  G1 = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
  X1 = (a) => {
    const i = Y1.exec(a);
    if (i) {
      if (i[3] && i[3].indexOf(" > eval") > -1) {
        const d = G1.exec(i[3]);
        d &&
          ((i[1] = i[1] || "eval"), (i[3] = d[1]), (i[4] = d[2]), (i[5] = ""));
      }
      let o = i[3],
        s = i[1] || pa;
      return (
        ([s, o] = oy(s, o)),
        hs(o, s, i[4] ? +i[4] : void 0, i[5] ? +i[5] : void 0)
      );
    }
  },
  Q1 = [x1, X1],
  V1 = [q1, Q1],
  Z1 = fg(...V1),
  oy = (a, i) => {
    const r = a.indexOf("safari-extension") !== -1,
      o = a.indexOf("safari-web-extension") !== -1;
    return r || o
      ? [
          a.indexOf("@") !== -1 ? a.split("@")[0] : pa,
          r ? `safari-extension:${i}` : `safari-web-extension:${i}`,
        ]
      : [a, i];
  },
  Fu = 1024,
  k1 = "Breadcrumbs",
  K1 = (a = {}) => {
    const i = {
      console: !0,
      dom: !0,
      fetch: !0,
      history: !0,
      sentry: !0,
      xhr: !0,
      ...a,
    };
    return {
      name: k1,
      setup(r) {
        (i.console && Cb(F1(r)),
          i.dom && y1(I1(r, i.dom)),
          i.xhr && D1(W1(r)),
          i.fetch && kb(P1(r)),
          i.history && cy(tT(r)),
          i.sentry && r.on("beforeSendEvent", $1(r)));
      },
    };
  },
  J1 = K1;
function $1(a) {
  return function (r) {
    Ht() === a &&
      ha(
        {
          category: `sentry.${r.type === "transaction" ? "transaction" : "event"}`,
          event_id: r.event_id,
          level: r.level,
          message: fa(r),
        },
        { event: r },
      );
  };
}
function I1(a, i) {
  return function (o) {
    if (Ht() !== a) return;
    let s,
      d,
      p = typeof i == "object" ? i.serializeAttribute : void 0,
      _ =
        typeof i == "object" && typeof i.maxStringLength == "number"
          ? i.maxStringLength
          : void 0;
    (_ &&
      _ > Fu &&
      (sl &&
        G.warn(
          `\`dom.maxStringLength\` cannot exceed ${Fu}, but a value of ${_} was configured. Sentry will use ${Fu} instead.`,
        ),
      (_ = Fu)),
      typeof p == "string" && (p = [p]));
    try {
      const y = o.event,
        M = eT(y) ? y.target : y;
      ((s = ry(M, { keyAttrs: p, maxStringLength: _ })), (d = Ib(M)));
    } catch {
      s = "<unknown>";
    }
    if (s.length === 0) return;
    const g = { category: `ui.${o.name}`, message: s };
    (d && (g.data = { "ui.component_name": d }),
      ha(g, { event: o.event, name: o.name, global: o.global }));
  };
}
function F1(a) {
  return function (r) {
    if (Ht() !== a) return;
    const o = {
      category: "console",
      data: { arguments: r.args, logger: "console" },
      level: xb(r.level),
      message: ah(r.args, " "),
    };
    if (r.level === "assert")
      if (r.args[0] === !1)
        ((o.message = `Assertion failed: ${ah(r.args.slice(1), " ") || "console.assert"}`),
          (o.data.arguments = r.args.slice(1)));
      else return;
    ha(o, { input: r.args, level: r.level });
  };
}
function W1(a) {
  return function (r) {
    if (Ht() !== a) return;
    const { startTimestamp: o, endTimestamp: s } = r,
      d = r.xhr[gi];
    if (!o || !s || !d) return;
    const { method: p, url: _, status_code: g, body: y } = d,
      M = { method: p, url: _, status_code: g },
      D = { xhr: r.xhr, input: y, startTimestamp: o, endTimestamp: s },
      H = { category: "xhr", data: M, type: "http", level: ay(g) };
    (a.emit("beforeOutgoingRequestBreadcrumb", H, D), ha(H, D));
  };
}
function P1(a) {
  return function (r) {
    if (Ht() !== a) return;
    const { startTimestamp: o, endTimestamp: s } = r;
    if (
      s &&
      !(r.fetchData.url.match(/sentry_key/) && r.fetchData.method === "POST")
    )
      if (r.error) {
        const d = {
            data: r.error,
            input: r.args,
            startTimestamp: o,
            endTimestamp: s,
          },
          p = {
            category: "fetch",
            data: r.fetchData,
            level: "error",
            type: "http",
          };
        (a.emit("beforeOutgoingRequestBreadcrumb", p, d), ha(p, d));
      } else {
        const d = r.response,
          p = { ...r.fetchData, status_code: d?.status },
          _ = {
            input: r.args,
            response: d,
            startTimestamp: o,
            endTimestamp: s,
          },
          g = {
            category: "fetch",
            data: p,
            type: "http",
            level: ay(p.status_code),
          };
        (a.emit("beforeOutgoingRequestBreadcrumb", g, _), ha(g, _));
      }
  };
}
function tT(a) {
  return function (r) {
    if (Ht() !== a) return;
    let o = r.from,
      s = r.to;
    const d = $o(ft.location.href);
    let p = o ? $o(o) : void 0;
    const _ = $o(s);
    (p?.path || (p = d),
      d.protocol === _.protocol && d.host === _.host && (s = _.relative),
      d.protocol === p.protocol && d.host === p.host && (o = p.relative),
      ha({ category: "navigation", data: { from: o, to: s } }));
  };
}
function eT(a) {
  return !!a && !!a.target;
}
const nT =
    "EventTarget,Window,Node,ApplicationCache,AudioTrackList,BroadcastChannel,ChannelMergerNode,CryptoOperation,EventSource,FileReader,HTMLUnknownElement,IDBDatabase,IDBRequest,IDBTransaction,KeyOperation,MediaController,MessagePort,ModalWindow,Notification,SVGElementInstance,Screen,SharedWorker,TextTrack,TextTrackCue,TextTrackList,WebSocket,WebSocketWorker,Worker,XMLHttpRequest,XMLHttpRequestEventTarget,XMLHttpRequestUpload".split(
      ",",
    ),
  aT = "BrowserApiErrors",
  lT = (a = {}) => {
    const i = {
      XMLHttpRequest: !0,
      eventTarget: !0,
      requestAnimationFrame: !0,
      setInterval: !0,
      setTimeout: !0,
      unregisterOriginalCallbacks: !1,
      ...a,
    };
    return {
      name: aT,
      setupOnce() {
        (i.setTimeout && me(ft, "setTimeout", Wh),
          i.setInterval && me(ft, "setInterval", Wh),
          i.requestAnimationFrame && me(ft, "requestAnimationFrame", uT),
          i.XMLHttpRequest &&
            "XMLHttpRequest" in ft &&
            me(XMLHttpRequest.prototype, "send", rT));
        const r = i.eventTarget;
        r && (Array.isArray(r) ? r : nT).forEach((s) => cT(s, i));
      },
    };
  },
  iT = lT;
function Wh(a) {
  return function (...i) {
    const r = i[0];
    return (
      (i[0] = ol(r, {
        mechanism: {
          handled: !1,
          type: `auto.browser.browserapierrors.${Gn(a)}`,
        },
      })),
      a.apply(this, i)
    );
  };
}
function uT(a) {
  return function (i) {
    return a.apply(this, [
      ol(i, {
        mechanism: {
          data: { handler: Gn(a) },
          handled: !1,
          type: "auto.browser.browserapierrors.requestAnimationFrame",
        },
      }),
    ]);
  };
}
function rT(a) {
  return function (...i) {
    const r = this;
    return (
      ["onload", "onerror", "onprogress", "onreadystatechange"].forEach((s) => {
        s in r &&
          typeof r[s] == "function" &&
          me(r, s, function (d) {
            const p = {
                mechanism: {
                  data: { handler: Gn(d) },
                  handled: !1,
                  type: `auto.browser.browserapierrors.xhr.${s}`,
                },
              },
              _ = As(d);
            return (_ && (p.mechanism.data.handler = Gn(_)), ol(d, p));
          });
      }),
      a.apply(this, i)
    );
  };
}
function cT(a, i) {
  const o = ft[a]?.prototype;
  o?.hasOwnProperty?.("addEventListener") &&
    (me(o, "addEventListener", function (s) {
      return function (d, p, _) {
        try {
          oT(p) &&
            (p.handleEvent = ol(p.handleEvent, {
              mechanism: {
                data: { handler: Gn(p), target: a },
                handled: !1,
                type: "auto.browser.browserapierrors.handleEvent",
              },
            }));
        } catch {}
        return (
          i.unregisterOriginalCallbacks && sT(this, d, p),
          s.apply(this, [
            d,
            ol(p, {
              mechanism: {
                data: { handler: Gn(p), target: a },
                handled: !1,
                type: "auto.browser.browserapierrors.addEventListener",
              },
            }),
            _,
          ])
        );
      };
    }),
    me(o, "removeEventListener", function (s) {
      return function (d, p, _) {
        try {
          if (Object.prototype.hasOwnProperty.call(p, "__sentry_wrapped__")) {
            const g = p.__sentry_wrapped__;
            g && s.call(this, d, g, _);
          }
        } catch {}
        return s.call(this, d, p, _);
      };
    }));
}
function oT(a) {
  return typeof a.handleEvent == "function";
}
function sT(a, i, r) {
  a &&
    typeof a == "object" &&
    "removeEventListener" in a &&
    typeof a.removeEventListener == "function" &&
    a.removeEventListener(i, r);
}
const fT = (a = {}) => {
    const i = a.lifecycle ?? "route";
    return {
      name: "BrowserSession",
      setupOnce() {
        if (typeof ft.document > "u") {
          sl &&
            G.warn(
              "Using the `browserSessionIntegration` in non-browser environments is not supported.",
            );
          return;
        }
        Nh({ ignoreDuration: !0 });
        let r = !1;
        m1(() => {
          r || (Ko(), (r = !0));
        });
        const o = Xe();
        let s = o.getUser();
        (o.addScopeListener((d) => {
          const p = d.getUser();
          (s?.id !== p?.id || s?.ip_address !== p?.ip_address) &&
            ((s = p), r && Ko());
        }),
          i === "route" &&
            cy(({ from: d, to: p }) => {
              d !== p && (Nh({ ignoreDuration: !0 }), Ko(), (r = !0));
            }));
      },
    };
  },
  dT = "CultureContext",
  mT = () => ({
    name: dT,
    preprocessEvent(a) {
      const i = Ph();
      i &&
        (a.contexts = {
          ...a.contexts,
          culture: { ...i, ...a.contexts?.culture },
        });
    },
    processSegmentSpan(a) {
      const i = Ph();
      i &&
        wg(a, {
          "culture.locale": i.locale,
          "culture.timezone": i.timezone,
          "culture.calendar": i.calendar,
        });
    },
  }),
  pT = mT;
function Ph() {
  try {
    const a = ft.Intl;
    if (!a) return;
    const i = a.DateTimeFormat().resolvedOptions();
    return { locale: i.locale, timezone: i.timeZone, calendar: i.calendar };
  } catch {
    return;
  }
}
const hT = "GlobalHandlers",
  gT = (a = {}) => {
    const i = { onerror: !0, onunhandledrejection: !0, ...a };
    return {
      name: hT,
      setupOnce() {
        Error.stackTraceLimit = 50;
      },
      setup(r) {
        (i.onerror && (_T(r), tg("onerror")),
          i.onunhandledrejection && (vT(r), tg("onunhandledrejection")));
      },
    };
  },
  yT = gT;
function _T(a) {
  A0((i) => {
    const { stackParser: r, attachStacktrace: o } = sy();
    if (Ht() !== a || iy()) return;
    const { msg: s, url: d, line: p, column: _, error: g } = i,
      y = bT(Us(r, g || s, void 0, o, !1), d, p, _);
    ((y.level = "error"),
      qg(y, {
        originalException: g,
        mechanism: {
          handled: !1,
          type: "auto.browser.global_handlers.onerror",
        },
      }));
  });
}
function vT(a) {
  D0((i) => {
    const { stackParser: r, attachStacktrace: o } = sy();
    if (Ht() !== a || iy()) return;
    const s = ST(i),
      d = bi(s) ? ET(s) : Us(r, s, void 0, o, !0);
    ((d.level = "error"),
      qg(d, {
        originalException: s,
        mechanism: {
          handled: !1,
          type: "auto.browser.global_handlers.onunhandledrejection",
        },
      }));
  });
}
function ST(a) {
  if (bi(a)) return a;
  try {
    if ("reason" in a) return a.reason;
    if ("detail" in a && "reason" in a.detail) return a.detail.reason;
  } catch {}
  return a;
}
function ET(a) {
  return {
    exception: {
      values: [
        {
          type: "UnhandledRejection",
          value: `Non-Error promise rejection captured with value: ${String(a)}`,
        },
      ],
    },
  };
}
function bT(a, i, r, o) {
  const s = (a.exception = a.exception || {}),
    d = (s.values = s.values || []),
    p = (d[0] = d[0] || {}),
    _ = (p.stacktrace = p.stacktrace || {}),
    g = (_.frames = _.frames || []);
  return (
    g.length === 0 &&
      g.push({
        colno: o,
        lineno: r,
        filename: TT(i) ?? zs(),
        function: pa,
        in_app: !0,
      }),
    a
  );
}
function tg(a) {
  sl && G.log(`Global Handler attached: ${a}`);
}
function sy() {
  return Ht()?.getOptions() || { stackParser: () => [], attachStacktrace: !1 };
}
function TT(a) {
  if (!(!fn(a) || a.length === 0))
    return a.startsWith("data:") ? `<${db(a, !1)}>` : a;
}
const AT = () => ({
    name: "HttpContext",
    preprocessEvent(a) {
      if (!ft.navigator && !ft.location && !ft.document) return;
      const i = Kh(),
        r = { ...i.headers, ...a.request?.headers };
      a.request = { ...i, ...a.request, headers: r };
    },
    processSegmentSpan(a) {
      const i = a.attributes?.[Og];
      if (!ft.navigator && !ft.location && !ft.document) return;
      const r = Kh();
      wg(a, {
        [uE]: i !== "http.client" ? r.url : void 0,
        "http.request.header.user_agent": r.headers["User-Agent"],
        "http.request.header.referer": r.headers.Referer,
      });
    },
  }),
  OT = "cause",
  DT = 5,
  RT = "LinkedErrors",
  NT = (a = {}) => {
    const i = a.limit || DT,
      r = a.key || OT;
    return {
      name: RT,
      preprocessEvent(o, s, d) {
        const p = d.getOptions();
        Mb(Cs, p.stackParser, r, i, o, s);
      },
    };
  },
  MT = NT,
  zT = /^HTML(\w*)Element$/;
function fy(a) {
  if (typeof window < "u" && a === window) return "[Window]";
  if (typeof document < "u" && a === document) return "[Document]";
  if (M1(a)) {
    const i = CT(a);
    if (zT.test(i)) return `[HTMLElement: ${ry(a)}]`;
  }
}
function CT(a) {
  const i = Object.getPrototypeOf(a);
  return i?.constructor ? i.constructor.name : "null prototype";
}
function UT() {
  return xT()
    ? (sl &&
        dl(() => {
          console.error(
            "[Sentry] You cannot use Sentry.init() in a browser extension, see: https://docs.sentry.io/platforms/javascript/best-practices/browser-extensions/",
          );
        }),
      !0)
    : !1;
}
function xT() {
  if (typeof ft.window > "u") return !1;
  const a = ft;
  if (a.nw || !(a.chrome || a.browser)?.runtime?.id) return !1;
  const r = zs();
  return !(
    ft === ft.top &&
    /^(?:chrome-extension|moz-extension|ms-browser-extension|safari-web-extension):\/\//.test(
      r,
    )
  );
}
function HT(a) {
  return [Eb(), yb(), Xb(), iT(), J1(), yT(), MT(), Bb(), AT(), pT(), fT()];
}
function LT(a = {}) {
  const i = !a.skipBrowserExtensionCheck && UT();
  let r = a.defaultIntegrations == null ? HT() : a.defaultIntegrations;
  const o = {
    ...a,
    enabled: i ? !1 : a.enabled,
    stackParser: b0(a.stackParser || Z1),
    integrations: zE({ integrations: a.integrations, defaultIntegrations: r }),
    transport: a.transport || C1,
  };
  return (yg(fy), sb(o1, o));
}
function eg(a = {}) {
  const i = ft.document,
    r = i?.head || i?.body;
  if (!r) {
    sl && G.error("[showReportDialog] Global document not defined");
    return;
  }
  const o = Ue(),
    d = Ht()?.getDsn();
  if (!d) {
    sl && G.error("[showReportDialog] DSN not configured");
    return;
  }
  const p = {
      ...a,
      user: { ...o.getUser(), ...a.user },
      eventId: a.eventId || bE(),
    },
    _ = ft.document.createElement("script");
  ((_.async = !0), (_.crossOrigin = "anonymous"), (_.src = NE(d, p)));
  const { onLoad: g, onClose: y } = p;
  if ((g && (_.onload = g), y)) {
    const M = (D) => {
      if (D.data === "__sentry_reportdialog_closed__")
        try {
          y();
        } finally {
          ft.removeEventListener("message", M);
        }
    };
    ft.addEventListener("message", M);
  }
  r.appendChild(_);
}
function BT(a) {
  return (
    _i(a) &&
    "nativeEvent" in a &&
    "preventDefault" in a &&
    "stopPropagation" in a
  );
}
function wT(a) {
  const i = { ...a };
  (Pg(i, "react"), EE("react", { version: Yn.version }));
  const r = LT(i);
  return (yg(jT), r);
}
function jT(a) {
  return BT(a) ? "[SyntheticEvent]" : fy(a);
}
function qT(a) {
  const i = a.match(/^([^.]+)/);
  return i !== null && parseInt(i[0]) >= 17;
}
function YT(a, i) {
  const r = new WeakSet();
  function o(s, d) {
    if (!r.has(s)) {
      if (s.cause) return (r.add(s), o(s.cause, d));
      s.cause = d;
    }
  }
  o(a, i);
}
function GT(a, { componentStack: i }, r) {
  if (qT(Yn.version) && Ye(a) && i) {
    const o = new Error(a.message);
    ((o.name = `React ErrorBoundary ${a.name}`), (o.stack = i), YT(a, o));
  }
  return Ni(a, r);
}
const XT = typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__,
  Fo = { componentStack: null, error: null, eventId: null };
class QT extends Yn.Component {
  constructor(i) {
    (super(i), (this.state = Fo), (this._openFallbackReportDialog = !0));
    const r = Ht();
    r &&
      i.showDialog &&
      ((this._openFallbackReportDialog = !1),
      (this._cleanupHook = r.on("afterSendEvent", (o) => {
        !o.type &&
          this._lastEventId &&
          o.event_id === this._lastEventId &&
          eg({ ...i.dialogOptions, eventId: this._lastEventId });
      })));
  }
  componentDidCatch(i, r) {
    const { componentStack: o } = r,
      {
        beforeCapture: s,
        onError: d,
        showDialog: p,
        dialogOptions: _,
      } = this.props;
    hl((g) => {
      s && s(g, i, o);
      const y =
          this.props.handled != null
            ? this.props.handled
            : !!this.props.fallback,
        M = GT(i, r, {
          mechanism: { handled: y, type: "auto.function.react.error_boundary" },
        });
      (d && d(i, o, M),
        p &&
          ((this._lastEventId = M),
          this._openFallbackReportDialog && eg({ ..._, eventId: M })),
        this.setState({ error: i, componentStack: o, eventId: M }));
    });
  }
  componentDidMount() {
    const { onMount: i } = this.props;
    i && i();
  }
  componentWillUnmount() {
    const { error: i, componentStack: r, eventId: o } = this.state,
      { onUnmount: s } = this.props;
    (s && (this.state === Fo ? s(null, null, null) : s(i, r, o)),
      this._cleanupHook && (this._cleanupHook(), (this._cleanupHook = void 0)));
  }
  resetErrorBoundary() {
    const { onReset: i } = this.props,
      { error: r, componentStack: o, eventId: s } = this.state;
    (i && i(r, o, s), this.setState(Fo));
  }
  render() {
    const { fallback: i, children: r } = this.props,
      o = this.state;
    if (o.componentStack === null) return typeof r == "function" ? r() : r;
    const s =
      typeof i == "function"
        ? Yn.createElement(i, {
            error: o.error,
            componentStack: o.componentStack,
            resetError: () => this.resetErrorBoundary(),
            eventId: o.eventId,
          })
        : i;
    return Yn.isValidElement(s)
      ? s
      : (i && XT && G.warn("fallback did not produce a valid ReactElement"),
        null);
  }
}
const VT = (a = {}) => {
    const i = [];
    typeof a.message == "string" && i.push(a.message.trim());
    for (const r of a.exception?.values || [])
      typeof r?.value == "string" && i.push(r.value.trim());
    return i;
  },
  ZT = (a = {}) => {
    const i = [];
    for (const r of a.exception?.values || [])
      for (const o of r?.stacktrace?.frames || [])
        typeof o?.filename == "string" && i.push(o.filename);
    return i;
  },
  kT = (a) =>
    /^(?:Error:\s*)?Invalid call to runtime\.sendMessage\(\)\. Tab not found\.$/.test(
      a,
    ),
  KT = (a) =>
    /^(?:Error:\s*)?AbortError:\s*The user aborted a request\.$/.test(a),
  JT = (a) =>
    a?.type === "AbortError" &&
    a?.value?.trim() === "The user aborted a request.",
  $T = (a) => /^(?:Error:\s*)?Unknown player\. Probably unloaded\.$/.test(a),
  IT = (a) =>
    /(?:\/node_modules\/@vimeo\/player\/|\/assets\/player(?:\.es)?-[^/]+\.js(?:$|[?#]))/i.test(
      a,
    ),
  FT = (a) => {
    const i = VT(a);
    return i.some(kT) || i.some(KT) || (a.exception?.values || []).some(JT)
      ? !0
      : i.some($T) && ZT(a).some(IT);
  },
  WT =
    "https://d5b397aff85a3583e52a774755b56f3e@o4508148708343808.ingest.us.sentry.io/4508148709392384",
  dy = String(WT).trim(),
  PT = !!dy,
  tA = "production".trim(),
  my = (a) => {
    if (typeof a != "string" || !a) return a;
    try {
      const i = new URL(a, window.location.origin);
      return `${i.origin}${i.pathname}`;
    } catch {
      return a.split(/[?#]/, 1)[0];
    }
  },
  eA = (a) => {
    if (!a?.data) return a;
    const i = { ...a.data };
    for (const r of ["url", "from", "to"])
      typeof i[r] == "string" && (i[r] = my(i[r]));
    return { ...a, data: i };
  },
  nA = (a) => {
    if (FT(a)) return null;
    const i = { ...a };
    return (
      a.request?.url && (i.request = { ...a.request, url: my(a.request.url) }),
      Array.isArray(a.breadcrumbs) && (i.breadcrumbs = a.breadcrumbs.map(eA)),
      i
    );
  },
  aA = () =>
    !PT || _l()
      ? !1
      : (wT({
          dsn: dy,
          enabled: !0,
          environment: tA,
          sendDefaultPii: !1,
          ignoreErrors: [
            "ResizeObserver loop completed with undelivered notifications",
            "ResizeObserver loop limit exceeded",
          ],
          beforeSend: nA,
        }),
        ir("app", "designcode-web"),
        ir("page_path", appPath()),
        !0),
  zA = (a, i) => {
    _l() && (ir("page_path", a || "/"), ir("page_context", i || "unknown"));
  },
  py = (a, i = {}) => {
    (a.setTag("reload_reason", i.reason || "unknown"),
      a.setTag("navigation_type", i.navigationType || "unknown"),
      a.setContext("reload_recovery", {
        path: i.path || "/",
        failed_asset_path: i.failedAssetPath || "",
        active_section: i.activeSection || "unknown",
        page_age_ms: Number(i.pageAgeMs) || 0,
        checkpoint_age_ms: Number(i.checkpointAgeMs) || 0,
        scroll_y: Number(i.scrollY) || 0,
        viewport_width: Number(i.viewportWidth) || 0,
        viewport_height: Number(i.viewportHeight) || 0,
        canvas_count: Number(i.canvasCount) || 0,
        canvas_pixels: Number(i.canvasPixels) || 0,
      }));
  },
  lA = async (a, i = {}) => {
    if (!_l()) return;
    const r =
      a?.payload instanceof Error
        ? a.payload
        : new Error("A deployed page chunk failed to load.");
    (hl((o) => {
      (o.setTag("error_kind", "vite_preload"),
        o.setLevel("fatal"),
        py(o, i),
        Ni(r));
    }),
      await TE(1500));
  },
  iA = (a = {}) => {
    _l() &&
      hl((i) => {
        (i.setTag("error_kind", "reload_recovery"),
          i.setLevel(a.reason === "stale_lazy_chunk" ? "warning" : "info"),
          py(i, a),
          SE(`DesignCode reload observed: ${a.reason || "unknown"}`));
      });
  },
  CA = (a = {}) => {
    if (!_l()) return;
    const i = new Error(a.message || "An embedded scene failed.");
    ((i.name = a.name || "EmbeddedSceneError"),
      a.stack && (i.stack = a.stack),
      hl((r) => {
        (r.setTag("error_kind", "embedded_scene"),
          r.setTag("scene", a.scene || "unknown"),
          r.setContext("embedded_scene", {
            filename: a.filename || "",
            line: a.line || 0,
            column: a.column || 0,
          }),
          Ni(i));
      }));
  },
  UA = (a) => {
    _l() &&
      hl((i) => {
        (i.setTag("error_kind", "video_player_loading"), Ni(a));
      });
  },
  uA = QT;
let Ei = !1,
  Wo = null;
const rA = () => Ei,
  gs = () => (Wo || (Wo = new Promise(() => {})), Wo),
  cA = () => {
    const a = !Ei;
    return ((Ei = !0), gs(), a);
  },
  oA = (a, i = "default") => {
    if (!a) {
      if (Ei) return gs();
      throw new TypeError(
        `Lazy module loader resolved without a module for "${i}".`,
      );
    }
    const r = a[i];
    if (!r) {
      if (Ei) return gs();
      throw new TypeError(`Lazy module is missing the "${i}" export.`);
    }
    return { default: r };
  },
  hy =
    (a, i = "default") =>
    async () => {
      const r = await a();
      return oA(r, i);
    },
  ng = (a, i = "default") => Yn.lazy(hy(a, i)),
  xA = (a, i = "default") => {
    let r = null;
    return () => (
      r ||
        (r = Promise.resolve()
          .then(hy(a, i))
          .then((o) => o.default)
          .catch((o) => {
            throw ((r = null), o);
          })),
      r
    );
  },
  ag = "designcode:automatic-preload-reload:v1",
  sA = 6e4,
  fA = (a = Date.now()) => {
    try {
      const i = window.sessionStorage,
        r = i.getItem(ag);
      if (r !== null) {
        const o = Number(r);
        if (Number.isFinite(o) && a - o < sA) return !1;
      }
      return (i.setItem(ag, String(a)), !0);
    } catch {
      return !1;
    }
  },
  ys = "designcode:reload-recovery:v1",
  gy = "designcode:page-checkpoint:v1",
  dA = Date.now(),
  xs = () => {
    try {
      return window.sessionStorage;
    } catch {
      return null;
    }
  },
  sn = (a, i = 0) => (Number.isFinite(Number(a)) ? Number(a) : i),
  yy = () => {
    try {
      return (
        window.performance?.getEntriesByType?.("navigation")?.[0]?.type ||
        "unknown"
      );
    } catch {
      return "unknown";
    }
  },
  mA = () => {
    const a = [
      ...document.querySelectorAll(
        "main section[id], main [data-page-context], main section",
      ),
    ];
    if (!a.length) return "unknown";
    const i = Math.max(1, window.innerHeight || 1) * 0.42;
    let r = null,
      o = Number.POSITIVE_INFINITY;
    for (const s of a) {
      const d = s.getBoundingClientRect(),
        p =
          d.top <= i && d.bottom >= i
            ? 0
            : Math.min(Math.abs(d.top - i), Math.abs(d.bottom - i));
      if (!(p >= o) && ((r = s), (o = p), p === 0)) break;
    }
    return r?.id || r?.dataset?.pageContext || r?.classList?.[0] || "unknown";
  },
  pA = () => {
    let a = 0;
    const i = [...document.querySelectorAll("canvas")];
    for (const r of i)
      a += Math.max(0, sn(r.width)) * Math.max(0, sn(r.height));
    return { count: i.length, pixels: a };
  },
  hA = (a) => {
    const i =
      a?.payload?.request || a?.payload?.url || a?.payload?.message || "";
    if (!i) return "";
    try {
      return new URL(String(i), window.location.origin).pathname;
    } catch {
      return String(i).split(/[?#]/, 1)[0].slice(0, 240);
    }
  },
  _y = (a) => {
    const i = pA();
    return {
      version: 1,
      reason: a,
      path: appPath(),
      capturedAt: Date.now(),
      pageAgeMs: Math.max(0, Date.now() - dA),
      navigationType: yy(),
      scrollX: sn(window.scrollX),
      scrollY: sn(window.scrollY),
      viewportWidth: sn(window.innerWidth),
      viewportHeight: sn(window.innerHeight),
      activeSection: mA(),
      canvasCount: i.count,
      canvasPixels: i.pixels,
    };
  },
  vy = (a) => {
    const i = xs();
    if (!i) return null;
    try {
      const r = JSON.parse(i.getItem(a) || "null");
      return r && typeof r == "object" ? r : null;
    } catch {
      return null;
    }
  },
  Sy = (a, i) => {
    const r = xs();
    if (!r) return !1;
    try {
      return (r.setItem(a, JSON.stringify(i)), !0);
    } catch {
      return !1;
    }
  },
  gA = (a) => ({
    ..._y("stale_lazy_chunk"),
    failedAssetPath: hA(a),
    errorName: String(a?.payload?.name || "PreloadError").slice(0, 80),
  }),
  yA = (a) => Sy(ys, a),
  _A = () => {
    const a = xs();
    if (!a) return null;
    const i = vy(ys);
    try {
      a.removeItem(ys);
    } catch {}
    return i;
  },
  vA = (a) => {
    if (a || yy() !== "reload") return null;
    const i = vy(gy);
    if (!i || i.path !== appPath()) return null;
    const r = Math.max(0, Date.now() - sn(i.capturedAt));
    return r > 360 * 60 * 1e3
      ? null
      : {
          ...i,
          reason: "unclassified_browser_reload",
          recoveredAt: Date.now(),
          checkpointAgeMs: r,
          navigationType: "reload",
        };
  },
  SA = () => {
    let a = 0,
      i = 0;
    const r = () => {
        ((a = 0), (i = Date.now()), Sy(gy, _y("page_checkpoint")));
      },
      o = () => {
        a || Date.now() - i < 750 || (a = window.requestAnimationFrame(r));
      },
      s = () => {
        (a && window.cancelAnimationFrame(a), (a = 0), r());
      };
    return (
      r(),
      window.addEventListener("scroll", o, { passive: !0 }),
      window.addEventListener("resize", o),
      window.addEventListener("pagehide", s),
      () => {
        (a && window.cancelAnimationFrame(a),
          window.removeEventListener("scroll", o),
          window.removeEventListener("resize", o),
          window.removeEventListener("pagehide", s));
      }
    );
  },
  EA = (a) => {
    if (
      !a ||
      a.reason !== "stale_lazy_chunk" ||
      a.path !== appPath()
    )
      return () => {};
    const i = Math.max(0, sn(a.scrollX)),
      r = Math.max(0, sn(a.scrollY)),
      o = window.history.scrollRestoration,
      s = [];
    ((window.history.scrollRestoration = "manual"),
      (document.documentElement.dataset.reloadRecovery = a.reason));
    const d = () => {
      const p = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      window.scrollTo({ left: i, top: Math.min(r, p), behavior: "auto" });
    };
    for (const p of [0, 120, 420, 1e3, 2200, 4200])
      s.push(window.setTimeout(d, p));
    return (
      s.push(
        window.setTimeout(() => {
          ((window.history.scrollRestoration = o),
            delete document.documentElement.dataset.reloadRecovery);
        }, 4400),
      ),
      () => {
        for (const p of s) window.clearTimeout(p);
        ((window.history.scrollRestoration = o),
          delete document.documentElement.dataset.reloadRecovery);
      }
    );
  };
export {
  RA as P,
  m0 as R,
  uA as S,
  wp as _,
  d0 as a,
  AA as b,
  cg as c,
  UA as d,
  xA as e,
  u0 as f,
  NA as g,
  OA as h,
  MA as i,
  Mt as j,
  CA as k,
  ng as l,
  Yn as r,
  zA as s,
  DA as t,
};

export { uA as SiteErrorBoundary, p0 as SiteErrorPage, m0 as RouteLoading };
