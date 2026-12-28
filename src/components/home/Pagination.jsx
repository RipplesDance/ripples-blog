// 只返回页码和省略号，箭头直接写在组件里
function getPageItems(current, total) {
  if (total <= 6) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages = [...new Set([1, current - 1, current, current + 1, total])]
    .filter((p) => p >= 1 && p <= total)
    .sort((a, b) => a - b);

  return pages.flatMap((p, i) =>
    i > 0 && p - pages[i - 1] > 1 ? ["...", p] : [p],
  );
}

function PageButton({ active = false, ...props }) {
  const variant = active
    ? "size-7.5 bg-(--pink) text-white"
    : "size-9 bg-transparent hover:bg-(--light-pink) hover:text-white";

  return (
    <button
      type="button"
      aria-current={active ? "page" : undefined}
      className={`flex items-center justify-center rounded-full border-0 transition-all duration-300 cursor-pointer disabled:pointer-events-none disabled:opacity-40 ${variant}`}
      {...props}
    />
  );
}

export default function Pagination({ page, totalPage, onChange }) {
  return (
    <nav className="mt-3 flex items-center justify-center gap-6">
      <PageButton disabled={page <= 1} onClick={() => onChange(page - 1)}>
        {"<"}
      </PageButton>

      {getPageItems(page, totalPage).map((item, i) =>
        item === "..." ? (
          <span
            key={`ellipsis-${i}`}
            className="flex size-9 items-center justify-center"
          >
            ...
          </span>
        ) : (
          <PageButton
            key={item}
            active={item === page}
            onClick={() => onChange(item)}
          >
            {item}
          </PageButton>
        ),
      )}

      <PageButton
        disabled={page >= totalPage}
        onClick={() => onChange(page + 1)}
      >
        {">"}
      </PageButton>
    </nav>
  );
}
