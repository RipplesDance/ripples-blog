import { useTranslation } from "react-i18next";
import Projects from "../components/projects/Projects";
import Filter from "../components/projects/Filter";
import { useState } from "react";
import { projects } from "../content/projects/projects";

export default function ProjectsPage() {
  const { t, i18n } = useTranslation();
  const [current, setCurrent] = useState("all");

  const status = [
    { value: "all", key: "projects.status.all" },
    { value: "developing", key: "projects.status.developing" },
    { value: "planning", key: "projects.status.planning" },
    { value: "maintaining", key: "projects.status.maintaining" },
    { value: "archived", key: "projects.status.archived" },
  ];

  const filterClick = function (status) {
    if (status === "all") return projects;
    const filteredProject = projects.filter(
      (project) => project.status === status,
    );
    return filteredProject;
  };
  return (
    <section>
      <h2 className="text-3xl">{t("projects.head")}</h2>
      <Filter current={current} onFilter={setCurrent} pairs={status}></Filter>
      <div className="grid grid-cols-2 gap-4">
        <Projects projects={filterClick(current)}></Projects>
      </div>
    </section>
  );
}
