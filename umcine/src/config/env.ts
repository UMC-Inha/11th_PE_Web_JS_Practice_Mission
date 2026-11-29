const tmdbApiBaseUrl = process.env.NEXT_PUBLIC_TMDB_API_BASE_URL;
const tmdbAccessToken = process.env.NEXT_PUBLIC_TMDB_ACCESS_TOKEN;

if (!tmdbApiBaseUrl || !tmdbAccessToken) {
  throw new Error("TMDB 환경변수가 필요해요.");
}

export const env = {
  tmdbApiBaseUrl,
  tmdbAccessToken,
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || "",
};

export class ApiConfigurationError extends Error {
  constructor() {
    super(
      "개발용 API 주소가 설정되지 않았어요. .env.local에 NEXT_PUBLIC_API_BASE_URL을 설정하고 개발 서버를 재시작해 주세요.",
    );
    this.name = "ApiConfigurationError";
  }
}

export function assertApiConfigured() {
  if (
    process.env.NODE_ENV === "development" &&
    !env.apiBaseUrl.trim()
  ) {
    throw new ApiConfigurationError();
  }
}