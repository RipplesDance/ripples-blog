# Ripples Blog

Build with React and javascrip. It is my personal blog but still developing:);

## Run

Node.js 22.20v or higehr version

```bash
npm install
npm run dev
```

## Pages and components

```text
src/
  App.jsx                 Handle page changing and language and title
  App.css                 Style for site frame
  pages/
    HomePage.jsx          Assembly components for home page
    HomePage.css          Style for home page
    AboutPage.jsx         Components for about page
    AboutPage.css         Style for about page
  components/
    layout/               Shared site header and footer.
    home/                 Home components
    about/                About components
  mocks/
    site.js               共享导航与页脚文案
    profile.js            共享个人资料、头像与双语简介
    home.js               首页文案、模拟文章与分类
    about.js              About 双语内容与配图
  styles/
    tokens.css            Css varaiables
    global.css            Global settings
```
