# public-docs

Public developer documentation for Velix — [docs.tryvelix.com](https://docs.tryvelix.com).

Covers the two ways to integrate with Velix programmatically:

- **Data API** — a versioned REST API for system-to-system sync (ERP, data
  warehouse, customer portal), authenticated with an organization API key.
- **MCP server** — an OAuth 2.1 endpoint that lets an AI agent work inside a
  Velix tenant under the connecting user's own permissions.

## Stack

Static HTML and CSS. No build step, no dependencies, no framework.

The site is a single page of reference content, so a generator would add a
toolchain without earning anything. Open `index.html` in a browser and you are
looking at production. Deploy by serving the directory.

If this grows to multiple pages, the natural next step is a static site
generator — the markup and stylesheets port over unchanged, since all layout
lives in classes rather than inline styles.

## Layout

```
index.html                 the documentation page
assets/css/tokens.css      design-system tokens — VENDORED, do not hand-edit
assets/css/ui-kit.css      Velix component classes (.vx-*) used by the page
assets/css/docs.css        page layout
assets/js/copy-field.js    CopyField click-to-copy behaviour
```

Stylesheets must load in that order: `docs.css` and `ui-kit.css` both read
custom properties declared in `tokens.css`.

## Local preview

Any static file server works. Nothing to install or compile:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## Design source

The page implements the **Velix Docs** design from Claude Design
(`Velix Docs.dc.html`), built on the Velix design system.

Two things follow from that:

**`assets/css/tokens.css` is vendored.** It is the design system's colour and
type foundation, copied verbatim. When tokens change, re-vendor the whole file
rather than editing values here, so the diff stays reviewable. The
only local change is that the Google Fonts `@import` was removed in favour of
`<link>` tags in `index.html` — a CSS `@import` blocks rendering until it
resolves, whereas the link tags download in parallel.

**`assets/css/ui-kit.css` is a subset.** It carries the `.vx-*` classes for the
four components this page renders (Button/ButtonLink, Badge, Alert, CopyField),
with values copied from the design system's UI kit. Adding another component to
the page means copying its block across from the design system rather than
writing a new one.

`VelixLogo` and `CopyField` are React components upstream; here they are inline
SVG and a `<button>` plus a small script, rendering the same markup and classes.

### Where the implementation departs from the prototype

The prototype carried its layout in `style` / `style-hover` attributes, which is
how the design medium works. Those are translated into classes in `docs.css` at
the same values — verified declaration by declaration, with all eight code
blocks and all body copy byte-identical to the design.

Three deliberate additions, none of which change desktop rendering:

- **Responsive rules.** The design is specified at desktop width only. Below the
  design system's `lg` breakpoint the two-column shell would overflow
  horizontally, so the sidebar stacks above the content and wide reference
  tables scroll inside their own container. Above 1024px, nothing changes.
- **Heading hierarchy.** The design uses `h4`/`h5` for their type sizes, which
  skips heading levels. The markup uses the correct level with the design
  system's `.h4` / `.h5` utility classes, so the outline is sequential and the
  type is unchanged.
- **Callout semantics.** The design system's `Alert` sets `role="alert"`, an
  assertive live region. These two callouts are static page content, not
  announcements, so they are `<aside>` elements carrying the same visual
  classes.

## Content ownership

The reference content is grounded in the behaviour of the Velix platform it
documents. When the Data API or the MCP server changes in a way an integrator
can see — an endpoint, a parameter, an error code, a rate limit, a tool domain,
a confirmation gate — update this page in the same change.

The current API version documented here is `2026-07-17`.

## Voice

Follow the Velix design system's content rules:

- Sentence case everywhere.
- Plain, practical, operational tone — it reads like a tool built by people who
  have done the job.
- No emoji.
- Platform language, not tenant language: "certain carriers", not named
  customers.
