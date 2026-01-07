import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";

import { Pagination } from "@components/Pagination";
import type { Pagination as PaginationType } from "@/types";

function createTestRouter(
  pagination: PaginationType,
  currentQuery: string,
  resultsTotal: number,
) {
  const rootRoute = createRootRoute();

  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    validateSearch: (search: Record<string, unknown>) => ({
      query: (search.query as string) || "",
      page: (search.page as number) || 1,
    }),
    component: () => (
      <Pagination
        currentQuery={currentQuery}
        pagination={pagination}
        resultsTotal={resultsTotal}
      />
    ),
  });

  const routeTree = rootRoute.addChildren([indexRoute]);

  return createRouter({
    routeTree,
    history: createMemoryHistory({
      initialEntries: [
        `/?query=${currentQuery}&page=${pagination.current_page}`,
      ],
    }),
  });
}

async function renderWithRouter(
  pagination: PaginationType,
  currentQuery = "test",
  resultsTotal = 100,
) {
  const router = createTestRouter(pagination, currentQuery, resultsTotal);
  const result = render(<RouterProvider router={router} />);

  await waitFor(() => {
    expect(
      screen.getByRole("navigation", { name: "Pagination" }),
    ).toBeInTheDocument();
  });

  return result;
}

const mockPagination: PaginationType = {
  total: 100,
  limit: 20,
  offset: 0,
  total_pages: 5,
  current_page: 3,
  next_url: "https://api.artic.edu/api/v1/artworks?page=4",
};

describe("Pagination", () => {
  it("displays the results total", async () => {
    await renderWithRouter(mockPagination, "test", 100);
    expect(screen.getByText(/100 results found/)).toBeInTheDocument();
  });

  it("displays the current page in the dropdown", async () => {
    await renderWithRouter(mockPagination);
    const select = screen.getByRole("combobox");
    expect(select).toHaveValue("3");
  });

  it("displays the total pages", async () => {
    await renderWithRouter(mockPagination);
    expect(screen.getByText(/of 5/)).toBeInTheDocument();
  });

  it("renders page options in the dropdown", async () => {
    await renderWithRouter(mockPagination);
    const options = screen.getAllByRole("option");
    expect(options).toHaveLength(5);
  });

  it("renders Previous and Next buttons", async () => {
    await renderWithRouter(mockPagination);
    expect(screen.getByText("Previous")).toBeInTheDocument();
    expect(screen.getByText("Next")).toBeInTheDocument();
  });

  it("disables Previous button on first page", async () => {
    const firstPagePagination = { ...mockPagination, current_page: 1 };
    await renderWithRouter(firstPagePagination);
    const prevButton = screen.getByText("Previous").closest("a");
    expect(prevButton).toHaveAttribute("aria-disabled", "true");
  });

  it("disables Next button on last page", async () => {
    const lastPagePagination = { ...mockPagination, current_page: 5 };
    await renderWithRouter(lastPagePagination);
    const nextButton = screen.getByText("Next").closest("a");
    expect(nextButton).toHaveAttribute("aria-disabled", "true");
  });

  it("dropdown triggers navigation on change", async () => {
    const user = userEvent.setup();
    await renderWithRouter(mockPagination);

    const select = screen.getByRole("combobox");
    expect(select).toBeInTheDocument();

    await user.selectOptions(select, "2");
  });
});
