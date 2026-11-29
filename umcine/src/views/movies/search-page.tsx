"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type SubmitEvent } from "react";
import { searchMovies } from "../../api/movies/search-movies";
import { MovieSearchForm } from "../../components/movies/movie-search-form";
import { MovieSearchCard } from "../../components/movies/movie-search-card";
import Pagination from "../../components/movies/pagination";

export function SearchPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get("query") ?? "";
  const pageParam = Number(searchParams.get("page") ?? "1");
  const currentPage = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;
  const normalizedQuery = query.trim();
  const [searchText, setSearchText] = useState(query);
  const [previousQuery, setPreviousQuery] = useState(query);

  if (previousQuery !== query) {
    setPreviousQuery(query);
    setSearchText(query);
  }

  const searchQuery = useQuery({
    queryKey: ["movies", "search", { query: normalizedQuery, page: currentPage }],
    queryFn: () => searchMovies({ query: normalizedQuery, page: currentPage }),
    enabled: normalizedQuery.length > 0,
    placeholderData: keepPreviousData,
  });

  const searchResults = searchQuery.data?.results ?? [];
  const [pagination, setPagination] = useState({
    query: normalizedQuery,
    totalPages: 0,
  });

  const totalPages =
    searchQuery.data?.total_pages ??
    (pagination.query === normalizedQuery ? pagination.totalPages : 0);

  if (
    pagination.query !== normalizedQuery ||
    pagination.totalPages !== totalPages
  ) {
    setPagination({ query: normalizedQuery, totalPages });
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextQuery = searchText.trim();
    const params = new URLSearchParams();
    if (nextQuery) params.set("query", nextQuery);
    const queryString = params.toString();
    router.push(queryString ? `/search?${queryString}` : "/search", {
      scroll: false,
    });
  }

  function handleClear() {
    setSearchText("");
  }

  return (
    <main>
      {!normalizedQuery ? (
        <section className="flex min-h-[430px] items-center justify-center px-5">
          <div className="w-full max-w-[790px]">
            <h1 className="mb-6 text-center text-[46px] font-bold leading-[44px] tracking-[-2.3px]">
              어떤 영화를 찾고 있나요?
            </h1>

            <MovieSearchForm
              variant="initial"
              searchText={searchText}
              onSearchTextChange={setSearchText}
              onSubmit={handleSubmit}
              onClear={handleClear}
            />
          </div>
        </section>
      ) : (
        <section className="mx-auto w-full max-w-[1360px] px-6 py-8 lg:px-10">
          <h1 className="mb-5 text-[38px] font-bold leading-[44px] tracking-[-1.7px]">
            영화 검색
          </h1>
          <MovieSearchForm
            variant="results"
            searchText={searchText}
            onSearchTextChange={setSearchText}
            onSubmit={handleSubmit}
            onClear={handleClear}
          />

          {/* 검색 결과 제목 */}
          <div className="flex items-center justify-between border-b border-[#DCE0E6] py-5">
            <h2 className="text-[18px] font-bold">
              ‘{query}’ 검색 결과
            </h2>

            <p className="text-[12px] text-[#969DA8]">
              {searchQuery.isSuccess && (
                <>영화 {searchResults.length}편 · {currentPage}페이지</>
              )}
            </p>
          </div>

          {searchQuery.isPending ? (
            <div role="status" className="py-20 text-center text-[#969DA8]">
              검색 결과를 불러오는 중이에요.
            </div>
          ) : searchQuery.isError ? (
            <div role="alert" className="py-20 text-center text-red-500">
              {searchQuery.error.message}
            </div>
          ) : searchQuery.isSuccess && searchResults.length === 0 ? (
            <div className="py-20 text-center text-[#969DA8]">
              검색 결과가 없어요.
            </div>
          ) : (
            <ul className="grid grid-cols-1 gap-x-10 lg:grid-cols-2">
              {searchResults.map((movie) => (
                <MovieSearchCard key={movie.id} movie={movie} />
              ))}
            </ul>
          )}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => {
                const params = new URLSearchParams({ query, page: String(page) });
                router.push(`/search?${params.toString()}`, { scroll: false });
              }}
            />
          )}
        </section>
      )}
    </main>
  );
}
