# Ripples Blog

React、JavaScript 和原生 CSS 实现的个人开发者博客，包含 Home 和 About 两个页面。默认显示英文，通过 EN / 中文按钮切换全部展示文案；切换页面时保留当前语言。

## 运行

需要 Node.js 22.20 或更高版本。

```bash
npm install
npm run dev
```

生产构建：`npm run build`。预览构建：`npm run preview`。

## 页面和组件

```text
src/
  App.jsx                 页面切换、全局语言、页面标题
  App.css                 应用外层布局
  pages/
    HomePage.jsx          组合首页组件
    HomePage.css          首页布局
    AboutPage.jsx         组合 About 组件
    AboutPage.css         About 页面布局
  components/
    layout/               共享页头、语言切换、页脚
    home/                 HomeHero、PostCard、CategoryCard、Profile
    about/                AboutIntro、AboutFocus、AboutNotes
  mocks/
    site.js               共享导航与页脚文案
    profile.js            共享个人资料、头像与双语简介
    home.js               首页文案、模拟文章与分类
    about.js              About 双语内容与配图
  styles/
    tokens.css            全局设计变量
    global.css            基础重置、字体和默认样式
```

页面组件负责布局组合，展示组件负责自己的内容区块；语言状态只保留在 `App`，通用组件不会导入某个页面的模拟数据。

Home 使用 `#/`，About 使用 `#/about`，通过原生哈希导航支持刷新、浏览器前进和后退，不需要额外路由依赖。导航只连接这两个页面，文章和社交图标仍为静态展示。

## CSS 管理

使用普通 CSS，每个组件在同目录引入自己的同名样式文件：

```text
components/about/
  AboutIntro.jsx
  AboutIntro.css
  AboutFocus.jsx
  AboutFocus.css
  AboutNotes.jsx
  AboutNotes.css
```

- `styles/tokens.css`：统一管理页面底色、强调色等设计变量。
- `styles/global.css`：只放基础重置、全局字体和默认元素规则，由 `main.jsx` 引入。
- `pages/*.css`：负责页面容器、分栏、区块排列和页面自身元素。
- `components/**/组件名.css`：负责该组件的外观、内部布局、动画及响应式规则，由对应 JSX 引入。

例如 `AboutIntro.jsx` 使用 `import './AboutIntro.css'` 和普通 `className="about-intro"`。类名沿用组件前缀，避免不同组件使用同名选择器。修改手机端样式时，直接查找对应组件 CSS 底部的媒体查询。

## 图片与内容

- `public/images/home/`：当前首页使用的手绘风景、头像和封面；原图来源及处理记录见 `sources.json`。
- `public/images/library/`：按类型分类的 CC0 / 公有领域图片素材库，包含动漫插画、现代插画背景及传统日式风景；来源、许可、非 AI 依据和文件校验值见该目录的 `manifest.json`。

当前文章、日期和分类均为模拟展示数据，不请求后端或数据库；后续可以用 API 返回的数据替换模拟记录。品牌保留为 Ripples，不使用示例站的身份和文章文案。

个人资料卡与 About 共用 `src/mocks/profile.js` 中的 `mockProfile` 数据。About 的正文可在 `src/mocks/about.js` 中修改；当前为可替换的示例简介，没有虚构工作年限、学历或任职经历。

Hero 使用三层 SVG 波形和 CSS 动画，不依赖动画库；系统启用“减少动态效果”时自动停止动画。

首页全部图片选自素材库中 heartpunch! 和 Clifton Lambert 的 CC0 手绘作品，已替换旧模板图片。使用原生图像工具进行裁切、缩放和 JPEG 压缩，没有使用生成式 AI；1000 张原始素材保留在 `public/images/library/`。

调整选图或输出尺寸可修改并运行 `scripts/prepare-home-images.ps1`。Hero 提供桌面与手机两种尺寸，其余图片按封面、分类和头像用途优化。
