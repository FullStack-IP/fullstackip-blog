# Contributing

感谢你愿意为 Fullstack 博客出一份力！贡献方式主要有两种：

- **提交博客文章**（最常见）——见下文「博客文章提交指南」。会 Git 就提 PR，不会 Git 也可以直接开 Issue 投稿
- **改进站点代码**——见文末的英文说明

## 博客文章提交指南

### 1. 环境准备

需要 Node.js >= 22.23.4、pnpm >= 9。

```bash
pnpm install
pnpm dev       # http://localhost:4321 ，边写边预览
```

### 2. 创建文章

文章放在 `src/content/posts/`，支持 `.md` 与 `.mdx`。推荐用脚手架创建：

```bash
pnpm new-post hello-world          # 生成 src/content/posts/hello-world.md
pnpm new-post guides/getting-started  # 支持多级目录，会自动创建 guides/
```

脚手架生成的 frontmatter 里 `title` 就是文件名，**记得改成真正的标题**。

### 3. Frontmatter

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` | ✅ | 文章标题 |
| `published` | ✅ | 发布日期，`YYYY-MM-DD` |
| `description` | 建议 | 一句话摘要，用于列表页、SEO 与 RSS |
| `tags` | 建议 | 字符串数组，如 `[前端, 主线]`。决定文章出现在哪些[主题页](#5-主线系列与主题模式) |
| `category` | 建议 | 分类，如 `公告`、`主线` |
| `updated` | | 最后更新日期 |
| `image` | | 封面图路径或 URL。填 `api` 表示随机封面（当前未启用） |
| `author` | | 作者署名，转载/翻译时填写原作者 |
| `sourceLink` | | 原文链接，转载/翻译时填写 |
| `licenseName` / `licenseUrl` | | 该文章自身的授权说明，两者一起填（只填名称时名称不会带链接）。不填则按站点默认的 CC BY-NC-SA 4.0 发布，见[内容约定](#内容约定) |
| `lang` | | 文章语言，如 `zh_CN` |
| `pinned` | | 是否置顶，默认 `false` |
| `draft` | | 是否草稿，默认 `false`。草稿在本地可见，生产构建会隐藏 |
| `comment` | | 是否开启评论区，默认 `true` |
| `password` / `passwordHint` | | 给文章加访问密码及提示 |

`prevTitle`、`prevSlug`、`nextTitle`、`nextSlug` 是构建时自动生成的上下篇信息，**不要手写**。

最小示例：

```yaml
---
title: 从零开始的 Git 入门
published: 2026-12-06
description: 面向完全没接触过 Git 的读者，一步一步学会提交与推送。
tags: [主线]
category: 主线
author: Fullstack
draft: false
---
```

### 4. 文件名与链接

文章 URL 由文件名决定：`hello-world.md` → `/posts/hello-world/`。因此：

- 文件名用小写英文与连字符（如 `git-basics.md`），避免中文、空格和特殊字符；
- 改名等于改链接，已发布的文章请尽量不要改名。

### 5. 主线系列与主题模式

- **主线探索模式**（`/mainline/`）：`tags` 中包含 `主线` 的文章会进入主线，顺序由**文件名末尾的数字**决定。约定命名为 `mainline-NNN.md`（如 `mainline-001.md`、`mainline-002.md`），三位数字方便插入新篇目。没有数字后缀的主线文章会排在最后，按发布时间升序。
- **主题模式**（`/topics/`）：`tags` 中包含主题对应标签的文章会出现在该主题页。现有主题：`前端`、`后端`、`AI`、`MC`。标签与主题的对应关系在 `src/config/topicConfig.ts`，需要新主题时在该文件里添加一项。

一篇文章可以同时打多个标签，例如 `tags: [主线, 前端]`。

### 6. 正文可用语法

基础 Markdown（GFM）之外，站点还支持：

| 语法 | 写法 |
| --- | --- |
| 代码高亮 | 围栏代码块标注语言，如 ```` ```ts ````，自带行号与复制按钮 |
| 数学公式 | 行内 `$...$`，块级 `$$...$$`（KaTeX） |
| 提示框 | `> [!NOTE]`、`> [!TIP]`、`> [!WARNING]`、`> [!CAUTION]`、`> [!IMPORTANT]` |
| 提示框（指令写法） | `:::note` … `:::`，可用类型见 `src/plugins/remark-directive-rehype.js` |
| Mermaid 图 | ```` ```mermaid ```` 代码块 |
| PlantUML 图 | ```` ```plantuml ```` 代码块 |
| GitHub 仓库卡片 | `::github{repo="owner/repo"}` |
| 图片网格 | 用 `[grid]` 与 `[/grid]` 包住多张图片 |
| 图片图注 | 写了 alt 文本的图片会自动渲染为带图注的 figure |

