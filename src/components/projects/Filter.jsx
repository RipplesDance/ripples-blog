import { useTranslation } from "react-i18next";

const status = [
  { value: "all", key: "projects.status.all" },
  { value: "developing", key: "projects.status.developing" },
  { value: "planning", key: "projects.status.planning" },
  { value: "maintaining", key: "projects.status.maintaining" },
  { value: "archived", key: "projects.status.archived" },
];

export default function Filter({ current = "all", onFilter }) {
  const { t } = useTranslation();

  return (
    <div className="my-4 flex flex-wrap items-center gap-2">
      {status.map(({ value, key }) => {
        const isActive = current === value;
        return (
          <button
            key={value}
            aria-pressed={isActive}
            onClick={() => onFilter?.(value)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-200 ${
              isActive
                ? "bg-(--light-pink) text-white"
                : "bg-transparent text-zinc-700 hover:bg-(--pink) hover:text-white"
            }`}
          >
            {t(key)}
          </button>
        );
      })}
    </div>
  );
}
