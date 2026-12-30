# Changelog: website

A release is an annotated tag `v<semver>` with a GitHub Release, and the
version is independent of the App generation (`docs/extending.md`).

## Unreleased

## 0.5.1 — 2026-12-30

### For whoever runs it

- Bun 1.5.0 instead of 1.4.4, which has a published advisory rated high
  (GHSA-p268-p2w7-qr8x, fixed in 1.4.5). The version stands only in
  `app/v2/package.json`; the CI reads it from there. The App does not change.
- The CI runs on Linux only. `.github/workflows/windows.yml` is gone, and so
  is the test that every path checks out on Windows. An Organization that
  wants its App checked on Windows keeps that workflow as its own.

## 0.5.0 — 2026-12-06

The example website becomes the website of a marketing agency with a brand
of its own and photographs, on the design system 3.

### What people see

- **Example is a marketing agency.** New example content in Czech and
  English: brand and identity, creative campaigns, social media and content,
  performance marketing; an about page with the team; three news items; three
  people to talk to.
- **Photographs.** The home page opens with a photograph beside the heading,
  services and news are cards with their picture, a service has its picture
  beside its heading, a news item and the about page have a wide one, and the
  people on the contact page have a circle with their portrait or initials.
  The photographs are free stock photographs from Unsplash under the
  Unsplash License, not MIT (`NOTICE`).
- **A brand of its own.** Example has a logo ("example." with a coral dot)
  and an icon in the browser's tab, headings in Bricolage Grotesque and text
  in DM Sans, coral as the accent, deep green for the band of numbers and the
  buttons, a warm paper background and a peach call to action.
- **Layout.** The numbers stand on the deep band, the highlights are
  numbered in the accent, the header is sticky with the call to action beside
  the menu on a wide screen, and the call to action closes the page.
- **Fixed:** the headings "Přehled služeb" and "Přehled aktualit" ("All our
  services", "All news items") are for screen readers only, as they were
  meant to be; they showed on the services and news pages because their class
  did not exist.

### For whoever takes it

- `"design-system": "github:LazurioTemplates/design-system#v3.1.1"` instead of
  v2.0.0. Nothing changes in a module's own files; an Organization with its
  own design system keeps its dependency.
- New: the website's brand on top of the design system,
  `app/v2/src/styles/brand.css` (fonts and `--ds-*` colours only, with their
  contrast tested) and the fonts in `app/v2/src/fonts/`. An adopted module
  with its own design system empties `brand.css` after the merge, so that its
  design system's brand shows; one without keeps it or puts its own colours
  there (`docs/adoption.md`, step 7).
- New, optional: `logo` and `icon` in `site.yaml`; without them the header
  shows the design system's logo symbol with the name, as before.
- New, optional: a person's `photo` in `contacts.yaml`. A page's `image` with
  a hero now stands beside the hero heading; without a hero it is a wide
  picture below the title. Existing content builds as it is.
- The example content in `data/v2/` is new, with new file names. When an
  adopted module with its own content merges this release, the merge adds
  Example's new services, news and photographs to its `data/v2/`: delete them
  before the pull request (`git diff --name-only --diff-filter=A HEAD^1 HEAD
  -- data/v2` lists them) and keep the module's own content, as
  `docs/extending.md` says. `bun run check` then passes as before.
- The link preview of the example is `media/share.jpg` instead of
  `media/share.png` (`docs/adoption.md`, step 7).
- An adopted module never keeps Example's photographs: they show real people
  as an invented company's staff (`docs/adoption.md`, step 7).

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
