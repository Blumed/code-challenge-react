import { render, screen } from "@testing-library/react";
import { Loading } from "@components/Loading";

describe("Loading", () => {
  it("renders loading text", () => {
    render(<Loading />);
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("has correct aria-label for accessibility", () => {
    render(<Loading />);
    expect(screen.getByLabelText("Loading")).toBeInTheDocument();
  });

  it("renders spinner element", () => {
    render(<Loading />);
    const spinner = document.querySelector(".loading-spinner");
    expect(spinner).toBeInTheDocument();
  });
});
