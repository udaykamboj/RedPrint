import React from "react";
import { I as Icon } from "../recovered/FooterEngravedTerrain-DzLRD0X5.js";
import * as jsxRuntime from "@site/jsx-runtime";
import {
  $source_$l as primaryNavLinks,
  $source_Bq as Bq,
  $source_Hq as AccountNav,
  $source_Mq as BrandWordmark,
  $source_Ot as Ot,
  $source_Pi as useAccount,
  $source_Pq as AnimatedNavLabel,
  $source_Vq as ChatNav,
  $source_bs as ShineButton,
  $source_e1 as e1,
  $source_ll as hasActiveSubscription,
  $source_or as subNavByPage,
  $source_ui as getSubNavKey,
  $source_vs as isSaleActive,
  $source_zl as isNavLinkActive,
} from "../recovered/site.jsx";
export default function SiteHeader({
  pathname = "/",
  isLoggedIn = false,
  userEmail = "",
  subNavKey = "",
  subNavEdit = null,
  subNavCreate = false,
}) {
  const account = useAccount(),
    [locationHash, setLocationHash] = React.useState(
      () => (typeof window < "u" && window.location.hash) || "",
    ),
    [isBrandActive, setIsBrandActive] = React.useState(false),
    [isMenuOpen, setIsMenuOpen] = React.useState(false),
    [hasMountedMenu, setHasMountedMenu] = React.useState(false),
    closeMenuTimer = React.useRef(0),
    activeSubNavKey = subNavKey || getSubNavKey(pathname),
    subNavLinks = subNavByPage[activeSubNavKey] || [],
    createKind =
      subNavCreate === true
        ? "course"
        : ["tutorial", "template", "livestream"].includes(subNavCreate)
          ? subNavCreate
          : "",
    contentKind = subNavEdit?.contentKind || createKind || "course",
    hasSubscription = hasActiveSubscription(
      account.subscriptionStatus,
      account.currentUser?.claims,
    ),
    isSubscriptionLoading = account.isLoggedIn && !account.subscriptionReady;
  React.useEffect(() => {
    if (typeof window > "u") return;
    const A = () => setLocationHash(window.location.hash || "");
    A();
    window.addEventListener("hashchange", A);
    window.addEventListener("popstate", A);
    return () => {
      window.removeEventListener("hashchange", A);
      window.removeEventListener("popstate", A);
    };
  }, [pathname]);
  const closeMenu = React.useCallback(() => {
      setIsMenuOpen(false);
      clearTimeout(closeMenuTimer.current);
      closeMenuTimer.current = setTimeout(() => setHasMountedMenu(false), 200);
    }, []),
    toggleMenu = React.useCallback(() => {
      if (isMenuOpen) {
        closeMenu();
        return;
      }
      clearTimeout(closeMenuTimer.current);
      setHasMountedMenu(true);
      setIsMenuOpen(true);
    }, [closeMenu, isMenuOpen]);
  React.useEffect(() => () => clearTimeout(closeMenuTimer.current), []);
  React.useEffect(() => {
    closeMenu();
  }, [closeMenu, pathname, locationHash]);
  React.useEffect(() => {
    if (typeof window > "u") return;
    const A = window.matchMedia("(min-width: 1280px)"),
      I = () => {
        A.matches && closeMenu();
      };
    I();
    A.addEventListener?.("change", I);
    return () => A.removeEventListener?.("change", I);
  }, [closeMenu]);
  React.useEffect(() => {
    if (!isMenuOpen || typeof window > "u") return;
    const A = (N) => {
        N.key === "Escape" && closeMenu();
      },
      I = document.body.style.overflow,
      P = document.body.style.paddingRight,
      j = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
    document.body.style.overflow = "hidden";
    j > 0 && (document.body.style.paddingRight = `${j}px`);
    window.addEventListener("keydown", A);
    return () => {
      document.body.style.overflow = I;
      document.body.style.paddingRight = P;
      window.removeEventListener("keydown", A);
    };
  }, [closeMenu, isMenuOpen]);
  return (
    <header className={`site-header${isMenuOpen ? " is-mobile-nav-open" : ""}`}>
      <nav className="top-nav">
        <div className="header-brand-group">
          <a
            href="/"
            className="brand rp-brand"
            aria-label="Red Print Press home"
            onMouseEnter={() => setIsBrandActive(true)}
            onMouseLeave={() => setIsBrandActive(false)}
            onFocus={() => setIsBrandActive(true)}
            onBlur={() => setIsBrandActive(false)}
          >
            <span className="brand-mark" aria-hidden="true">
              <img src="/redprint-icon.svg" alt="" />
            </span>
            <BrandWordmark text="redprint" active={isBrandActive} />
          </a>
          {isSaleActive() && (
            <a
              className="header-sale-label"
              href="/pricing"
              aria-label="Black Friday pricing"
            >
              {"Black Friday"}
            </a>
          )}
        </div>
        <div className="nav-links">
          {primaryNavLinks.map((A) => (
            <a
              key={`main-nav-${A.href}`}
              href={A.href}
              data-nav-tier={A.tier}
              className={
                isNavLinkActive(pathname, locationHash, A.href)
                  ? "is-active"
                  : ""
              }
              aria-current={
                isNavLinkActive(pathname, locationHash, A.href)
                  ? "page"
                  : undefined
              }
            >
              {A.label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          {jsxRuntime.jsxs(ShineButton, {
            size: "sm",
            radius: 7,
            lineColor: "#ffffff",
            baseColor: "#675353",
            intensity: 1.15,
            shineSize: 10,
            shineFade: 42,
            thickness: 0.9,
            speed: 0.3,
            proximity: 180,
            autoAnimate: true,
            className: `nav-cta site-header-menu-toggle${isMenuOpen ? " is-open" : ""}`,
            "aria-expanded": isMenuOpen,
            "aria-controls": "site-mobile-nav",
            "aria-label": isMenuOpen ? "Close menu" : "Open menu",
            onClick: toggleMenu,
            children: [
              <span aria-hidden="true" />,
              <span aria-hidden="true" />,
              <span aria-hidden="true" />,
            ],
          })}
          {isLoggedIn ? (
            <AccountNav
              pathname={pathname}
              isLoggedIn={isLoggedIn}
              userEmail={userEmail}
            />
          ) : (
            jsxRuntime.jsx(ShineButton, {
              size: "sm",
              radius: 7,
              lineColor: "#ffffff",
              baseColor: "#675353",
              intensity: 1.15,
              shineSize: 10,
              shineFade: 42,
              thickness: 0.9,
              speed: 0.3,
              proximity: 180,
              autoAnimate: true,
              className: "nav-cta nav-cta-login",
              onClick: () => Ot(pathname || "/"),
              children: "Login",
            })
          )}
          {hasSubscription || !isLoggedIn ? (
            <ChatNav
              pathname={pathname}
              isLoggedIn={isLoggedIn}
              onRequestLogin={() => Ot(pathname || "/")}
            />
          ) : isSubscriptionLoading ? (
            <span className="nav-cta nav-cta-disabled" aria-live="polite">
              {"Checking"}
            </span>
          ) : (
            <a href="/pricing" className="nav-cta">
              {"Upgrade"}
            </a>
          )}
        </div>
      </nav>
      {hasMountedMenu ? (
        <div
          className={`site-mobile-nav${isMenuOpen ? " is-open" : " is-closing"}`}
          id="site-mobile-nav"
        >
          <button
            type="button"
            className="site-mobile-nav-backdrop"
            aria-label="Close menu"
            onClick={closeMenu}
          />
          <div
            className="site-mobile-nav-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className="site-mobile-nav-group">
              <p
                className="site-mobile-nav-label"
                style={{
                  "--nav-item-index": 0,
                }}
              >
                {"Browse"}
              </p>
              {primaryNavLinks.map((A, I) => (
                <a
                  key={`mobile-main-nav-${A.href}`}
                  href={A.href}
                  data-nav-tier={A.tier}
                  className={
                    isNavLinkActive(pathname, locationHash, A.href)
                      ? "is-active"
                      : ""
                  }
                  aria-current={
                    isNavLinkActive(pathname, locationHash, A.href)
                      ? "page"
                      : undefined
                  }
                  style={{
                    "--nav-item-index": I + 1,
                  }}
                  onClick={closeMenu}
                >
                  <span className="site-mobile-nav-item-label">{A.label}</span>
                  <span
                    className="site-mobile-nav-item-arrow"
                    aria-hidden="true"
                  >
                    {jsxRuntime.jsx(Icon, {
                      icon: "solar:alt-arrow-right-linear",
                      width: 14,
                      height: 14,
                    })}
                  </span>
                </a>
              ))}
            </div>
            {subNavLinks.length > 0 ? (
              <div className="site-mobile-nav-group site-mobile-nav-page-group">
                <p
                  className="site-mobile-nav-label"
                  style={{
                    "--nav-item-index": primaryNavLinks.length + 1,
                  }}
                >
                  {"On this page"}
                </p>
                {subNavLinks.map((A, I) => (
                  <a
                    key={`mobile-sub-nav-${A.href}`}
                    href={A.href}
                    className={
                      e1(pathname, locationHash, A.href) ? "is-active" : ""
                    }
                    style={{
                      "--nav-item-index": primaryNavLinks.length + 2 + I,
                    }}
                    onClick={closeMenu}
                  >
                    <span className="site-mobile-nav-item-label">
                      {A.label}
                    </span>
                    <span
                      className="site-mobile-nav-item-arrow"
                      aria-hidden="true"
                    >
                      {jsxRuntime.jsx(Icon, {
                        icon: "solar:alt-arrow-right-linear",
                        width: 14,
                        height: 14,
                      })}
                    </span>
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
      {subNavLinks.length > 0 && (
        <nav
          key={`sub-nav-${activeSubNavKey}`}
          className="sub-nav"
          aria-label="Page sections"
        >
          <div className="sub-nav-inner">
            <div className="sub-nav-links">
              {subNavLinks.map((A, I) => (
                <a
                  key={`sub-nav-${activeSubNavKey}-${A.href}`}
                  href={A.href}
                  className={
                    e1(pathname, locationHash, A.href) ? "is-active" : ""
                  }
                  style={{
                    "--sub-nav-item-index": I,
                  }}
                  aria-label={A.label}
                  title={A.label}
                >
                  <span className="sub-nav-arrow" aria-hidden="true">
                    {jsxRuntime.jsx(Icon, {
                      icon: "solar:alt-arrow-right-linear",
                      width: 12,
                      height: 12,
                    })}
                  </span>
                  <AnimatedNavLabel
                    text={A.label}
                    animationKey={`${activeSubNavKey}-${pathname}-${A.href}`}
                  />
                </a>
              ))}
            </div>
            {createKind ||
            subNavEdit?.course ||
            subNavEdit?.template ||
            subNavEdit?.event ? (
              <Bq
                showCreate={!!createKind}
                contentKind={contentKind}
                course={subNavEdit?.course}
                section={subNavEdit?.section}
                template={subNavEdit?.template}
                event={subNavEdit?.event}
              />
            ) : null}
          </div>
        </nav>
      )}
    </header>
  );
}
