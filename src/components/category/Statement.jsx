import { getTopTags, getArticleStatus } from "../../content/articles/articles";
import { useTranslation } from "react-i18next";

export default function Statement() {
  const { t, i18n } = useTranslation();
  const status = getArticleStatus(i18n.resolvedLanguage ?? "en");
  const categories = getTopTags(i18n.resolvedLanguage ?? "en");
  return (
    <div className="px-5 py-5 flex gap-12 items-center my-8">
      <span>
        {
          <span className="font-bold text-xl text-(--pink) mx-2">
            {status.tagNum}
          </span>
        }
        {t("tags.total")}
      </span>
      <span>
        {t("tags.frequent")}
        {
          <span className="font-bold text-xl text-(--pink) mx-2">
            {categories[0][0]}
          </span>
        }
      </span>
    </div>
  );
}
