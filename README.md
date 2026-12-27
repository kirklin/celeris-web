<div align="center">
<img src="docs/README.assets/logo.svg" alt="Celeris Web" width="256" />
<h1>Celeris Web</h1>
<b>English</b> | <a href="README.zh-CN.md">简体中文</a>
</div>

Celeris Web is an open-source admin template built with Vue 3, Vite and TypeScript.

## Features

- **Permissions** by role or permission code, with menus and routes defined in the app or sent by the server
- **Themes** with light and dark mode, any primary color and a tinted frame around the content
- **Layout** with nested menus, tabs, page search and a drawer menu on phones
- **Two languages**, English and Chinese, both in the interface and in the comments of the code
- **Framework-free core**: the rules for login, permissions, menus and tabs are plain TypeScript, tested without Vue
- **Example pages**: workplace, messages, members, groups, approvals, an AI assistant and organization settings
- **Mock API**, so everything works right after cloning

## Quick start

Requires Node.js 22.22.1+, 24.11+ or 26+, and pnpm.

```bash
npx degit kirklin/celeris-web my-admin
cd my-admin
pnpm install
pnpm run dev
```

Open http://localhost:8888 and log in with `kirklin` (admin) or `user`, password `123456`.

You can also [create a repository from this template](https://github.com/kirklin/celeris-web/generate).

## Documentation

- [Development](docs/development.md): project structure, adding pages, permissions, themes and checks
- [Deployment](docs/deployment.md): builds, runtime configuration, Netlify and Docker
- [DeepWiki](https://deepwiki.com/kirklin/celeris-web): questions and answers about the code

## Star history

<a href="https://star-history.com/#kirklin/celeris-web&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=kirklin/celeris-web&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=kirklin/celeris-web&type=Date" />
   <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=kirklin/celeris-web&type=Date" />
 </picture>
</a>

## License

[MIT](LICENSE)
