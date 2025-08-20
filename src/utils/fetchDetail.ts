import type { MovieDetailResponse, TvShowDetailResponse } from "../types";

export async function getMovie(
  language: string,
  post: string,
  mediaType: string
): Promise<MovieDetailResponse | undefined> {
  try {
    const req = await fetch(
      `https://api.themoviedb.org/3/${mediaType}/${post}?append_to_response=videos%2C%20images&language=${language}`,
      {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_KEY}`,
        },
      }
    );
    if (!req.ok) {
      throw new Error(`${req.status} ${req.statusText}`);
    }
    const res = (await req.json()) as MovieDetailResponse;
    return res;
  } catch (error) {
    console.log(error);
  }
}

export async function getTVShow(
  language: string,
  post: string,
  mediaType: string
) {
  try {
    const req = await fetch(
      `https://api.themoviedb.org/3/${mediaType}/${post}?append_to_response=videos%2C%20images&language=${language}`,
      {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_KEY}`,
        },
      }
    );

    if (!req.ok) {
      throw new Error(`${req.status} ${req.statusText}`);
    }
    const res = (await req.json()) as TvShowDetailResponse;
    return res;
  } catch (error) {
    console.log(error);
  }
}
