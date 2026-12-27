# 部署指南

[English](deployment.md) | **简体中文**

## 构建

```bash
pnpm run build
```

将 `apps/admin/dist` 中的文件部署到服务器，支持 Chrome 和 Edge 111+、Firefox 114+、Safari 16.4+。

如需在本地配合 mock 接口预览，运行 `pnpm run preview`。

## 配置

在 `apps/admin/.env` 中设置，只用于生产构建的配置写在 `.env.production` 中。

| 变量                  | 含义                   |
| --------------------- | ---------------------- |
| `VITE_GLOB_APP_TITLE` | 应用标题               |
| `VITE_GLOB_API_URL`   | 接口地址               |
| `VITE_PUBLIC_PATH`    | 应用的访问路径         |
| `VITE_USE_PWA`        | 是否支持安装和离线打开 |

以 `VITE_GLOB_` 开头的变量还会写入 `dist/_app.config.js`，直接修改该文件即可生效，无需重新构建。

## Netlify

从你的仓库[创建站点](https://app.netlify.com/start)。配置已写在 `netlify.toml` 中，其中 `/api` 默认转发到演示接口，需要改成你自己的地址。

## Docker

```bash
docker buildx build . -t celeris-web:latest
```

```bash
docker run --rm -it -p 8080:80 -e API_UPSTREAM=https://api.example.com celeris-web:latest
```

`/api` 请求会转发到 `API_UPSTREAM`，未设置时使用演示接口。
