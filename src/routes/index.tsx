import { createFileRoute } from "@tanstack/react-router";

import { Cards } from "@components/Cards";
import { fetchArtworks } from "@/utils/api";
import { DefaultLayout } from "@layouts/DefaultLayout";
import type { Artworks } from "@/types";
import { DEFAULT_SEARCH_TERM } from "@/consts";
import { Pagination } from "@/components/Pagination";
import { ErrorMessage } from "@components/ErrorMessage";
import { Loading } from "@components/Loading";
import { Search } from "@/components/Search";

import "@routes/styles/Index.css";

//Create route and load in api data. Pass error if there is an error. Validate search terms.
export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>) => ({
    query: (search.query as string) || DEFAULT_SEARCH_TERM,
    page: (search.page as number) || 1,
  }),
  loaderDeps: ({ search }) => ({ query: search.query, page: search.page }),
  loader: async ({ deps: { query, page } }) => {
    const artworks: Artworks = await fetchArtworks(query, page);
    return { artworks };
  },
  errorComponent: () => (
    <ErrorMessage>
      There was an error retrieving artwork data. Try again later.
    </ErrorMessage>
  ),
  pendingComponent: Loading,
  component: Index,
});

function Index() {
  const { artworks } = Route.useLoaderData();
  const { query } = Route.useSearch();
  const resultsTotal = artworks.data.length;

  function renderCards() {
    if (artworks?.data.length === 0) {
      return (
        <ErrorMessage className="no-results">
          Sorry, no results found. Try a different search term.
        </ErrorMessage>
      );
    }
    return <Cards artworks={artworks} />;
  }

  return (
    <DefaultLayout pageContainerClassName="page-index">
      <section className="page-headline">
        <div className="page-headline-container">
          <h1>Free art references</h1>
          <p>
            Search thousands of public domain artworks from the Art Institute of
            Chicago's collection. Whether you're a professional illustrator,
            student artist, or hobbyist, you can easily find something you're
            looking for. A little background information provided.
          </p>
          <Search />
        </div>
      </section>

      <Pagination
        currentQuery={query}
        pagination={artworks?.pagination}
        resultsTotal={resultsTotal}
      />

      {renderCards()}
    </DefaultLayout>
  );
}
