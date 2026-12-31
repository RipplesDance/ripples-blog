import Filter from "../components/projects/Filter";
import Bookmarks from "../components/bookmarks/Bookmarks";
import { useState } from "react";
import { bookmarks } from "../content/bookmarks/bookmarks";
import { useTranslation } from "react-i18next";

export default function BookmarkPage() {
  const { t, i18n } = useTranslation();
  const status = [
    { value: "all", key: "bookmarks.all" },
    { value: "tools", key: "bookmarks.tools" },
    { value: "documents", key: "bookmarks.documents" },
    { value: "resources", key: "bookmarks.resources" },
    { value: "design", key: "bookmarks.design" },
  ];

  const [current, setCurrent] = useState("all");

  function filterLinks(current) {
    if (current === "all") return bookmarks;
    return bookmarks.filter((bookmark) => bookmark.category === current);
  }

  return (
    <section>
      <h2 className="text-3xl ">{t("bookmarks.head")}</h2>
      <Filter pairs={status} current={current} onFilter={setCurrent}></Filter>
      <div className="grid grid-cols-3 gap-4">
        <Bookmarks bookmarks={filterLinks(current)}></Bookmarks>
      </div>
    </section>
  );
}
