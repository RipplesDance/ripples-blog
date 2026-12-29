import { Link } from "react-router";

export default function TopTags({ tags }) {
  return tags.map((tag) => {
    return (
      <Link
        className="group hover:bg-(--light-pink) rounded-full px-2 py-1 transition-color duration-300"
        key={tag[0]}
        to={`/tag/${tag[0]}`}
      >
        <span className="text-2xl text-(--dark-pink) mx-2 group-hover:text-white ">
          {tag[0]}
        </span>
        <span className="text-sm">{tag[1]}</span>
      </Link>
    );
  });
}
