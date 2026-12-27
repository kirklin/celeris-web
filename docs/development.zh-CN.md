# 开发指南

[English](development.md) | **简体中文**

## 项目结构

```text
apps/admin/          后台应用
  src/app/           启动、路由、守卫和布局
  src/features/      每个功能一个目录，包含页面、路由和文案
  src/stores/        登录、权限、设置、标签页，以及多个功能共用的数据
  src/shared/        各功能共用的内容
services/admin/      mock 接口
packages/
  core/              请求、登录、权限、菜单和标签页的规则，不依赖框架
  theme/             颜色、图标、CSS 变量和 Tailwind 主题
  vue/               Vue 组件、指令和 Naive UI 主题
  api/               接口及其类型和查询，应用和 mock 接口共用
  config/            共用的 Vite 配置
```

依赖只能朝一个方向，不符合时 ESLint 会报错。

```mermaid
graph LR
  admin --> vue
  admin --> api
  mock[mock 接口] --> api
  vue --> core
  vue --> theme
  api --> core
```

应用内部的顺序是 `app → features → stores → shared`。各功能之间互不引用，删除任意一个都不影响其他功能。

使用其他框架时，在 `apps/` 中新建应用，并在 `packages/vue` 旁边新建对应的组件包，`core`、`theme` 和 `api` 可以直接共用。

## 命令

| 命令                     | 作用                             |
| ------------------------ | -------------------------------- |
| `pnpm run dev`           | 启动应用和 mock 接口             |
| `pnpm run lint`          | 检查代码风格和依赖方向           |
| `pnpm run typecheck`     | 检查类型                         |
| `pnpm run test`          | 运行测试                         |
| `pnpm run test:packages` | 打包要发布的包，并在空项目中使用 |

各个包直接使用源码，修改后立即生效，无需构建。

## 新增页面

1. 新建 `src/features/orders/`，页面放在 `pages/OrdersPage.vue`。
2. 在 `routes.ts` 中列出页面，菜单和路由都由此生成。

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

   还可以设置 `activeIcon`，页面打开时菜单会换成该图标。内置菜单使用的是实心版本，例如 `icon-[ca--user-filled]`。

   将 `tabStyle` 设为 `connected`（与页面相连）或 `floating`（悬浮），可以单独指定该页面的标签页样式，不受全局设置影响。消息、AI 助手和成员页由两块面板组成，因此使用 `floating`。

3. 选择页面布局：
   - 只展示一项内容的页面（例如列表、表格、表单）使用 `PagePanel`。内容铺满整个页面，并提供标题、按钮和标签的位置。
   - 同时展示多项内容的页面（例如仪表盘）使用 `PageContainer`，其中每个 `PageSection` 是一个区块。
4. 文案写在 `locales/en.json` 和 `locales/zh.json` 中，任意一种语言缺少文案时测试不会通过。

## 图标

`packages/theme/icons` 中每个 SVG 文件是一个图标，`user.svg` 对应类名 `icon-[ca--user]`。新增图标：

1. 在 24 × 24 的网格上绘制，线条粗 1.6，端点为圆角，`<svg>` 标签从其他图标复制。
2. 将名称加入 `src/app/styles/index.css` 中的列表，然后重启开发服务器。

这两步都有测试检查。也可以使用 [Iconify](https://icon-sets.iconify.design/) 的图标，例如在 `packages/theme` 中安装 `@iconify-json/tabler` 后使用 `icon-[tabler--package]`。

## 标志

换成自己的标志需要替换以下文件：

- `src/shared/components/AppLogo.vue`：用于侧边栏和登录页，颜色跟随主题。
- `index.html`：应用加载时显示。
- `public/`：`favicon.svg` 和 `favicon.ico` 用于浏览器标签页，`apple-touch-icon.png` 和 `pwa-*.png` 用于安装后的应用图标。maskable 图标铺满整个方形，标志位于中间 80% 的范围内。

## 设计图

`src/shared/illustrations` 中是卡片和空状态使用的设计图，全部用代码绘制，颜色跟随主题，深色模式下也能正常显示。绘制时以 `IllustrationFrame` 为基础，图中不写文字，完成后放入 `IllustratedCard`：

```vue
<IllustratedCard :to="{ name: 'Orders' }" :title="t('orders.title')" :description="t('orders.hint')" :illustration="TableIllustration" />
```

## 权限

页面和菜单的来源由 `src/stores/defaultSetting.ts` 中的 `permissionMode` 决定。

| 模式            | 页面                                | 菜单                                    |
| --------------- | ----------------------------------- | --------------------------------------- |
| `ROUTE_MAPPING` | `routes.ts`，按 `allowedRoles` 过滤 | 根据页面生成                            |
| `ROLE`          | `routes.ts`，按 `allowedRoles` 过滤 | 在 `src/app/router/pages.ts` 中手动编写 |
| `BACKEND`       | 由服务器返回                        | 根据页面生成                            |

服务器通过功能名和文件名指定页面，例如 `dashboard/DashboardPage`；图标使用图标集中的名称，例如 `ca:dashboard`。

页面中的局部内容使用 `<CAAuthority value="admin">`、`usePermission()` 或 `v-auth` 控制，默认判断角色，后端模式下判断权限码。

## 请求

在 `packages/api` 中添加接口和类型，页面通过 [TanStack Query](https://tanstack.com/query) 获取数据：

```ts
const { data, isPending } = useQuery(api.queries.dataOverview());
```

多个功能共用的数据放在 `src/stores/` 中，例如成员、消息和审批，通过 `useSharedQuery` 获取。任意一处修改后，其他页面和菜单上的数字会同步更新。

mock 接口不保存修改，刷新页面后恢复初始数据。数据中的文案用 `text("中文", "English")` 编写，由 `createLocalizedResponse` 按界面语言返回；`CURRENT_USER_ID` 和 `CURRENT_USER_NAME` 代表当前登录的账号。

## 主题

默认值在 `src/stores/defaultSetting.ts` 中。可以先在设置面板中调整，点击“复制主题配置”，再粘贴到该文件。

颜色都是 CSS 变量，可以直接使用对应的 Tailwind 类名。背景从外到内依次是 `bg-frame`（菜单所在的底框）、`bg-canvas`（页面）和 `bg-panel`（区块，配合 `shadow-block` 使用），文字和线条使用 `text-muted-foreground`、`border-border` 等。浅色和深色模式会自动切换。

## 发布

`core`、`theme` 和 `vue` 会发布到 npm，版本号保持一致。

```bash
pnpm run release
```

该命令会更新版本号并推送 `v*` 标签，随后由 GitHub Actions 生成 GitHub Release。仓库变量 `NPM_PUBLISH` 为 `true` 时，会同时发布 npm 包。新的包需要先手动发布一次，才能在 npm 上设置为可信发布。
