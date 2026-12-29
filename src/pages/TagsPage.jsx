import { getTopTags, getArticleStatus } from "../content/articles/articles";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import Statement from "../components/category/Statement";

export default function TagsPage() {
  const { t, i18n } = useTranslation();
  const tags = getTopTags(i18n.resolvedLanguage ?? "en");
  const top3Tags = tags.slice(0, 3);
  const restCategories = tags.slice(3);
  console.log(top3Tags);
  return (
    <section className="px-5 py-5">
      <Statement></Statement>
      <div className="flex gap-1 items-baseline flex-wrap">
        {top3Tags.map((category) => {
          return (
            <Link
              className="group hover:bg-(--light-pink) rounded-full px-2 py-1 transition-color duration-300"
              key={category[0]}
              to={`/tag/${category}`}
            >
              <span className="text-2xl text-(--dark-pink) mx-2 group-hover:text-white ">
                {category[0]}
              </span>
              <span className="text-sm">{category[1]}</span>
            </Link>
          );
        })}
        {restCategories.map((category) => {
          return (
            <Link
              className="group hover:bg-(--light-pink) rounded-full px-2 py-2 transition-color duration-300"
              key={category[0]}
              to={`/tag/${category}`}
            >
              <span className="text-gray-600 text-lg mx-2 group-hover:text-white">
                {category[0]}
              </span>
              <span className="text-sm">{category[1]}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
