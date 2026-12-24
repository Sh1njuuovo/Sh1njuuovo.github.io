# Shinjuu

用 Astro 和 TypeScript 写生活随笔、技术笔记和论文精读。

## 本地预览

使用 Node.js 22，在仓库根目录运行：

```sh
npm ci
npm run dev
```

开发模式可预览草稿。要查看正式站点和 Pagefind 全文搜索，依次运行：

```sh
npm run build
npm run preview
```

## 写作

- 个人信息、书签和项目在 `src/data/profile.ts` 中编辑。
- 技术笔记和论文放在 `src/content/posts/<slug>.md`，网址为 `/posts/<slug>/`。
- 在文首填写 `title`、`date`、`description`、`tags`、`section` 和 `series`。
- 笔记使用 `section: note`，专题可选 `llm`、`recsys`、`algorithms` 或 `coding`。
- 推荐系统论文使用 `section: paper` 和 `series: recommendation-papers`。
- 未发布的文章加上 `draft: true`。发布日期可写作 `2026-12-24T20:00:00+08:00`。
- 生活记录放在 `src/content/life/`，参照 `new-home.md`。长随笔用 `kind: essay`，碎片用 `kind: moment`。可选填 `image` 和 `listening`。
- 图片和代码附件放在 `public/assets/`，正文从 `/assets/` 开始引用。
- 行内公式用 `$...$`，独立公式用 `$$` 分行包围。代码块标明语言，图表使用 `mermaid`。
