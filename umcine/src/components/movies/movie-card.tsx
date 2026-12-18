import { MovieDetailLink } from "./movie-detail-link";
import { BookmarkButton } from "../bookmark-button";

export interface MovieCardData {
  id: number;
  title: string;
  posterPath: string | null;
  releaseDate: string;
}

interface MovieCardProps {
  movie: MovieCardData;
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <article className="min-w-0">
      <div className="relative">
        <MovieDetailLink
          movieId={movie.id}
          aria-label={`${movie.title} 상세보기`}
        >
          {movie.posterPath ? (
            <img
              src={movie.posterPath}
              alt={`${movie.title} 포스터`}
              className="h-[274px] w-full rounded-[10px] object-cover"
            />
          ) : (
            <div className="flex h-[274px] items-center justify-center rounded-[10px] bg-gray-100 text-[#969DA8]">
              포스터 없음
            </div>
          )}
        </MovieDetailLink>

        <BookmarkButton movieId={movie.id} />
      </div>

      <MovieDetailLink movieId={movie.id}>
        <h2 className="mt-2 text-[14px] font-bold">{movie.title}</h2>
      </MovieDetailLink>

      <p className="text-[12px] text-[#969DA8]">{movie.releaseDate}</p>
    </article>
  );
}
