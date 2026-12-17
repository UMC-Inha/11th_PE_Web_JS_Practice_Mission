import { cn } from "../../utils/cn";

// 한 번에 보여줄 페이지 번호 개수
const VISIBLE_PAGES = 5;

type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export function Pagination({
  page,
  totalPages,
  onPageChange,
}: PaginationProps) {
  // 현재 페이지가 가운데 오도록 하되, 첫/마지막 페이지를 넘지 않게 함
  const startPage = Math.max(
    1,
    Math.min(page - Math.floor(VISIBLE_PAGES / 2), totalPages - VISIBLE_PAGES + 1),
  );
  const pages = Array.from(
    { length: Math.min(VISIBLE_PAGES, totalPages) },
    (_, index) => startPage + index,
  );

  return (
    <nav
      aria-label="영화 목록 페이지"
      className="flex items-center justify-center gap-3 self-stretch"
    >
      <button
        type="button"
        aria-label="이전 페이지"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="cursor-pointer text-[#606774] disabled:cursor-default disabled:text-[#D9E5FF]"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-6"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
        </svg>
      </button>

      <div className="flex items-center gap-1">
        {pages.map((pageNumber) => (
          <button
            key={pageNumber}
            type="button"
            aria-current={pageNumber === page ? "page" : undefined}
            onClick={() => onPageChange(pageNumber)}
            className={cn(
              "flex size-9 cursor-pointer items-center justify-center rounded-[7px] text-[13px] leading-4 font-bold",
              pageNumber === page
                ? "bg-[#17191E] text-white"
                : "text-[#606774]",
            )}
          >
            {pageNumber}
          </button>
        ))}
      </div>

      <button
        type="button"
        aria-label="다음 페이지"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className="cursor-pointer text-[#606774] disabled:cursor-default disabled:text-[#D9E5FF]"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-6"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
        </svg>
      </button>
    </nav>
  );
}
