import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { contrast, MINIMUM } from "design-system";
import { type ColorRole, color, type Theme } from "design-system/tokens";
import { app } from "./support";

// The website takes its colours from the design system's package. Whatever
// design system the module depends on (the template's or the Organization's
// own), every pair of colour roles the website draws must reach WCAG 2.2 AA
// in both themes: 4.5:1 for text, 3:1 for the boundaries of controls and for
// focus. A design system whose palette fails here does not fit the website
// as it is.
const text: [ColorRole, ColorRole][] = [
  ["ink", "bg"],
  ["ink", "surface"],
  ["ink", "surface-muted"],
  ["ink", "surface-selected"],
  ["ink-muted", "bg"],
  ["ink-muted", "surface"],
  ["ink-muted", "surface-muted"],
  ["on-action", "action"],
  ["on-action", "action-hover"],
  // The facts on the deep band, the eyebrow and the call to action.
  ["band-ink", "band"],
  ["band-ink-muted", "band"],
  ["accent-strong", "accent-soft"],
  ["ink", "accent-soft"],
  // The numbers of the highlights.
  ["accent-strong", "bg"],
];
const graphic: [ColorRole, ColorRole][] = [
  ["line-strong", "surface"],
  ["focus", "bg"],
  ["focus", "surface"],
  ["focus", "surface-muted"],
  ["action", "bg"],
  ["action", "surface"],
  ["ink", "bg"],
  ["accent", "accent-soft"],
];

// The website's brand (src/styles/brand.css) may set colour roles over the
// design system's, for light in `:root, [data-theme="light"]` and for dark in
// `[data-theme="dark"]` (repeated for a device in dark mode); the pairs are
// checked with the colours the website really draws.
const brand = readFileSync(join(app, "src/styles/brand.css"), "utf8").replace(
  /\/\*[\s\S]*?\*\//g,
  "",
);
const block = (selector: string) => {
  const start = brand.indexOf(`${selector} {`);
  return start < 0 ? "" : brand.slice(start, brand.indexOf("}", start));
};
const roles = (text: string) =>
  Object.fromEntries(
    [...text.matchAll(/--ds-color-([a-z-]+):\s*([^;]+);/g)].map(([, role, value]) => [
      role,
      (value ?? "").trim(),
    ]),
  ) as Partial<Record<ColorRole, string>>;
const brandRoles: Record<Theme, Partial<Record<ColorRole, string>>> = {
  light: roles(block(':root,\n[data-theme="light"]')),
  dark: roles(block('[data-theme="dark"]')),
};
const drawn = (theme: Theme) => ({ ...color[theme], ...brandRoles[theme] });

describe("the website's brand", () => {
  test("sets colour roles as colours the design system knows, and dark the same both ways", () => {
    for (const theme of ["light", "dark"] as Theme[]) {
      for (const [role, value] of Object.entries(brandRoles[theme])) {
        expect(Object.keys(color[theme]), role).toContain(role);
        expect(value, role).toMatch(/^#[0-9a-f]{6}$/);
      }
    }
    expect(roles(block(':root:not([data-theme="light"])'))).toEqual(brandRoles.dark);
  });
});

describe("contrast of the pairs the website uses (WCAG AA)", () => {
  for (const theme of Object.keys(color) as Theme[]) {
    for (const [pairs, minimum] of [
      [text, MINIMUM.text],
      [graphic, MINIMUM.graphic],
    ] as const) {
      for (const [fg, bg] of pairs) {
        test(`${theme}: ${fg} on ${bg} is at least ${minimum}:1`, () => {
          const colors = drawn(theme);
          expect(contrast(colors[fg], colors[bg])).toBeGreaterThanOrEqual(minimum);
        });
      }
    }
  }

  test("the design system has a light and a dark theme with the same roles", () => {
    expect(Object.keys(color).sort()).toEqual(["dark", "light"]);
    expect(Object.keys(color.dark).sort()).toEqual(Object.keys(color.light).sort());
  });
});
