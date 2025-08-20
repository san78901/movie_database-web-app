import type { SearchResult } from "../types";

export async function getSearch(
  searchValue: string,
  pageNo: string,
  language: string
) {
  try {
    const req = await fetch(
      `https://api.themoviedb.org/3/search/multi?query=${searchValue}&include_adult=false&language=${language}&page=${pageNo}`,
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
    const res = (await req.json()) as SearchResult;
    return res;
  } catch (error) {
    console.log(error);
  }
}
