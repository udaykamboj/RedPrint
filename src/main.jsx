import { appPath } from "@site/paths";
import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import {
  RouteLoading,
  SiteErrorBoundary,
  SiteErrorPage,
} from "./recovered/runtime.js";
import "./styles/base.css";
import "./styles/red-accent.css";
import "./styles/press.css";

const App = lazy(() =>
  appPath() === "/slack"
    ? import("./pages/SlackPage.jsx")
    : import("./App.jsx"),
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SiteErrorBoundary fallback={(props) => <SiteErrorPage {...props} />}>
      <Suspense fallback={<RouteLoading />}>
        <App />
      </Suspense>
    </SiteErrorBoundary>
  </StrictMode>,
);
