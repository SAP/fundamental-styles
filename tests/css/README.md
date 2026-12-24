# CSS browser preparation

This stage 1 harness serves the existing built Storybook on 127.0.0.1:6007. It checks fixture preparation, stylesheet/font loading, native pointer-active observation, pseudo-elements, and CSP controls. It does not implement or accept F01–F15 regressions. Fixture failures are setup failures, not component RED.

The runner is pinned to Playwright 1.62.1 and the static server to http-server 14.1.1. Install the matching Chromium, Firefox and WebKit binaries with the installed Yarn runner when needed. A developer listener is not used by the CI configuration.

Build the test Storybook with `yarn run storybook:css`. Its explicit CSS_VALIDATION flag disables Storybook's inspection overlay and the accessibility add-on's optional vision decorator. The latter inserts an SVG with a serialized style attribute during bootstrap. Accessibility hooks, component styles, themes, routes and loaders remain in place. The normal Storybook commands retain their existing feature defaults. In a restricted local environment, `NX_DAEMON=false NX_ISOLATE_PLUGINS=false` avoids Nx daemon socket startup.

The server enforces `style-src-attr 'none'`. It authorizes same-origin stylesheet resources, built iframe style hashes, the source-pinned tile decorator's 2rem demonstration gap, Fiori/Horizon theme hashes, and the exact empty rule `body {}` inserted by Playwright 1.62.1's WebKit screenshot synchronization. The server checks that pinned version and operation before authorizing its hash. Vite theme modules embed asset URLs using import.meta.url, so hash preparation resolves those URLs to the actual HTTP origin. No unsafe-inline, unsafe-hashes, arbitrary consumer CSS replay or production stylesheet-loader patch is used. Screenshots preserve the caret. Violation assertions run after screenshots and settled rendering.

## Run identity and commands

Before **each** discovery or execution, allocate a fresh external owner/run directory with creation that fails if it already exists, record the source/test/build identity, and set `CSS_EVIDENCE_DIR` to that directory. Never point the variable at accepted evidence. The JSON reporter and failure artifacts are written there. Keep stdout, the exit code and the build/index hashes alongside the report.

```sh
yarn playwright test --config playwright.css.config.ts --project chromium --project firefox --project webkit --grep css-validation --list
yarn playwright test --config playwright.css.config.ts --project chromium --project firefox --project webkit --grep css-validation
```

The stage 1 selection is **34 per engine, 102 total**: eight theme bootstraps, an isolated blocked-attribute/CSSOM control, native active/pseudo-element observation and 24 fixture preparation checks. Stages 3/6 must establish their own frozen regression counts and CI execution contract. No workflows are changed here; local discovery is not hosted CI evidence.

## Fixture inventory and boundaries

`fixtures.json` records actual IDs/export names from the built index, source examples, finding mappings and baseline example hashes. Every navigation verifies that the current index still maps the ID to that source and export. The initial index contains 974 entries; the stage handoff retains its SHA-256. Update the inventory from a freshly built index if example sources change.

Message-view and list-message-view examples are in the Message Popover stories. They do not require invented standalone routes or markup. Fourteen original examples serialize style attributes, including the timepicker's runtime --deg values. Their explicit test-owned counterparts are under fixtures/. The inventory records original and prepared source paths and SHA-256 values separately. The test-only Vite adapter substitutes only those exact raw example imports, preserving story routes, component imports and decorators. It rejects stale hashes and publishes css-harness/mapping.json with the build.

The owned fixtures.css preserves the original fixed dimensions, images and offsets. Root-scoped selectors preserve their previous inline precedence without changing component selectors. Asset paths resolve to the same original resources. The clock script applies the 61 enumerated values from clock-inputs.json with named setProperty('--deg', value) writes when the fixture is inserted. It does not parse or replay arbitrary style strings. Preparation checks assert these inputs, 24 distinct clock-label positions, image loading, descendant geometry, container styles and interaction targets. Source HTML and public docs remain unchanged; these assertions prepare fixtures and do not establish any F01–F15 fix.

The current preparation scope is cozy/LTR and eight direct Fiori/Horizon themes. The server identifies the compiled set/media-wrapper modules too, but light/dark media branches, compact/RTL, complete variant/state matrices and per-finding expected values remain for the approved contract/regression stages. The Vitest exclusion is limited to `tests/css/**` in both normal and accessibility discovery modes.

See `.claude/pipeline/01-loom-harness-repair-01.md` for current repair receipts; the original handoff remains immutable. ARCHITECT must verify and record preparation acceptance before a separately authorized stage 2 begins. Do not proceed on file presence alone.
