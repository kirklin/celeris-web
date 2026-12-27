<div align="center">
<img src="docs/README.assets/logo.svg" alt="" width="96" />
<h1>Celeris Web</h1>
<p>Celeris Web is an open-source admin template built with Vue 3, Vite and TypeScript.</p>
<p><b>English</b> | <a href="README.zh-CN.md">简体中文</a></p>
</div>

<img src="docs/README.assets/hero.svg" alt="The workplace with messages, theme colors and the AI assistant in front of it" width="100%" />

## Features

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/README.assets/permissions.svg" alt="" />
      <b>Permissions</b><br />
      By role or permission code, with menus and routes from the app or the server
    </td>
    <td width="50%" valign="top">
      <img src="docs/README.assets/themes.svg" alt="" />
      <b>Themes</b><br />
      Light and dark mode, any primary color and a tinted frame around the content
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/README.assets/layout.svg" alt="" />
      <b>Layout</b><br />
      Nested menus, tabs, page search, and a drawer menu on phones
    </td>
    <td width="50%" valign="top">
      <img src="docs/README.assets/languages.svg" alt="" />
      <b>Two languages</b><br />
      English and Chinese, in the interface and in the comments of the code
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/README.assets/core.svg" alt="" />
      <b>Framework-free core</b><br />
      Login, permissions, menus and tabs in plain TypeScript, tested without Vue
    </td>
    <td width="50%" valign="top">
      <img src="docs/README.assets/mock-api.svg" alt="" />
      <b>Mock API</b><br />
      Everything works right after cloning
    </td>
  </tr>
</table>

## Quick start

Requires Node.js 22.22.1+, 24.11+ or 26+, and pnpm.

```bash
npx degit kirklin/celeris-web my-admin
cd my-admin
pnpm install
pnpm run dev
```

Open http://localhost:8888 and log in with `kirklin` (admin) or `user`, password `123456`. The example pages include a workplace, messages, members, groups, approvals, an AI assistant and organization settings.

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
