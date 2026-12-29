import { getTopTags } from "../content/articles/articles";
import { useTranslation } from "react-i18next";
import Statement from "../components/category/Statement";
import TopTags from "../components/category/TopTags";
import Tags from "../components/category/Tags";

export default function TagsPage() {
  const { t, i18n } = useTranslation();
  const tags = getTopTags(i18n.resolvedLanguage ?? "en");
  const top3Tags = tags.slice(0, 3);
  const restTags = tags.slice(3);
  console.log(top3Tags);
  return (
    <section className="px-5 py-5">
      <Statement></Statement>
      <div className="flex gap-1 items-baseline flex-wrap">
        <TopTags tags={top3Tags}></TopTags>
        <Tags tags={restTags}></Tags>
      </div>
    </section>
  );
}
