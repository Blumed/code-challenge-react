import { render, screen } from "@testing-library/react";
import {
  IconArrowLeft,
  IconArrowRight,
  IconHeartBroken,
} from "@components/Icons";

describe("IconArrowLeft", () => {
  it("renders with correct class", () => {
    render(<IconArrowLeft />);
    const svg = document.querySelector(".icon-arrow-left");
    expect(svg).toBeInTheDocument();
  });

  it("passes custom fill when provided", () => {
    render(<IconArrowLeft fill="#ff0000" />);
    const svg = document.querySelector(".icon-arrow-left");
    expect(svg).toHaveAttribute("fill", "#ff0000");
  });

  it("renders title when provided", () => {
    render(<IconArrowLeft title="Go back" />);
    expect(screen.getByTitle("Go back")).toBeInTheDocument();
  });

  it("does not render title when not provided", () => {
    render(<IconArrowLeft />);
    const title = document.querySelector("title");
    expect(title).not.toBeInTheDocument();
  });
});

describe("IconArrowRight", () => {
  it("renders with correct class", () => {
    render(<IconArrowRight />);
    const svg = document.querySelector(".icon-arrow-right");
    expect(svg).toBeInTheDocument();
  });

  it("passes custom fill when provided", () => {
    render(<IconArrowRight fill="#00ff00" />);
    const svg = document.querySelector(".icon-arrow-right");
    expect(svg).toHaveAttribute("fill", "#00ff00");
  });

  it("renders title when provided", () => {
    render(<IconArrowRight title="Next page" />);
    expect(screen.getByTitle("Next page")).toBeInTheDocument();
  });

  it("does not render title when not provided", () => {
    render(<IconArrowRight />);
    const title = document.querySelector("title");
    expect(title).not.toBeInTheDocument();
  });
});

describe("IconHeartBroken", () => {
  it("renders with correct class", () => {
    render(<IconHeartBroken />);
    const svg = document.querySelector(".icon-heart-broken");
    expect(svg).toBeInTheDocument();
  });

  it("passes custom fill when provided", () => {
    render(<IconHeartBroken fill="#0000ff" />);
    const svg = document.querySelector(".icon-heart-broken");
    expect(svg).toHaveAttribute("fill", "#0000ff");
  });

  it("renders title when provided", () => {
    render(<IconHeartBroken title="Error occurred" />);
    expect(screen.getByTitle("Error occurred")).toBeInTheDocument();
  });

  it("does not render title when not provided", () => {
    render(<IconHeartBroken />);
    const title = document.querySelector("title");
    expect(title).not.toBeInTheDocument();
  });
});
