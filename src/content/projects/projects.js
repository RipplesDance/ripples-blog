export const projects = [
  {
    slug: "blog",
    status: "developing", // "developing" | "planning" | "maintaining" | "archived"
    date: "2027-12-10",
    cover: "/images/projects/blog.jpg",
    tech: ["React", "Node.js", "Docker", "Tailwind CSS"],
    githubUrl: "https://github.com/RipplesDance",
    i18n: {
      zh: {
        title: "我的个人博客",
        description:
          "这个博客建造于2027年12月10日，目前仍在开发中，博客中会记录开发中遇到的任何bug以及优化灵感等不限。平时也会发教程，分享心情等文章。本网站使用React,node.js, Tailwind CSS 与 docker共同搭建。",
      },
      en: {
        title: "My Personal Blog",
        description: "Built on Dec 10, 2027……",
      },
    },
  },
];
