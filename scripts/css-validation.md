# CSS validation

Run `yarn run validate:css` after `yarn run build:prod`. It validates recursively compiled Sass sources, then packaged CSS and the static `cssSource` values exported by `.mjs` modules. JavaScript modules are parsed without execution.

The checks reject Lightning CSS errors and warnings, unresolved Sass functions/interpolation, missing package outputs, and inputs modified during validation. Source-only SAP wrappers are compiled but require no packaged output. Semantic custom-property scope and browser rendering require separate checks.

CSS diagnostics for Sass entries identify the compiled CSS line, rather than a Sass source line. Embedded module diagnostics identify the line within the `cssSource` payload. Raw Sass produces one diagnostic per affected declaration.

Reports are written to fresh directories under `CSS_EVIDENCE_DIR`, or the operating system's temporary directory. `--report <new-path>` selects a report destination without overwriting an existing file.

- `yarn run test:css:validator`: Node contracts for the scanner and packaged CSS modules.
- `yarn run test:css:workflow`: PR/release gate ordering and failure propagation.
- `yarn run test:css:compiled`: compiled regressions for the fifteen CSS findings and CSS module serialization. These also run in the regular Vitest unit job; Node contracts are excluded from Vitest.

Both workflows run CSS validation immediately after the production build. Release credentials and publication follow successful validation and regression checks. Reports are uploaded only when CSS validation actually ran.
