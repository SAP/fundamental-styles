# CSS validation

Build before validating:

```sh
yarn build:prod
yarn validate:css
```

Checks compiled Sass, packaged CSS and static `cssSource` exports in `.mjs` files without executing JavaScript. Fails on Lightning CSS errors or warnings, unresolved Sass, missing outputs and inputs changed during validation.

Diagnostics refer to compiled CSS or `cssSource` payload lines. Token scope and browser rendering are not checked; legacy Sass-function coverage is partial.

Reports go to `CSS_EVIDENCE_DIR` or the system temporary directory. The CLI's `--report <new-path>` option selects a new report file.

Tests:

- `yarn test:css:validator`: scanner and CSS module contracts.
- `yarn test:css:compiled`: CSS regressions and module serialization; also included in `yarn test`.

Warnings cannot be suppressed. If valid CSS is unsupported, add a regression, update the pinned `lightningcss` version and regenerate `yarn.lock` with `yarn install`. Rerun the tests, build and validation above.

PR and release CI validate after the production build and upload reports. Publication requires successful checks.
