<div align="center">
<img src="docs/README.assets/logo.svg" alt="" width="96" />
<h1>Celeris Web</h1>
<p>Celeris Web 是一个开源的后台管理模板，基于 Vue 3、Vite 和 TypeScript。</p>
<p><a href="README.md">English</a> | <b>简体中文</b></p>
</div>

<img src="docs/README.assets/hero.svg" alt="工作台，前方是消息、主题颜色和 AI 助手" width="100%" />

## 特点

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/README.assets/permissions.svg" alt="" />
      <b>权限控制</b><br />
      支持角色和权限码，菜单和路由来自应用或服务器
    </td>
    <td width="50%" valign="top">
      <img src="docs/README.assets/themes.svg" alt="" />
      <b>主题</b><br />
      浅色和深色模式、任意主题颜色，底框颜色也可以调整
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/README.assets/layout.svg" alt="" />
      <b>布局</b><br />
      多级菜单、标签页、页面搜索，手机上使用抽屉菜单
    </td>
    <td width="50%" valign="top">
      <img src="docs/README.assets/languages.svg" alt="" />
      <b>中英双语</b><br />
      界面支持中文和英文，代码注释同样是双语
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/README.assets/core.svg" alt="" />
      <b>核心规则不依赖框架</b><br />
      登录、权限、菜单和标签页都是纯 TypeScript，可以脱离 Vue 测试
    </td>
    <td width="50%" valign="top">
      <img src="docs/README.assets/mock-api.svg" alt="" />
      <b>自带 mock 接口</b><br />
      克隆后即可使用全部功能
    </td>
  </tr>
</table>

## 快速开始

需要 Node.js 22.22.1+、24.11+ 或 26+，以及 pnpm。

```bash
npx degit kirklin/celeris-web my-admin
cd my-admin
pnpm install
pnpm run dev
```

打开 http://localhost:8888，使用 `kirklin`（管理员）或 `user` 登录，密码都是 `123456`。示例页面包括工作台、消息、成员、群组、审批、AI 助手和组织设置。

也可以[使用此模板创建仓库](https://github.com/kirklin/celeris-web/generate)。

## 文档

- [开发指南](docs/development.zh-CN.md)：项目结构、新增页面、权限、主题和检查
- [部署指南](docs/deployment.zh-CN.md)：构建、运行时配置、Netlify 和 Docker
- [DeepWiki](https://deepwiki.com/kirklin/celeris-web)：代码问答

## Star 趋势

<a href="https://star-history.com/#kirklin/celeris-web&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=kirklin/celeris-web&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=kirklin/celeris-web&type=Date" />
   <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=kirklin/celeris-web&type=Date" />
 </picture>
</a>

## 许可证

[MIT](LICENSE)
