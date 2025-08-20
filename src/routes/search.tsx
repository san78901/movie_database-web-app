import { createFileRoute } from "@tanstack/react-router";
import { getSearch } from "../utils/fetchSearchDetail";
import SearchSectionDetail from "../components/SearchSectionDetail";

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>) => {
    return {
      q: String(search.q),
      pageNo: String(search.pageNo),
    };
  },
  loaderDeps: ({ search: { q, pageNo } }) => ({ q, pageNo }),
  loader: ({ deps: { q, pageNo }, context }) =>
    getSearch(q, pageNo, context.language),
  component: RouteComponent,
});

function RouteComponent() {
  const data = Route.useLoaderData();

  return <>{data && <SearchSectionDetail item={data} />}</>;
}
