import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { breakpoint } from "design-system/tokens";
import { app } from "./support";

// The website's look comes from the design system's package: its styles,
// components and tokens. The website's own stylesheet only lays the pages out,
// with the design system's tokens (`--ds-*`): no colour is written in it or in
// a component, and no px value outside the one block of the website's own
// geometry and the media queries at the design system's breakpoints.
const css = readFileSync(join(app, "src/styles/site.css"), "utf8");
const components = readdirSync(join(app, "src/components"))
  .filter((name) => name.endsWith(".astro"))
  .map((name) => ({ name, text: readFileSync(join(app, "src/components", name), "utf8") }));
const COLOUR = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|color)\(/i;

// The brand (src/styles/brand.css) is the one place of literal colours: it
// declares fonts and sets the design system's custom properties, nothing else.
const brand = readFileSync(join(app, "src/styles/brand.css"), "utf8").replace(
  /\/\*[\s\S]*?\*\//g,
  "",
);

describe("styles", () => {
  test("the brand only declares fonts and sets the design system's properties", () => {
    const selectors = [...brand.matchAll(/^([^\s{}][^{}]*)\{/gm)].map(([, selector]) =>
      (selector ?? "").trim().replace(/\s+/g, " "),
    );
    for (const selector of selectors) {
      expect(
        [
          "@font-face",
          ":root",
          ':root, [data-theme="light"]',
          '[data-theme="dark"]',
          "@media (prefers-color-scheme: dark)",
          ':root:not([data-theme="light"])',
        ],
        selector,
      ).toContain(selector);
    }
    const faces = [...brand.matchAll(/@font-face\s*\{([^}]*)\}/g)].map(([, body]) => body ?? "");
    const rules = brand.replace(/@font-face\s*\{[^}]*\}/g, "");
    for (const [, property] of rules.matchAll(/^\s*([a-z-]+)\s*:/gm)) {
      expect(property, property).toStartWith("--ds-");
    }
    for (const face of faces) {
      for (const [, url] of face.matchAll(/url\("([^"]+)"\)/g)) {
        expect(url, url).toMatch(/^\.\.\/fonts\/[a-z0-9-]+\.woff2$/);
      }
    }
  });

  test("no literal colour in the stylesheet or a component", () => {
    const code = css.replace(/\/\*[\s\S]*?\*\//g, "");
    expect(code).not.toMatch(COLOUR);
    for (const { name, text } of components) {
      expect(text, name).not.toMatch(COLOUR);
      expect(text, name).not.toMatch(/\sstyle=/);
    }
  });

  test("only the design system's tokens as custom properties, besides the website's own", () => {
    const code = css.replace(/\/\*[\s\S]*?\*\//g, "");
    for (const [, name] of code.matchAll(/var\(--([a-z0-9-]+)/g)) {
      expect(name?.startsWith("ds-") || name?.startsWith("site-"), name).toBe(true);
    }
  });

  test("px only in the website's geometry block and the breakpoints", () => {
    const code = css.replace(/\/\*[\s\S]*?\*\//g, "");
    const [geometry, ...rest] = code.split(/\n}\n/);
    expect(geometry).toContain("--site-");
    const breakpoints = Object.values(breakpoint);
    for (const line of rest.join("\n}\n").split("\n")) {
      for (const [px] of line.matchAll(/\b\d+(?:\.\d+)?px\b/g)) {
        expect(line.trim().startsWith("@media"), line).toBe(true);
        expect(breakpoints as readonly string[], line).toContain(px);
      }
    }
  });
});
