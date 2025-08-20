import type {
  DataResponse,
  MovieDataResponse,
  TvShowDataResponse,
} from "../types";

export async function getTrending(language: string) {
  try {
    const req = await fetch(
      `https://api.themoviedb.org/3/trending/all/day?language=${language}`,
      {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_KEY}`,
        },
      }
    );
    if (!req.ok) {
      throw new Error(`response was not ok , ${req.statusText}`);
    }
    const res = (await req.json()) as DataResponse;
    return res.results.slice(0, 10);
  } catch (error) {
    console.log(error);
  }
}

export async function getMovies(language: string) {
  try {
    const req = await fetch(
      `https://api.themoviedb.org/3/movie/popular?language=${language}&page=1`,
      {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_KEY}`,
        },
      }
    );
    if (!req.ok) {
      throw new Error(`response was not ok , ${req.statusText}`);
    }
    const res = (await req.json()) as MovieDataResponse;
    return res.results;
  } catch (error) {
    console.log(error);
  }
}

export async function getTvShows(language: string) {
  try {
    const req = await fetch(
      `https://api.themoviedb.org/3/discover/tv?language=${language}&page=1`,
      {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_KEY}`,
        },
      }
    );
    if (!req.ok) {
      throw new Error(`response was not ok , ${req.statusText}`);
    }
    const res = (await req.json()) as TvShowDataResponse;
    return res.results;
  } catch (error) {
    console.log(error);
  }
}
