import { useState, useEffect, type FormEvent, type ChangeEvent } from "react";

import { DEFAULT_SEARCH_TERM } from "@/consts";
import { Route } from "@routes/index";

import "@components/styles/Search.css";

export function Search() {
  const { query } = Route.useSearch();
  const navigate = Route.useNavigate();

  // Create local state for updating the search value
  const [searchValue, setSearchValue] = useState(
    query === DEFAULT_SEARCH_TERM ? "" : query,
  );

  // Sync searchValue with query
  useEffect(() => {
    setSearchValue(query);
  }, [query]);

  //Handle form submission updates url query params
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Use default term if the input is empty so we don't send blank searches
    const nextQuery = searchValue.trim() || DEFAULT_SEARCH_TERM;

    navigate({
      search: { query: nextQuery, page: 1 },
      replace: true,
    });
  }

  //User changes the browser history search query value will update
  function handleOnChange(event: ChangeEvent<HTMLInputElement>) {
    setSearchValue(event.target.value);
  }

  return (
    <form className="search-artwork" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="search">
        Search Artworks
      </label>

      <div className="field-control">
        <input
          id="search"
          name="search"
          onChange={handleOnChange}
          placeholder="Search Art"
          type="search"
          value={searchValue}
        />

        <button className="button" type="submit">
          Search
        </button>
      </div>
    </form>
  );
}
