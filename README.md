<div align="center">

<h1>Shinjuu</h1>

<p>
  <strong>Master's student / AI</strong> · Personal Site, Digital Garden &amp; Technical Notes
</p>

<p>
  <em>「巡り合って 愛し合って 無になって」——「なぜ 恋をして来なかったんだろう？」by 櫻坂46</em>
</p>

<p>
  <a href="https://sh1njuuovo.github.io/"><strong>访问主页</strong></a>
  &nbsp;·&nbsp;
  <a href="https://sh1njuuovo.github.io/life/">生活</a>
  &nbsp;·&nbsp;
  <a href="https://sh1njuuovo.github.io/notes/">技术</a>
  &nbsp;·&nbsp;
  <a href="https://sh1njuuovo.github.io/papers/">论文</a>
  &nbsp;·&nbsp;
  <a href="https://sh1njuuovo.github.io/about/">关于</a>
  &nbsp;·&nbsp;
  <a href="https://sh1njuuovo.github.io/rss.xml">RSS</a>
</p>

<p>
  <a href="https://github.com/Sh1njuuovo/Sh1njuuovo.github.io/actions/workflows/pages-deploy.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/Sh1njuuovo/Sh1njuuovo.github.io/pages-deploy.yml?branch=main&style=flat-square&label=deploy&color=35695f" alt="Deploy Status" />
  </a>
  <img src="https://img.shields.io/badge/Astro-5-272925?style=flat-square&logo=astro&logoColor=faf8f5" alt="Astro 5" />
  <img src="https://img.shields.io/badge/TypeScript-5-272925?style=flat-square&logo=typescript&logoColor=faf8f5" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Search-Pagefind-35695f?style=flat-square" alt="Pagefind" />
  <img src="https://img.shields.io/badge/Math-KaTeX-35695f?style=flat-square" alt="KaTeX" />
  <img src="https://img.shields.io/badge/Diagrams-Mermaid-35695f?style=flat-square" alt="Mermaid" />
</p>

<br />

<a href="https://sh1njuuovo.github.io/">
  <img src=".github/preview.png" alt="Shinjuu Personal Site Preview" width="880" />
</a>

</div>

---

## 站点导览

以**现代极简编辑风（Modern Minimalist Editorial）**构建的个人主页与长期写作空间——在个人记录、生活碎片与体系化技术沉淀之间保持克制而舒适的平衡。

| 路径 | 板块 | 说明 |
| --- | --- | --- |
| `/` | **首页** | 个人名片、题记、教育时间线、近期生活碎片与技术专栏入口 |
| `/life/` | **生活** | 长随笔（`essay`）与轻碎片（`moment`）双形态记录，支持配图与听歌注记 |
| `/notes/` | **技术** | 按体系归类的大模型、推荐系统、数据结构与算法、手撕代码专栏 |
| `/papers/` | **论文** | 独立论文精读区，沉淀推荐系统与大模型相关论文笔记 |
| `/about/` | **关于** | 个人经历、兴趣爱好（櫻坂46、ずっと真夜中でいいのに。）与常用书签 |
| `/archive/` | **归档** | 全站时间线归档，支持顶部 `⌘K` / `Ctrl + K` 中文全文检索 |
| `/rss.xml` | **订阅** | 全站 RSS 订阅源（同步兼容 `/feed.xml`） |

## 设计与特性

- **纸感编辑美学**：浅色采用温润纸白（`#FAF8F5`）与墨灰正文，深色切换为柔和炭黑（`#141413`），辅以黛绿（`#35695f`）点缀；支持无首屏闪烁明暗切换与全响应式排版。
- **多形态内容架构**：基于 Astro Content Collections 将 `life`（随笔/碎片）与 `posts`（技术/论文）解耦管理，文章页保留 `/posts/<slug>/` 永久链接，支持 `draft: true` 草稿隔离。
- **沉浸式技术阅读**：构建期直出 KaTeX 数学公式（零客户端闪烁）、Shiki 双主题代码高亮与一键复制、按需加载并自适应主题的 Mermaid 图表、桌面端右侧吸顶目录与同专题上下篇导航。
- **轻量与零外部 CDN 依赖**：所有字体样式、KaTeX 资产与静态搜索索引（Pagefind）均随站本地构建，推送 `main` 后由 GitHub Actions 自动部署至 GitHub Pages。

## 目录结构

```text
.
├── .github/workflows/pages-deploy.yml   # GitHub Pages 自动构建与部署
├── public/assets/                       # 静态图片与示例代码附件（按 /assets/... 引用）
├── src/
│   ├── components/                      # 导航、个人名片、时间线、列表与搜索弹窗
│   ├── content/
│   │   ├── life/                        # 生活随笔与日常碎片（*.md）
│   │   └── posts/                       # 技术笔记与论文精读（*.md -> /posts/<slug>/）
│   ├── data/
│   │   ├── profile.ts                   # 个人资料、经历、书签与项目统一配置
│   │   └── entries.ts                   # 集合查询、排序与专题定义
│   ├── layouts/                         # 全局页框与文章阅读布局
│   ├── pages/                           # 路由页面与 RSS 输出
│   ├── styles/                          # 全局与正文排版样式
│   └── content.config.ts                # Content Collections Schema 校验
└── astro.config.mjs                     # Astro、Markdown、KaTeX 与 Shiki 配置
```

## 本地开发

环境要求：**Node.js 22+**

```bash
# 安装依赖
npm ci

# 启动本地开发预览（可预览 draft: true 的草稿）
npm run dev

# 完整构建（类型检查 + 静态站点生成 + Pagefind 中文索引）并预览上线效果
npm run build && npm run preview
```

## 写作速查

- **修改个人资料 / 书签 / 项目**：直接编辑 [`src/data/profile.ts`](src/data/profile.ts)。
- **新增附件**：图片或代码放进 `public/assets/`，正文以 `/assets/...` 引用。
- **公式与图表**：行内公式使用 `$...$`，块级公式使用 `$$` 分行包裹；流程图使用 `` ```mermaid `` 代码块。

<details>
<summary><strong>模板 1：新增生活随笔或碎片（<code>src/content/life/&lt;slug&gt;.md</code>）</strong></summary>

```markdown
---
title: "一条随记标题"
date: 2026-12-24T22:00:00+08:00
kind: moment # 长随笔填 essay，轻碎片填 moment
tags: ["日常"]
image: "/assets/img/example.jpg" # 可选
listening: "なぜ 恋をして来なかったんだろう？ - 櫻坂46" # 可选
---

正文内容……
```

</details>

<details>
<summary><strong>模板 2：新增技术笔记或论文精读（<code>src/content/posts/&lt;slug&gt;.md</code>）</strong></summary>

```markdown
---
title: "文章标题"
date: 2026-12-24T22:00:00+08:00
description: "一句话摘要，用于列表与 SEO 描述。"
section: note # 技术笔记填 note，论文精读填 paper
series: llm # 可选：llm | recsys | algorithms | coding | recommendation-papers
tags: ["AI Agent"]
draft: false # 未定稿设为 true，仅本地 npm run dev 可见
---

正文内容……
```

</details>

---

<div align="center">
  <sub>
    Site code under <a href="./LICENSE">MIT License</a> · Original notes &amp; writing under CC BY 4.0 · © 2026 Shinjuu
  </sub>
</div>
