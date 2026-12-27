# Development

**English** | [简体中文](development.zh-CN.md)

## Project structure

```text
apps/admin/          the admin app
  src/app/           startup, routes, guards and the layout
  src/features/      one folder per feature, with its pages, routes and texts
  src/stores/        login, access, settings, tabs and the data several features share
  src/shared/        what every feature uses
services/admin/      the mock API
packages/
  core/              rules for requests, login, permissions, menus and tabs, without a framework
  theme/             colors, icons, CSS variables and the Tailwind theme
  vue/               Vue components, directives and the Naive UI theme
  api/               endpoints with their types and queries, used by the app and the mock API
  config/            the shared Vite configuration
```

Imports only point one way. ESLint reports anything else.

```mermaid
graph LR
  admin --> vue
  admin --> api
  mock[mock API] --> api
  vue --> core
  vue --> theme
  api --> core
```

Inside the app, the order is `app → features → stores → shared`. Features never import each other, so any of them can be deleted without touching the rest.

An app in another framework gets its own folder in `apps/` and its own component package next to `packages/vue`. It shares `core`, `theme` and `api` as they are.

## Commands

| Command                  | What it does                                              |
| ------------------------ | --------------------------------------------------------- |
| `pnpm run dev`           | Start the app and the mock API                            |
| `pnpm run lint`          | Check the code style and the direction of imports         |
| `pnpm run typecheck`     | Check the types                                           |
| `pnpm run test`          | Run the tests                                             |
| `pnpm run test:packages` | Pack the public packages and use them in an empty project |

Packages are read from their source, so changes show up right away without a build.

## Add a page

1. Create `src/features/orders/` with the page in `pages/OrdersPage.vue`.
2. List it in `routes.ts`. The menu and the routes are built from this list.

   ```ts
   import type { AppPage } from "~/shared/pages";

   const pages: AppPage[] = [
     {
       path: "/orders",
       name: "Orders",
       component: () => import("./pages/OrdersPage.vue"),
       meta: { title: "orders.title", icon: "icon-[ca--file]" },
     },
   ];

   export default pages;
   ```

   Set `activeIcon` as well to show another icon while the page is open. The built-in menus use the filled version, such as `icon-[ca--user-filled]`.

   Set `tabStyle` to `connected` or `floating` to give the page tabs of its own style, whatever the settings say. Messages, the AI assistant and the member list use `floating`, because they are made of two panels.

3. Choose how the page is laid out:
   - `PagePanel` for a page about a single thing, such as a list, a table or a form. It fills the page and has places for a title, buttons and tabs.
   - `PageContainer` for a page that shows several things at once, such as a dashboard. Each `PageSection` in it is one block.
4. Put the texts in `locales/en.json` and `locales/zh.json`. A test fails when a text is missing in one of them.

## Icons

`packages/theme/icons` holds one SVG per icon, and `user.svg` becomes the class `icon-[ca--user]`. To add one:

1. Draw it on a 24 × 24 grid with 1.6 wide lines and round ends, and copy the `<svg>` tag from any other icon.
2. Add its name to the list in `src/app/styles/index.css`, then restart the dev server.

Tests check both. Icons from [Iconify](https://icon-sets.iconify.design/) work too, `icon-[tabler--package]` for example, once `@iconify-json/tabler` is installed in `packages/theme`.

## Logo

To use your own logo, replace these:

- `src/shared/components/AppLogo.vue`: the sidebar and the login page. It is drawn in the theme color.
- `index.html`: shown while the app is loading.
- `public/`: `favicon.svg` and `favicon.ico` for browser tabs, `apple-touch-icon.png` and `pwa-*.png` for the installed app. The maskable one fills the whole square, with the logo in the middle 80%.

## Illustrations

`src/shared/illustrations` holds the pictures of cards and empty states. They are drawn in code and take their colors from the theme, so they also work in the dark. Start from `IllustrationFrame`, leave out words, and show the result in `IllustratedCard`:

```vue
<IllustratedCard :to="{ name: 'Orders' }" :title="t('orders.title')" :description="t('orders.hint')" :illustration="TableIllustration" />
```

## Permissions

`permissionMode` in `src/stores/defaultSetting.ts` decides where pages and menus come from.

| Mode            | Pages                                   | Menu                                         |
| --------------- | --------------------------------------- | -------------------------------------------- |
| `ROUTE_MAPPING` | `routes.ts`, filtered by `allowedRoles` | Built from the pages                         |
| `ROLE`          | `routes.ts`, filtered by `allowedRoles` | Written by hand in `src/app/router/pages.ts` |
| `BACKEND`       | Sent by the server                      | Built from the pages                         |

The server names a page by its feature and file, such as `dashboard/DashboardPage`, and an icon by its name in the set, such as `ca:dashboard`.

Use `<CAAuthority value="admin">`, `usePermission()` or `v-auth` for parts of a page. They check roles, or permission codes in the backend mode.

## Requests

Add an endpoint to `packages/api` together with its types. Pages load data with [TanStack Query](https://tanstack.com/query):

```ts
const { data, isPending } = useQuery(api.queries.dataOverview());
```

Data that several features share, such as members, messages and approvals, belongs in `src/stores/` and is loaded with `useSharedQuery`. A change made in one place then shows up on every page and in the menu counts.

The mock API stores nothing, so a reload brings the original data back. Texts in its data are written as `text("中文", "English")`, and `createLocalizedResponse` returns the one for the current language. `CURRENT_USER_ID` and `CURRENT_USER_NAME` stand for the account that is logged in.

## Theme

Defaults are in `src/stores/defaultSetting.ts`. Change them in the settings panel, select **Copy theme** and paste the result.

Colors are CSS variables, available as Tailwind classes. Surfaces go from `bg-frame` (behind the menu) to `bg-canvas` (the page) to `bg-panel` (a block, together with `shadow-block`). Text and lines use `text-muted-foreground`, `border-border` and so on. They follow light and dark mode by themselves.

## Release

`core`, `theme` and `vue` are published to npm with the same version.

```bash
pnpm run release
```

This raises the version and pushes a `v*` tag. GitHub Actions then creates the GitHub release, and publishes the packages if the repository variable `NPM_PUBLISH` is `true`. A new package has to be published once by hand before it can be set up as a trusted publisher on npm.
