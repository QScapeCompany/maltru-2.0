# AGENTS.md — frontend-develop

## Commands

| Command | Action |
|---------|--------|
| `npm run dev` | Dev build + watch + BrowserSync on `localhost:3000` |
| `npm run gulp` | Production build (`NODE_ENV=production`) |
| `npm run gulp-build` | Dev build only (`NODE_ENV=development`) |
| `npm run lint` | ESLint on `src/` (flat config, `eslint.config.js`) |
| `npm run lint:fix` | ESLint + auto-fix |

`npm test` is a placeholder — there is no test framework.

Run **lint** before committing. Prettier is enforced via `eslint-plugin-prettier` (warn level).

## Build system (Gulp)

- **Entrypoints**: `src/js/main.js` (Webpack), `src/scss/main.scss` (Sass+Tailwind+PostCSS), `src/pages/**/*.html` (file-include)
- **Output**: `dist/` (gitignored)
- **Modules**: `src/modules/<name>/` — each can have `.html`, `.scss`, `.js`; copied/compiled to `dist/modules/`
- **Reused code**: `src/reused-js/` and `src/reused-scss/` — imported by modules or main
- **HTML includes**: use `@@` prefix, e.g. `@@include('partials/header.html')`
- **Webpack**: mode `"none"` (no minification), resolves `src/modules` and `src/reused-js`
- **Vue 3**: loaded via global build (`vue/dist/vue.global.js`), not bundler mode

## Linting & formatting

- ESLint flat config (`eslint.config.js`) with `@eslint/js`, `eslint-plugin-html`, `eslint-plugin-prettier`
- Prettier config: `src/.prettierrc` — `tabWidth: 2`, `useTabs: false`, plugin `prettier-plugin-tailwindcss` (orders Tailwind classes)
- Key rules: `no-unused-vars: error`, `no-console: warn` (only `console.warn`/`console.error` allowed)

## Tailwind

- Config: `tailwind.config.js` (CommonJS, despite project `"type": "module"`)
- Breakpoints: all `max-width` (desktop-first): `2xl: 1535px`, `xl: 1440px`, `2lg: 1100px`, `lg: 992px`, `md: 744px`, `sm: 530px`
- Custom colors and fonts (`MainFont`, `BoldFont`) — defined in Tailwind config, not CSS

## Project structure

- **Pages**: `src/pages/<page-name>/` — one folder per route (23 pages)
- **Page routing**: JS switches on `document.body.classList.contains('main__body')` etc. in `src/js/main.js`
- **BEM naming**: `block__element--modifier` (kebab-case for files/folders)
- **Naming conventions**: folders/files in kebab-case, JS globals/functions in camelCase

## ESLint globals

The flat config registers many browser globals explicitly (`ymaps`, `gsap`, `ScrollTrigger`, `DataTransfer`, `createAnimationObserver`, etc.). When adding a new global, add it to `eslint.config.js` `globals`.
