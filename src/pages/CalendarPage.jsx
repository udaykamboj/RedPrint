import React from "react";
import SiteFooter from "../components/SiteFooter.jsx";
import SiteHeader from "../components/SiteHeader.jsx";
import * as jsxRuntime from "@site/jsx-runtime";
import {
  $source_Ci as Ci,
  $source_Cs as Cs,
  $source_MH as MH,
  $source_Ot as Ot,
  $source_Qe as Qe,
  $source_TN as TN,
  $source_Ti as Ti,
  $source_UH as UH,
  $source_dL as dL,
  $source_f5 as f5,
  $source_g5 as g5,
  $source_hL as hL,
  $source_qs as qs,
  $source_uB as uB,
  $source_xd as xd,
} from "../recovered/site.jsx";

export default function CalendarPage({
  pathname: e = "/calendar",
  isLoggedIn: t = !1,
  userEmail: n = "",
  currentUser: s = null,
}) {
  const r = React.useRef(null);
  Cs(r);
  const {
      calendarWindowLabel: i,
      calendarCells: o,
      todayDateKey: l,
      calendarEventsByDate: c,
      calendarListItems: d,
      weekStart: u,
      windowEnd: h,
      isViewingCurrentWeek: m,
      onWeekChange: p,
      onToday: f,
    } = g5(),
    y = React.useMemo(() => MH(d, u, h), [d, u, h]),
    b = React.useMemo(() => {
      const v =
          y.find((k) => k.type === "weeklyLive" && k.status !== "done") ||
          y.find((k) => k.type === "weeklyLive") ||
          null,
        w = v ? Ci(v.type).label : "Live session";
      return {
        eyebrow: "Program pass",
        title: "Every live session comes with a pass.",
        session: `PROGRAM · ${(i || "WEEKLY SESSIONS").toUpperCase()}`,
        serial: `NO ${String(v?.id || "")
          .replace(/\D/g, "")
          .slice(-5)
          .padStart(5, "0")}`,
        from: "HOST: DESIGNCODE",
        track: `TRACK: ${w.toUpperCase()}`,
        name: (v?.title || "LIVE SESSIONS").toUpperCase(),
        venue: v?.dateLabel
          ? `${v.dateLabel.toUpperCase()} · ${(v.timezoneLabel || Ti(v)).toUpperCase()}`
          : "WEEKLY · LIVE ONLINE",
        year: String(new Date().getFullYear()).slice(-2),
      };
    }, [i, y]);
  return (
    <TN
      className={"calendar-liquid"}
      captureContent={!1}
      force={0.42}
      radius={0.1}
      curl={0.7}
      pressureIterations={4}
      pressure={0.7}
      intensity={0.48}
      distortion={0.08}
      blend={1.35}
      densityDissipation={0.9}
      velocityDissipation={0.96}
      color={[0.46, 0.46, 0.46]}
      rainbow={!1}
    >
      <div className={"calendar-page-root"}>
        <div ref={r} className={"page calendar-page"}>
          <div className={"app-shell"}>
            <div className={"background-grid"} />
            {jsxRuntime.jsx(qs, {})}
            <SiteHeader
              pathname={e}
              isLoggedIn={t}
              userEmail={n}
              subNavKey={"calendar"}
            />
            <main id={"top"}>
              <section
                className={
                  "included-pricing-section page-heading-section calendar-page-hero"
                }
              >
                {jsxRuntime.jsx(uB, {})}
                <div
                  className={
                    "pricing-intro section-title centered animate-on-scroll word-stagger-container"
                  }
                  style={{
                    animationDelay: "0.1s",
                  }}
                >
                  <p className={"pricing-pill"}>{"Program Calendar"}</p>
                  <h1>
                    <span className={"word-stagger"}>
                      {Qe("Plan live sessions,", "calendar-heading-title-1")}
                    </span>
                    <span className={"pricing-headline-break word-stagger"}>
                      {Qe(
                        "physical workshops, and Q&A.",
                        "calendar-heading-title-2",
                      )}
                    </span>
                  </h1>
                  <p className={"pricing-intro-note"} data-reveal={!0}>
                    {
                      "See the next five weeks of member live sessions and separate in-person workshops, then open the agenda for exact times and registration details."
                    }
                  </p>
                </div>
              </section>
              <section id={"calendar"} className={"calendar-section"}>
                {jsxRuntime.jsx(f5, {
                  windowLabel: i,
                  calendarCells: o,
                  todayDateKey: l,
                  calendarEventsByDate: c,
                  isViewingCurrentWeek: m,
                  onWeekChange: p,
                  onToday: f,
                })}
                <UH items={y} windowLabel={i} />
              </section>
              {jsxRuntime.jsx(dL, {
                isLoggedIn: t,
                currentUser: s,
                onRequestLogin: () => Ot("/calendar#timeline"),
              })}
              {jsxRuntime.jsx(xd, {
                ...b,
              })}
              {jsxRuntime.jsx(hL, {
                defaultName: s?.displayName || "",
                defaultEmail: n,
              })}
              <SiteFooter />
            </main>
          </div>
        </div>
      </div>
    </TN>
  );
}
