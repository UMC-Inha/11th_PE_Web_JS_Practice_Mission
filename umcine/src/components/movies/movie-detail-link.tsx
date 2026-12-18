"use client";

import type { ComponentProps } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { movieDetailQueryOptions } from "../../api/movies/movie-detail-query";
import { getMovieDetailErrorMessage } from "../../utils/movies/get-movie-detail-error-message";

type MovieDetailLinkProps = Omit<
  ComponentProps<typeof Link>,
  "href" | "onNavigate"
> & { movieId: number };

// Only the most recently selected movie may finish a pending navigation.
let latestNavigation = 0;

export function MovieDetailLink({ movieId, ...props }: MovieDetailLinkProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const href = `/movies/${movieId}`;

  return (
    <Link
      {...props}
      href={href}
      onNavigate={async (event) => {
        event.preventDefault();
        const navigation = ++latestNavigation;
        const previousUrl = window.location.href;
        const isCurrentNavigation = () =>
          navigation === latestNavigation && window.location.href === previousUrl;

        try {
          // Keep the current page mounted until the detail cache is ready.
          await queryClient.fetchQuery(movieDetailQueryOptions(movieId));
        } catch (error) {
          if (isCurrentNavigation()) alert(getMovieDetailErrorMessage(error));
          return;
        }

        if (isCurrentNavigation()) router.push(href);
      }}
    />
  );
}
