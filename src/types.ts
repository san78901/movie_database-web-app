export interface DataResponse {
  page: number;
  results: TrendingMovie[];
  total_pages: number;
  total_results: number;
}

export type TrendingMovie = {
  backdrop_path: string;
  id: number;
  original_title?: string;
  original_name?: string;
  overview: string;
  poster_path: string;
  media_type: string;
  adult: boolean;
  title?: string;
  name?: string;
  original_language: string;
  genre_ids: number[];
  popularity: number;
  first_air_date?: string;
  release_date?: string;
  video?: boolean;
  vote_average: number;
  vote_count: number;
};

export type MovieSection = {
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  id: number;
  original_language: string;
  original_title?: string;
  overview: string;
  popularity: number;
  poster_path: string;
  release_date: string;
  title?: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
};

export interface MovieDataResponse {
  page: number;
  results: MovieSection[];
  total_pages: number;
  total_results: number;
}

export interface TvShowDataResponse {
  page: number;
  results: TvShowSection[];
  total_pages: number;
  total_results: number;
}

export type TvShowSection = {
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  id: number;
  origin_country: string[];
  original_language: string;
  original_name?: string;
  overview: string;
  popularity: number;
  poster_path: string;
  first_air_date: string;
  name?: string;
  vote_average: number;
  vote_count: number;
};

export interface MovieDetailResponse {
  adult: boolean;
  backdrop_path: string;
  belong_to_collection: {
    id: number;
    name: string;
    poster_path: string;
    backdrop_path: string;
  } | null;
  budget: number;
  genres: DetailResponseGenres[];
  homepage: string;
  id: number;
  imdb_id: string;
  orignin_country: string[];
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  production_companies: DetailResponseProductionCompanies[];
  production_countries: DetailResponseProductionCountries[];
  release_date: string;
  revenue: number;
  runtime: number;
  spoken_language: DetailResponseSpokenLanguage[];
  status: string;
  tagline: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
  videos: {
    results: DataResponseVideosResults[];
  };
}

export type DetailResponseGenres = {
  id: number;
  name: string;
};

interface DetailResponseProductionCompanies {
  id: number;
  logo_path: string;
  name: string;
  origin_country: string;
}

interface DetailResponseProductionCountries {
  iso_3166_1: string;
  name: string;
}

interface DetailResponseSpokenLanguage {
  english_name: string;
  iso_639_1: string;
  name: string;
}

export interface DataResponseVideosResults {
  iso_639_1: string;
  iso_3166_1: string;
  name: string;
  key: string;
  site: string;
  size: number;
  type: string;
  official: boolean;
  published_at: string;
  id: string;
}

export interface TvShowDetailResponse {
  adult: boolean;
  backdrop_path: string;
  created_by: TvShowDataResponseCreatedBy[];
  episode_run_time: number[];
  first_air_date: string;
  genres: DetailResponseGenres[];
  homepage: string;
  id: number;
  in_production: boolean;
  languages: string[];
  last_air_date: string;
  last_episode_to_air: {
    id: number;
    name: string;
    overview: string;
    vote_average: number;
    vote_count: number;
    air_date: string;
    episode_number: number;
    episode_type: string;
    production_code: string;
    runtime: number;
    season_number: number;
    show_id: number;
    still_path: string;
  };
  name?: string;
  next_episode_to_air: {
    id: number;
    name: string;
    overview: string;
    vote_average: number;
    vote_count: number;
    air_date: string;
    episode_number: number;
    episode_type: string;
    production_code: string;
    runtime: null;
    season_number: number;
    show_id: number;
    still_path: string | null;
  };
  networks: TvShowDataResponseNetworks[];
  number_of_episodes: number;
  number_of_seasons: number;
  origin_country: string[];
  original_language: string;
  original_name: string;
  overview: string;
  popularity: number;
  poster_path: string;
  production_companies: TvShowDataResponseNetworks[];
  production_countries: DetailResponseProductionCountries[];
  seasons: TvShowDataResponseSeasons[];
  spoken_languages: DetailResponseSpokenLanguage[];
  status: string;
  tagline: string;
  type: string;
  vote_average: number;
  vote_count: number;
  videos: {
    results: DataResponseVideosResults[];
  };
}

type TvShowDataResponseCreatedBy = {
  id: number;
  created_id: string;
  name: string;
  original_name: string;
  gender: number;
  profile_path: string | null;
};

type TvShowDataResponseNetworks = {
  id: number;
  logo_path: string | null;
  name: string;
  origin_country: string;
};

type TvShowDataResponseSeasons = {
  air_date: string;
  episode_count: number;
  id: number;
  name: string;
  overview: string;
  poster_path: string;
  season_number: number;
  vote_average: number;
};

export interface RenderContentResponse {
  name?: string;
  genres: DetailResponseGenres[];
  backdrop_path: string;
  overview: string;
  original_title?: string;
  videos: {
    results: DataResponseVideosResults[];
  };
}

export interface SearchResult {
  page: number;
  results: SearchData[];
  total_pages: number;
  total_results: number;
}

export interface SearchData {
  adult: boolean;
  backdrop_path: string | null;
  id: number;
  name?: string;
  title?: string;
  original_name?: string;
  original_title?: string;
  overview: string;
  poster_path: string;
  media_type: string;
  original_language: string;
  genre_ids: Array<number>;
  popularity: number;
  first_air_date?: string;
  release_date?: string;
  video?: boolean;
  vote_average: number;
  vote_count: number;
  origin_country?: Array<string>;
}
