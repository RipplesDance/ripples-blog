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

## Routes

- `/`: Home
- `/about`: About (also supports direct visits and refreshes)
- Other paths: 404 / Not found

Navigation uses the browser History API. The Hero text and main content finish
their exit animation before the next page enters. Shared images, waves and Profile
stay mounted. Reduced-motion preferences skip these animations.

`src/hooks/usePageNavigation.js` handles navigation and transition state;
`src/styles/page-transitions.css` controls animation timing and movement.

Vite's development and preview servers support these routes. When deploying the
build to a web server, serve `index.html` for frontend routes while keeping asset
requests intact. For example, an Nginx frontend location can use:

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

Keep backend/API locations separate from this frontend fallback.

## Articles

Homepage cards use only `mockArticles` from `src/mocks/home.js`. They display
sample titles, summaries, images, categories and dates, without article links.
`src/components/home/PostMeta.jsx` displays each card's category and date.

Existing Markdown files remain in `src/content/articles/` for later development.
They are not loaded or rendered. Article loading, detail pages and body statistics
have been removed. Unknown paths display `src/components/common/NotFound.jsx`.
