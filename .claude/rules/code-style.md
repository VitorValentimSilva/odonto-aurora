# Code style

- Everything technical is in English: code, comments, docs, test titles, CI names, commit messages.
  Only the site content in `src/config/content/` is bilingual (pt + en).
- Formatting is Prettier (`.prettierrc.json`), which also sorts imports (`@ianvs/prettier-plugin-sort-imports`) and
  Tailwind classes (`prettier-plugin-tailwindcss`, also inside `cn()` / `cva()`). Don't sort by hand.
- npm `overrides` in `package.json` only silence ESLint 10 peer warnings from plugins bundled by `eslint-config-next`;
  remove them once Next ships plugins that support ESLint 10.

## Comments (Better Comments tags)

Always a space after the marker, and the same tag on every line of a multi-line comment:

- `// *` normal explanation (the default).
- `// !` important warning or hard constraint (CSP, LCP, "keep in sync with…").
- `// ?` the _why_ behind something non-obvious, or a workaround.
- `// TODO` pending work.

Block/JSX/CSS: `/* * … */`, `{/* * … */}`. JSDoc (`/** … */`) stays plain JSDoc. Never tag directives
(`// eslint-disable…`, `// @ts-expect-error`) or commented-out code. Write short, correct English that matches what
the code actually does.
