# Wind Fairy Tales / 追风童话故事集

简体中文 / [English](./README.md)

追风童话故事集是一个基于 `Next.js 16 + TypeScript` 搭建的双语童话阅读站，聚合格林童话、安徒生童话与一千零一夜。网站默认使用中文，顶部导航可以切换英文。

每个故事都配有完整文本阅读器与绘本场景阅读，绘本包含中英文场景文本范围和插图资源。

## 功能特性

- 支持中文 / English 语种切换。
- 按 `格林`、`安徒生`、`一千零一夜` 分类浏览。
- 已完成故事支持绘本模式，包含中英文场景文本范围和响应式插图版面。
- 支持标题、来源、标签和故事元信息的本地搜索。
- 支持阅读进度、最近阅读、返回顶部、日夜间模式。
- 故事正文使用 Markdown 独立维护，JSON 保存索引信息，TypeScript 保存绘本元数据。
- 静态内容架构，无需数据库，适合部署到 Vercel。

## 当前数据规模

| 类型 | 数量 | 状态 |
| --- | ---: | --- |
| 格林童话 | 196 | 已完成双语绘本 |
| 安徒生童话 | 135 | 已完成双语绘本 |
| 一千零一夜 | 15 | 已完成双语绘本 |
| 合计 | 346 | 全部支持中英切换 |

全部已发布故事均已具备完整绘本元数据和插图。

## 数据来源与声明

网站上的数据均来自于第三方，与本站无关。请注意甄别服务质量，避免上当受骗。公开部署或二次使用前，请自行核对相关来源的版权、许可、署名和分发要求。

