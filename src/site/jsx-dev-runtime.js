import { Fragment, jsxDEV as reactJsxDEV } from "react/jsx-dev-runtime";
import { withSiteUrls } from "./dom-props.js";

export { Fragment };

export function jsxDEV(type, props, ...args) {
  return reactJsxDEV(type, withSiteUrls(type, props), ...args);
}
