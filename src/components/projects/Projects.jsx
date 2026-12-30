import { useTranslation } from "react-i18next";
import { Link } from "react-router";

export default function Projects({ projects }) {
  const { t, i18n } = useTranslation();

  return projects.map((project) => {
    return (
      <div
        className="group overflow-hidden rounded-xl bg-white shadow-sm "
        data-status={project.status}
        key={project.i18n[i18n.resolvedLanguage].title}
      >
        <div className="aspect-video w-full overflow-hidden relative">
          <img
            src={project.cover}
            className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <span className="absolute -right-11 top-5 z-10 w-40 rotate-45 bg-amber-500 py-1 text-center text-sm font-bold text-white shadow-sm">
            {t(`projects.status.${project.status}`)}
          </span>
        </div>
        <div className="p-4">
          <h2 className="text-xl font-bold">
            {project.i18n[i18n.resolvedLanguage].title}
          </h2>
          <div className="mt-2 flex items-center justify-between gap-2 text-sm text-zinc-500">
            <time className="flex gap-1">
              <img
                src="public/images/icons/lucide/calendar-days.svg"
                width={12}
                height={12}
              />
              {project.date}
            </time>
            <span className="flex gap-1">
              <img
                src="public/images/icons/lucide/wand-sparkles.svg"
                width={12}
                height={12}
              />
              {project.tech.join(" | ")}
            </span>
          </div>
        </div>
        <div className="px-4 pb-4">
          <p className="text-sm">
            {project.i18n[i18n.resolvedLanguage].description}
          </p>
        </div>
        <div className="px-4 py-4 flex justify-between">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={t("projects.checkOnGithub")}
          >
            <img src="public/images/icons/github.svg" width={24} height={24} />
          </a>
          <Link to={"/projects/blog"} className="hover:text-(--light-pink)">
            {t("projects.details")} &gt;
          </Link>
        </div>
      </div>
    );
  });
}
