import { queryOptions } from "@tanstack/react-query";
import { getMovieDetail } from "./get-movie-detail";

export function movieDetailQueryOptions(movieId: number) {
  return queryOptions({
    queryKey: ["movies", "detail", movieId],
    queryFn: () => getMovieDetail(movieId),
    staleTime: 5 * 1000,
    gcTime: 300 * 1000,
  });
}