| 内容 | 英文来源 | 中文来源 |
| --- | --- | --- |
| 格林童话 | [GrimmStories](https://www.grimmstories.com/en/grimm_fairy-tales/list) | [GrimmStories 中文](https://www.grimmstories.com/zh/grimm_tonghua/list) |
| 安徒生童话 | [H.C. Andersen Center / SDU](https://andersen.sdu.dk/vaerk/hersholt/index_e.html) | [一故事 安徒生童话](https://www.yigushi.com/baby/antusheng/) |
| 一千零一夜 | [Project Gutenberg](https://www.gutenberg.org/ebooks/128) | [一故事 一千零一夜](https://www.yigushi.com/baby/yiqianlingyiye/) |

本仓库的应用代码以 MIT 协议开源。故事正文、译文、标题和来源页面内容归各自来源站点或权利方所有，不因本仓库 MIT 协议而改变其原有授权状态。

## 技术方案

- 前端框架：`Next.js App Router`
- 语言：`TypeScript`
- 样式：全局 CSS 变量与响应式 CSS
- 图标：`lucide-react`
- 内容格式：Markdown 正文 + JSON 索引
- 绘本资源：TypeScript 场景元数据 + 静态 WebP 图片
- 数据读取：构建期读取本地文件，不依赖数据库或后台服务

## 项目结构

```text
wind-fairy-tales/
├─ app/
│  ├─ globals.css
│  ├─ layout.tsx
│  ├─ page.tsx
│  └─ stories/[source]/[slug]/page.tsx
├─ components/
│  ├─ HomeCatalog.tsx
│  ├─ StoryReader.tsx
│  ├─ SiteChrome.tsx
│  ├─ documentMetadata.ts
│  ├─ languagePreference.ts
│  ├─ readingHistory.ts
│  └─ safeStorage.ts
├─ content/
│  ├─ fairy-tales.json
│  ├─ stories.index.json
│  ├─ source/{grimm,andersen,arabian}/*.md
│  └─ translations/zh/{grimm,andersen,arabian}/*.md
├─ lib/
│  ├─ arabianPictureBooks.ts
│  ├─ pictureBookMetadata/
│  ├─ pictureBooks.ts
│  └─ stories.ts
├─ public/
│  ├─ brand/
│  └─ picture-books/{source}/{slug}/scene-XX.webp
├─ scripts/
│  ├─ fetch-stories.mjs
│  ├─ build-fairy-tales-json.mjs
│  ├─ check-data.mjs
│  └─ check-picture-books.mjs
├─ .env.example
├─ LICENSE
├─ next.config.ts
├─ package.json
└─ README.md
```

## 内容维护

正文内容独立存储在 `content/source/*/*.md` 和 `content/translations/zh/*/*.md` 中。`content/fairy-tales.json` 是网站索引，只保存路由、标题、统计、标签、正文文件路径、来源 URL 和模式信息，不保存故事正文。

修改 Markdown 正文或 `content/stories.index.json` 后，执行：

```bash
npm run data:bundle
npm run data:check
```

绘本故事使用单独的接入层：

- 最终插图资源存放在 `public/picture-books/{source}/{slug}/scene-XX.webp`。
- 场景元数据维护在 `lib/pictureBooks.ts`、`lib/arabianPictureBooks.ts` 与 `lib/pictureBookMetadata/`。
- 每个场景可以配置中英文 alt、caption，以及通过 `textRanges` 或 `textRangesByLanguage` 精确绑定原文范围。

调整内容或绘本元数据后，执行：

```bash
npm run lint
npm run data:check
npm run build
```

## 环境变量

备案号是公开展示信息，适合在 Vercel 的 Environment Variables 中配置。未配置备案号时，对应页脚行不会显示。ICP备案默认跳转到 `https://beian.miit.gov.cn/`；公安备案可以配置数字备案编码或完整跳转链接，未配置时会尝试从备案号中提取数字生成跳转链接。

| 变量 | 必填 | 说明 |
| --- | --- | --- |
| `NEXT_PUBLIC_ICP_RECORD` | 否 | ICP 备案号 |
| `NEXT_PUBLIC_ICP_RECORD_URL` | 否 | ICP 备案跳转链接，默认 `https://beian.miit.gov.cn/` |
| `NEXT_PUBLIC_PUBLIC_SECURITY_RECORD` | 否 | 公安备案号 |
| `NEXT_PUBLIC_PUBLIC_SECURITY_RECORD_CODE` | 否 | 公安备案数字编码，用于生成跳转链接 |
| `NEXT_PUBLIC_PUBLIC_SECURITY_RECORD_URL` | 否 | 公安备案完整跳转链接 |
| `NEXT_PUBLIC_POLICE_RECORD` | 否 | 公安备案号兼容别名 |

参考 [.env.example](./.env.example)。

## 开发环境

当前项目已在 `Node.js v24` 与 `npm v11` 环境下完成本地验证。

```bash
npm install
npm run dev
```

启动后访问：

```text
http://localhost:3000
```

## 常用命令

```bash
npm run dev          # 启动本地开发环境
npm run lint         # TypeScript 类型检查
npm run build        # 构建生产包
npm run start        # 以生产模式启动
npm run data:fetch   # 抓取/整理来源文本并重建内容和索引
npm run data:bundle  # 重建 content/fairy-tales.json
npm run data:check   # 校验内容、绘本元数据与插图资源完整性
```

## 部署

### Vercel

1. 将仓库推送到 GitHub / GitLab / Bitbucket。
2. 在 Vercel 中导入仓库。
3. Framework Preset 选择 `Next.js`。
4. Install Command 使用 `npm install`。
5. Build Command 使用 `npm run build`。
6. 如需展示备案跳转信息，在 Vercel 环境变量中配置 `NEXT_PUBLIC_ICP_RECORD`、`NEXT_PUBLIC_PUBLIC_SECURITY_RECORD` 和可选备案链接变量。

### 自托管服务器

```bash
npm install
npm run build
npm run start
```

生产环境可以使用 `PM2` 或 `systemd` 守护进程，并通过 `Nginx` 或 CDN 接入域名和 HTTPS。

## Roadmap

- 已完成：每个已发布故事均支持双语阅读、搜索、分类、最近阅读、日夜间模式与绘本场景阅读。

## 开源协议

应用代码使用 [MIT License](./LICENSE)。

第三方故事内容不包含在本仓库 MIT 协议授权范围内。请参考 [数据来源与声明](#数据来源与声明)。
