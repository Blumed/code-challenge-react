import type { MouseEvent, KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";

import { ButtonBack } from "@components/ButtonBack";

import { DEFAULT_SEARCH_TERM } from "@/consts";

import "@layouts/styles/DefaultHeader.css";

export function DefaultHeader() {
  //This function controls focus and stops #main-content from getting added to the url.
  function handleSkipToContent(
    event: MouseEvent<HTMLAnchorElement> | KeyboardEvent,
  ) {
    event.preventDefault();

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const mainContent = document.getElementById("main-content");
    const skipToContent = document.getElementById("skip-to-content");
    skipToContent?.blur();
    mainContent?.focus();
    mainContent?.scrollIntoView({
      behavior: prefersReducedMotion.matches ? "auto" : "smooth",
    });
  }

  return (
    <header className="layout-header default">
      {/** biome-ignore lint/a11y/useValidAnchor: <anchor is semantically correct for page links> */}
      <a
        href="#main-content"
        id="skip-to-content"
        onClick={(event) => handleSkipToContent(event)}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            handleSkipToContent(event);
          }
        }}
      >
        Skip to main content
      </a>
      <nav className="navigation">
        <ButtonBack />
        <Link
          aria-label="Go to homepage"
          className="site-logo"
          search={{ query: DEFAULT_SEARCH_TERM, page: 1 }}
          to="/"
        >
          ArtL<span className="logo-treatment">oo</span>k
        </Link>
      </nav>
    </header>
  );
}
