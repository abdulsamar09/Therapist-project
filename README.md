# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

## Psychology101 member dashboard UI

The responsive member dashboard is available at `/dashboard` and includes:

- `/dashboard` — Overview and sample account metrics
- `/dashboard/practice` — Temporary AI Practice Room interface preview
- `/dashboard/usage` — Minutes and usage summary
- `/dashboard/buy-minutes` — 60- and 120-minute package cards
- `/dashboard/history` — Illustrative purchase history table
- `/dashboard/account` — Editable local profile form and password fields

All member metrics and transaction rows are demonstration data. The dashboard is frontend-only: it does not connect to authentication, a payment gateway, account storage, or a live AI service. Practice messages remain in component memory only and are not persisted as chat history. The public website header and footer remain in place on public pages and are hidden inside the dashboard experience.

Run `npm install` and `npm run dev` to preview locally. Run `npm run build` to validate and create a production build.
