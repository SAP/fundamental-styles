# Reviewed legacy semantic baseline

This policy retains pre-existing diagnostics as visible debt. Passing means that no blocking or new diagnostic was found; it does not approve legacy rendering or fix the retained issues.

- `legacy-baseline.json` and `legacy-dispositions.json` are byte-exact copies approved by `.claude/pipeline/06-architect-semantic-disposition.md`. Do not regenerate them from a failing run or format the pinned baseline.
- `legacy-provenance.json` records the approved source report, exact theme files and installed normalization versions. The loader pins the baseline and provenance hashes. Changes require an explicit reviewed disposition.
- Each source match requires its file, selector branch, diagnostic/reference edge, theme/context and declaration property/value/own-condition fingerprint. Import-closure conditions remain a separate context. Alias errors use the defining declaration.
- Packaged matches compile the paired current source, verify its approved fingerprint, and compare actual declarations against the installed production Autoprefixer/CleanCSS/cssnano transformations. Extra selector branches, changed declarations and unknown theme files remain blocking.
- The exact generated timepicker `-webkit-transform` is paired with the accepted `transform: translate(-50%) rotate(var(--deg))` source declaration. It retains the existing runtime-input contract, separate from legacy debt. Value, source, selector, file, condition and priority changes block.
- Strict parse/warning, literal Sass, imports, cycles, roots, missing outputs and input mutation cannot become legacy. Reports retain raw declaration detail, classification, source proof and separate blocking/legacy/runtime counts.

Run `yarn run test:css:validator` for focused guards and `yarn run validate:css` for sequential complete source and artifact validation. Both write fresh external evidence when `CSS_EVIDENCE_DIR` is set.
