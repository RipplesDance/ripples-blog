import Filter from "../components/projects/Filter";

export default function BookmarkPage() {
  const status = [
    { value: "all", key: "bookmarks.all" },
    { value: "tools", key: "bookmarks.tools" },
    { value: "documents", key: "bookmarks.documents" },
    { value: "resources", key: "bookmarks.resources" },
    { value: "design", key: "bookmarks.design" },
  ];
  return (
    <section>
      <h2 className="text-3xl ">我的收藏网站</h2>
      <Filter pairs={status}></Filter>
      <div className="grid grid-cols-3 gap-4">
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex gap-2 px-4 py-3 items-center rounded-2xl shadow-sm bg-white transition-all duration-200 hover:border-(--light-pink) border-1 border-zinc-200/80 hover:shadow-lg "
        >
          <div className=" size-14 overflow-hidden rounded-xl bg-zinc-100 p-1.5">
            <img
              className="size-full rounded-full group-hover:scale-105  transition-all duration-200"
              src="images/icons/github.svg"
              alt="github icon"
            />
          </div>
          <div>
            <p className="text-sm font-bold group-hover:text-(--pink) transition-color duration-200">
              Github
            </p>
            <p className="text-sm">全球最大代码托管平台</p>
          </div>
        </a>
      </div>
    </section>
  );
}
