# 图片素材库

本目录收集 CC0 / 公有领域的非生成式 AI 图片。当前主页已选用其中的现代手绘作品；适合网页加载的处理版本存于相邻的 `../home/` 目录。

共 **1000 张**，图片文件合计 **425,874,090 字节（约 406 MiB）**：1 张动漫少女、54 张现代插画背景、945 张传统日式风景。

按用户确认的范围，除了现代动漫、插画背景，也包含传统日式手绘风景（浮世绘）。传统版画是历史作品的数字化图像，不标注为现代动漫插画。

## 分类

| 目录 | 数量 | 内容 |
| --- | ---: | --- |
| `anime-girls/` | 1 | 动漫少女插画 |
| `modern-backgrounds/japanese-ink/` | 3 | 现代日式水墨插画背景 |
| `modern-backgrounds/nature/` | 2 | 现代自然环境概念插画 |
| `modern-backgrounds/handpainted-nature/` | 43 | 现代手绘自然场景，含作者发布的光照、时段变体 |
| `modern-backgrounds/painted-forest/` | 3 | 纸上手绘后扫描的森林和草地 |
| `modern-backgrounds/urban/` | 1 | 现代城市概念插画 |
| `modern-backgrounds/manga-architecture/` | 2 | 人工制作的漫画风建筑渲染，不是纯手绘 |
| `traditional-landscapes/mountains-valleys/` | 92 | 山岳、富士山和山谷 |
| `traditional-landscapes/water-coasts/` | 182 | 海浪、江河、湖泊和海岸 |
| `traditional-landscapes/towns-architecture/` | 122 | 街镇、桥梁、寺社和建筑 |
| `traditional-landscapes/seasons-weather/` | 115 | 四季、雨雪、月色和暮景 |
| `traditional-landscapes/flowers-birds/` | 92 | 花木和花鸟 |
| `traditional-landscapes/travel-scenery/` | 342 | 驿路、旅行与其他风景 |

传统作品的主题分类依据馆藏标题和主题标签；一张图可能包含多个主题，目前只存放一份。现代素材使用作者公开的 PNG / JPEG；馆藏图片使用官方 IIIF 提供的 843 像素宽 JPEG，不裁切、不用 AI 放大。

## 清单和使用

`manifest.json` 是完整清单，包含实际下载数量、各分类数量，以及每张图片的标题、作者、年代、来源页、下载地址、许可依据、非 AI 来源依据、尺寸、字节数和 SHA-256。

`museum-provenance.json` 保存下载完成后逐件复核的博物馆原始元数据，包括 `is_public_domain`、创作年代和对应图片 ID。

在 React 中使用清单中的 `path`，不需要 import 图片文件：

```jsx
<img
  src="/images/library/anime-girls/oksmith-anime-girl.png"
  alt="Anime girl illustration"
/>
```

文件名中的 `aic-数字` 是芝加哥艺术博物馆的馆藏编号，可在清单中查询其来源。请保留清单和许可记录，便于后续维护。

## 来源核验

- 传统日式作品：芝加哥艺术博物馆开放馆藏。仅选取 `is_public_domain: true`、有图片、创作年代截至 1900 年且符合风景主题的指定艺术家作品；由物理馆藏、艺术家和历史年代支持非 AI 来源。
- 现代插画：OpenGameArt 原始素材页的 CC0 标记，以及作者的手绘或制作工具说明；2019 年的概念插画同时有早期发布日期记录。
- 动漫少女：Wikimedia Commons / Open Clipart 来源，文件记录为 2018 年，许可为 CC0。
- 现代自然手绘：heartpunch! 和 Clifton Lambert 的发布页均明确标注 CC0、未使用生成式 AI。heartpunch! 的原始包包含 6 个场景、43 个由作者绘制的光照或时段变体，本项目没有另行生成变体。
- 人工创作依据是来源记录和作者说明，没有使用不可靠的“AI 检测分数”代替来源核验。

`LICENSES.md` 保存统一许可链接和各来源说明。这些记录只适用于本目录，不适用于上一级此前使用的主题图片。

## 补下载和校验

在项目根目录执行（需要 Node.js 22.20+ 和网络）：

```bash
node scripts/collect-image-library.mjs --limit=1000
node scripts/collect-image-library.mjs --verify
```

如需联网重新核对馆藏的公有领域标记和图片 ID，可执行 `node scripts/collect-image-library.mjs --verify-sources`。

下载器仅有一个下载任务，至少间隔 1.1 秒请求，失败会重试；已在清单中的图片会跳过。馆藏候选缓存存于被 Git 忽略的 `.cache/image-library/`。校验会检查文件格式、尺寸、文件大小、来源记录、SHA-256，以及是否存在内容完全相同的文件。

额外现代素材的原始来源记录在 `scripts/additional-image-sources.json`。itch.io 原图使用临时下载地址，因此记录原始发布页、原包文件名或文件编号。若图片及本地缓存都丢失，需要从作者页面重新下载：heartpunch! 原包解压到 `.cache/image-library/heartpunch-extracted/`；Clifton Lambert 三张原图按清单中的 `cachedSource` 路径放回缓存。

去重包含馆藏图片 ID、规范化标题和文件哈希；不同系列中同一地点的不同版画可能同时保留。
