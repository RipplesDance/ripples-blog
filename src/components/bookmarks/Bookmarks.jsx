import { useTranslation } from "react-i18next";

export default function Bookmarks({ bookmarks }) {
  const { t, i18n } = useTranslation();

  return bookmarks.map((bookmark) => {
    return (
      <a
        key={bookmark.i18n[i18n.resolvedLanguage].name}
        href={bookmark.link}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex gap-2 px-4 py-3 items-center rounded-2xl shadow-sm bg-white transition-all duration-200 hover:border-(--light-pink) border-1 border-zinc-200/80 hover:shadow-lg "
      >
        <div className=" size-14 overflow-hidden rounded-xl bg-zinc-100 p-1.5">
          <img
            className="size-full rounded-full group-hover:scale-105  transition-all duration-200"
            src={bookmark.cover}
            alt={bookmark.coverAlt}
          />
        </div>
        <div>
          <p className="text-sm font-bold group-hover:text-(--pink) transition-color duration-200">
            {bookmark.i18n[i18n.resolvedLanguage].name}
          </p>
          <p className="text-sm">
            {" "}
            {bookmark.i18n[i18n.resolvedLanguage].description}
          </p>
        </div>
      </a>
    );
  });
}
