import type { ChangeEvent, MouseEvent } from "react";
import { Link } from "@tanstack/react-router";

import type { Pagination as PaginationType } from "@/types";
import { IconArrowLeft, IconArrowRight } from "@components/Icons";
import { Route } from "@/routes/index";

import "@components/styles/Pagination.css";

type PaginationProps = {
  pagination: PaginationType;
  currentQuery: string;
  resultsTotal: number;
};

export function Pagination({
  currentQuery,
  pagination,
  resultsTotal,
}: PaginationProps) {
  const { current_page, total_pages } = pagination;
  const navigate = Route.useNavigate();
  const previousPage = current_page - 1;
  const nextPage = current_page + 1;

  // Create an array of page numbers.
  function createPages() {
    const pages: number[] = [];

    for (let i = 1; i <= total_pages; i++) {
      pages.push(i);
    }

    return pages;
  }

  // Check if there is a previous page.
  function handlePreviousPageChange(event: MouseEvent<HTMLAnchorElement>) {
    if (current_page === 1) {
      event.preventDefault();
    }
  }

  // Check if there is a next page.
  function handleNextPageChange(event: MouseEvent<HTMLAnchorElement>) {
    if (current_page >= total_pages) {
      event.preventDefault();
    }
  }

  function handleSelectChange(event: ChangeEvent<HTMLSelectElement>) {
    const page = Number(event.target.value);

    navigate({
      search: { query: currentQuery, page },
    });
  }

  return (
    <div className="pagination">
      <nav aria-label="Pagination" className="pagination-container">
        <span>{resultsTotal} results found on page</span>
        <div className="pagination-dropdown-container">
          <label className="sr-only" htmlFor="page-select">
            Page:
          </label>

          <select
            id="page-select"
            onChange={handleSelectChange}
            value={current_page}
          >
            {createPages().map((pageNumber) => {
              return <option key={pageNumber}>{pageNumber}</option>;
            })}
          </select>

          <span> of {total_pages}</span>
        </div>
        <div className="buttons">
          <Link
            aria-disabled={current_page === 1}
            className="button button-back"
            onClick={handlePreviousPageChange}
            search={{ query: currentQuery, page: previousPage }}
            to="/"
          >
            <IconArrowLeft />
            Previous
          </Link>

          <Link
            aria-disabled={current_page >= total_pages}
            className="button button-next"
            onClick={handleNextPageChange}
            search={{ query: currentQuery, page: nextPage }}
            to="/"
          >
            Next <IconArrowRight />
          </Link>
        </div>
      </nav>
    </div>
  );
}
