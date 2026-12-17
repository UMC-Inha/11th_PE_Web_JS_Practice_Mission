"use client";

import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getMovies } from "../../api/movies/get-movies";
import { MovieGrid } from "../../components/movies/movie-grid";
import { Pagination } from "../../components/movies/pagination";
import { getTmdbImageUrl } from "../../utils/movies/tmdb-images";

// TMDB 목록 API는 500페이지까지만 요청할 수 있음
const MAX_TMDB_PAGE = 500;

export function MovieListPage() {
  const [page, setPage] = useState(1);

  const moviesQuery = useQuery({
    queryKey: ["movies", "list", { page }],
    queryFn: () => getMovies({ page }),
    // 다음 페이지를 불러오는 동안 이전 목록을 유지해 화면이 깜빡이지 않게 함
    placeholderData: keepPreviousData,
  });

  const movies = moviesQuery.data?.results ?? [];
  const totalPages = Math.min(
    moviesQuery.data?.total_pages ?? 1,
    MAX_TMDB_PAGE,
  );
  const pagedMovies = movies.map((movie) => ({
    id: movie.id,
    title: movie.title,
    originalTitle: movie.original_title,
    overview: movie.overview,
    tagline: "",
    posterPath: getTmdbImageUrl(movie.poster_path),
    backdropPath: getTmdbImageUrl(movie.backdrop_path),
    releaseDate: movie.release_date,
    genres: [],
    runtime: "",
  }));

  return (
    <main className="mx-auto flex max-w-[1440px] flex-col items-start gap-5 px-20 py-6">
      <h1 className="text-[38px] leading-[44px] font-bold tracking-[-1.71px] text-[#17191E]">
        인기있는 영화
      </h1>
      {moviesQuery.isPending ? (
        <p className="self-stretch py-20 text-center text-sm text-[#606774]">
          영화 목록을 불러오는 중이에요.
        </p>
      ) : moviesQuery.isError ? (
        <p className="self-stretch py-20 text-center text-sm text-[#606774]">
          영화 목록을 불러오지 못했어요.
        </p>
      ) : movies.length === 0 ? (
        <p className="self-stretch py-20 text-center text-sm text-[#606774]">
          표시할 영화가 없어요.
        </p>
      ) : (
        <>
          <MovieGrid movies={pagedMovies} />
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </main>
  );
}
