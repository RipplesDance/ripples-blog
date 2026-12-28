import { Link } from "react-router";

export default function Dropdown({ links, headLink }) {
  console.log(links);
  console.log(headLink);
  const container =
    "invisible absolute left-1/2 top-full z-30 -translate-x-1/2 translate-y-1 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-has-[:focus-visible]:visible group-has-[:focus-visible]:translate-y-0 group-has-[:focus-visible]:opacity-100";
  return (
    <div className="group relative px-3 py-1">
      {headLink.to ? (
        <Link
          to={headLink.to}
          className="flex items-center rounded-full bg-transparent border-0 cursor-pointer"
        >
          {headLink.label}
        </Link>
      ) : (
        <button className="flex items-center rounded-full bg-transparent border-0 cursor-pointer">
          {headLink.label}
        </button>
      )}

      {/* 用 pt-2 而不是 mt-2，鼠标移向菜单时不会中断悬浮 */}
      <div className={container}>
        <ul className="w-40 rounded-2xl bg-(--light-pink) p-2 shadow-lg backdrop-blur">
          {links.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                className="flex items-center gap-3 rounded-xl hover:bg-(--pink) hover:text-white"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