更多细节可参考 [Firefly 文档](https://docs-firefly.cuteleaf.cn/)。

### 7. 图片

- 图片请放在 `public/` 下（建议 `public/assets/images/posts/<文章名>/`），正文中用绝对路径引用：`![图注](/assets/images/posts/hello-world/demo.webp)`。**不要**放在 `src/content/posts/` 里，那里不会被构建复制，LQIP 脚本也会忽略该目录。
- 提交前先压缩，优先使用 WebP / AVIF，单张尽量控制在几百 KB 内。
- 引用外部图床时，确认链接可以公开访问且允许热链。
- 图片的版权要清楚：自己截图、自己画的、明确可用的开源素材都可以；不要直接搬运未授权的图片。

### 8. 提交前检查

```bash
pnpm dev     # 本地预览，确认排版、公式、图表、图片都正常
pnpm check   # Astro 类型与内容校验（CI 会跑 astro check + astro build）
```

只改文章的 PR 不需要 `pnpm lint` / `pnpm format`——Biome 不检查 Markdown。但如果你同时改了代码，请按文末的要求执行。

### 9. 提交方式

任选其一，两种方式对文章的要求完全一样（frontmatter、命名、标签、图片与内容约定见上文）。

#### 方式一：提交 PR（推荐）

1. 从 `master` 拉分支，一个 PR 只做一件事（一篇文章，或一个系列）。
2. Commit message 使用 [Conventional Commits](https://www.conventionalcommits.org/)，文章建议 `docs: 新增文章《标题》`，修改已有文章用 `docs: 修订文章《标题》`。
3. PR 描述里写清楚：文章主题、属于主线还是某个主题、是否有转载/引用来源，并附上本地预览截图。
4. 不要提交 `dist/`、`.astro/` 等构建产物。

#### 方式二：通过 Issue 投稿（不会用 Git 也没关系）

不想折腾本地环境、Git 或 PR？直接开一个 Issue，把文章丢过来就行，维护者会代为整理格式并提交，署名仍然是你的。

- 打开 [New issue](https://github.com/FullStack-IP/fullstackip-blog/issues/new/choose)，选择「**文章投稿**」表单，按提示填写即可。表单会依次收集：
  - **署名**：文章显示的作者名（必填），以及 GitHub ID（选填，方便 @ 你确认）。
  - **基本信息**：一句话摘要（必填）、标签（`主线` / `前端` / `后端` / `AI` / `MC` 可勾选，其他标签与分类填在补充项）、主线编号（选了主线才填，如 `002`）。
  - **正文**：直接粘贴 Markdown 原文（必填），不用写 frontmatter，维护者会按上面的字段补全。图片直接拖进正文输入框（或粘贴剪贴板里的截图）即可上传，也可以贴可公开访问的链接。
  - **来源**：原创 / 转载 / 翻译；转载或翻译请附原文链接与授权说明。
  - **授权确认**：勾选确认同意文章以 CC BY-NC-SA 4.0 发布（必填）。
- 提交后维护者会在 Issue 里和你确认细节（标题、标签、封面等），确认无误后整理成文并上线。
- 文章上线后署名归你；贡献者统计页正在建设中。

### 内容约定

- **授权**：博客内的文章默认以 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)（署名-非商业性使用-相同方式共享）授权发布，即文章页底部许可证一栏显示的内容。投稿即视为同意按该协议发布；转载、翻译或需要特殊授权的文章，请在 frontmatter 里填写 `licenseName` / `licenseUrl` 覆盖默认协议，并在正文开头说明来源与授权。
- 原创优先。转载或翻译请填写 `author`、`sourceLink`。
- 引用他人观点、数据或代码时注明出处；大段引用请先确认授权。
- 教程类文章尽量让零基础读者也能跟上：写清前置条件、给出可复现的步骤、说明命令在什么环境下执行。

---
