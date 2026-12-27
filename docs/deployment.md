# Deployment

**English** | [简体中文](deployment.zh-CN.md)

## Build

```bash
pnpm run build
```

Serve the files in `apps/admin/dist`. They support Chrome and Edge 111+, Firefox 114+ and Safari 16.4+.

To try the build locally with the mock API, run `pnpm run preview`.

## Configuration

Set these in `apps/admin/.env`, or in `.env.production` for builds only.

| Variable              | Meaning                                             |
| --------------------- | --------------------------------------------------- |
| `VITE_GLOB_APP_TITLE` | Title of the app                                    |
| `VITE_GLOB_API_URL`   | Address of the API                                  |
| `VITE_PUBLIC_PATH`    | Path the app is served from                         |
| `VITE_USE_PWA`        | Whether the app can be installed and opened offline |

Variables that start with `VITE_GLOB_` are also written to `dist/_app.config.js`. Edit that file to change them without building again.

## Netlify

[Create a site](https://app.netlify.com/start) from your repository. `netlify.toml` contains the settings and sends `/api` to the demo API, so replace that address with your own.

## Docker

```bash
docker buildx build . -t celeris-web:latest
```

```bash
docker run --rm -it -p 8080:80 -e API_UPSTREAM=https://api.example.com celeris-web:latest
```

Requests to `/api` go to `API_UPSTREAM`, or to the demo API when it isn't set.
