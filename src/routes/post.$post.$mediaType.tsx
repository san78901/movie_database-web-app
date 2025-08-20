import { createFileRoute } from "@tanstack/react-router";
import { getMovie, getTVShow } from "../utils/fetchDetail";
import DetailSectionTvShow from "../components/DetailSectionTvShow";
import DetailSectionMovie from "../components/DetailSectionMovie";

export const Route = createFileRoute("/post/$post/$mediaType")({
  component: RouteComponent,
  loader: ({ context, params }) => {
    if (params.mediaType == "movie") {
      return getMovie(context.language, params.post, params.mediaType);
    }

    return getTVShow(context.language, params.post, params.mediaType);
  },
});

function RouteComponent() {
  const { mediaType } = Route.useParams();
  const data = Route.useLoaderData();

  if (data && mediaType == "movie" && "budget" in data) {
    return <DetailSectionMovie {...data} />;
  }

  if (data && "created_by" in data) {
    return <DetailSectionTvShow {...data} />;
  }

  return null;
}
