import { Fragment, jsx as reactJsx, jsxs as reactJsxs } from "react/jsx-runtime";
import { withSiteUrls } from "./dom-props.js";

export { Fragment };

export function jsx(type, props, key) {
  return reactJsx(type, withSiteUrls(type, props), key);
}

export function jsxs(type, props, key) {
  return reactJsxs(type, withSiteUrls(type, props), key);
}
