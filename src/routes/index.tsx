import { Await, createFileRoute } from "@tanstack/react-router";
import HomeSection from "../components/TrendingHomeSection";
import { getMovies, getTrending, getTvShows } from "../utils/fetchData";
import MoviesHomeSection from "../components/MoviesHomeSection";
import TvShowHomeSection from "../components/TvShowHomeSection";

export const Route = createFileRoute("/")({
  loader: async ({ context }) => {
    const trending = await getTrending(context.language);
    const movie = getMovies(context.language);
    const tvShow = getTvShows(context.language);

    return { trending, movie, tvShow };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { trending, movie, tvShow } = Route.useLoaderData();

  return (
    <header>
      {trending && <HomeSection item={trending} />}

      <Await promise={movie} fallback={<h3>Loading...</h3>}>
        {(movie) => {
          return movie && <MoviesHomeSection movieItem={movie} />;
        }}
      </Await>

      <Await promise={tvShow} fallback={<h3>Loading...</h3>}>
        {(tvShow) => {
          return tvShow && <TvShowHomeSection tvShowItem={tvShow} />;
        }}
      </Await>
    </header>
  );
}
