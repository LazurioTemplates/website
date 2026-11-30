# Changelog: website

A release is an annotated tag `v<semver>` with a GitHub Release, and the
version is independent of the App generation (`docs/extending.md`).

## Unreleased

## 0.4.0 — 2026-11-30

### For whoever runs it

- The stack profile release `content@2027.04`: `@lazurio/module-kit` v0.7.0
  instead of v0.6.0, without the new DEV frame: Astro renders its pages
  without Vite's `transformIndexHtml`, which the frame's plugin needs.
  Nothing people see changes, and nothing in an adopted copy's own files;
  take it by merging the tag.

## 0.3.0 — 2026-11-24

### For whoever runs it

- The stack profile release `content@2027.02`: `@lazurio/module-kit` v0.6.0
  instead of v0.4.0. Nothing people see changes, and nothing in an adopted
  copy's own files; take it by merging the tag.

## 0.2.0 — 2026-11-18

On the stack profile `content@2026.12`, and ready as an Application of an
Organization (Lazurio decision 0249, Module Standard `MS-19`): a read-only App
whose content changes only in the Module.

### For whoever runs it

- `@lazurio/module-kit` v0.4.0 (profile release `2026.12`); nothing else
  changes. `lazurio module readiness` reports `ready-for-live` with the host
  condition `static-app`: it becomes an Application once the application host
  serves static Applications.

## 0.1.0 — 2026-11-09

The first release of the company website template of the Marketplace of
Lazurio: App generation `app/v2` on the stack profile `content@2026.11`
(Bun 1.4.4, Astro 7.4.5, TypeScript 6.0.3, Biome 2.6.4, every version exact).

### Added

- The website of Example, an invented company, in Czech and in English: a home
  page with a headline, numbers, highlights, services and news; a services
  page with four services and their pages; an about page; news with three
  items; a contact page; and a privacy page in the footer.
- Two languages: the interface words in `app/v2/src/lib/texts.ts` and the
  content in `data/v2/cs/` and `data/v2/en/`; `data/v2/language.yaml` chooses
  one for the whole website, Czech by default. Lazurio passes no language to a
  module's App, so an adoption sets the file to the Organization's language.
- The content in `data/v2/<language>/` (Markdown and YAML) with Zod schemas
  in Astro content collections and rules of the whole website (one home page,
  one page per list, unique addresses, links that lead somewhere, dated news,
  images with alternative text, a locale of the website's language).
  `bun run validate:data` checks the same schemas and rules in both languages
  without Astro and is part of `bun run check`.
- Search engines and link previews: titles, descriptions, canonical
  addresses, Open Graph and Twitter cards, `sitemap.xml`, `robots.txt`
  (indexing off until `indexing: true`) and schema.org data of the
  Organization.
- Accessibility and speed: landmarks, a skip link, a keyboard menu that
  works without JavaScript, alternative texts, WCAG AA contrast in both
  themes, static pages, under 1 kB of JavaScript per page and WebP images in
  several sizes.
- The look of `LazurioTemplates/design-system` v2.0.0 as a package: the
  dependency `"design-system": "github:LazurioTemplates/design-system#v2.0.0"`,
  locked in `bun.lock`. The website imports its styles and fonts
  (`design-system/styles.css`), its components (`Button`, `Card`, `Nav`,
  `Breadcrumbs`, `Logo`) and tokens by the package name and keeps no copy; an
  Organization's own design system is a change of that dependency.
- Skills for agents in `.agents/skills/` and `.claude/skills/`: `edit-page`,
  `write-news` and `change-contacts`, each ending with a check in the browser.
- `docs/adoption.md`, `docs/extending.md`, `docs/publishing.md` and
  `data/v2/README.md`; five screens for the Marketplace card in each language,
  `docs/screenshots/cs/` and `docs/screenshots/en/`.
- Tests: the start and build contracts of the Lazurio Module Standard, the
  content contract on a stable fixture (`app/v2/tests/fixtures/content/`), the
  site model, the build of each kept language with exactly the published pages
  and their SEO, accessibility and words of one language, drafts and empty
  lists, contrast, styles from tokens only, the design system package, paths
  that check out on Windows, the skills and the module's files. The template's
  own contract and an adoption in each language (`app/v2/tests/template/`)
  skip in an adopted module. CI runs `bun run check` on Linux for every pull
  request and on Windows for pull requests that change the App, the content
  or a workflow.
- `bun run build` stops on the same content rules as `validate:data` in the
  language it builds, the alternative text of every image included. Images
  and links are read from the hast that Astro's Markdown processor, Sätteri
  0.10.5, renders (`app/v2/src/content/markdown.ts`), so references, their
  definitions on the next line and HTML in the text count too; Astro's
  processor is configured with the same features.

### For adopted modules

Nothing yet: this is the first release.
