import { useRouter, useCanGoBack, useMatchRoute } from "@tanstack/react-router";

import { IconArrowLeft } from "@components/Icons";

export function ButtonBack() {
  const router = useRouter();
  const canGoBack = useCanGoBack();
  const matchRoute = useMatchRoute();
  const isRootRoute = matchRoute({ to: "/" });
  const ariaLabel = "Go back to last page";

  if (!canGoBack || isRootRoute) {
    return null;
  }

  return (
    <button
      aria-label={ariaLabel}
      className="button button-back"
      onClick={() => router.history.back()}
      type="button"
    >
      <IconArrowLeft />
      Back
    </button>
  );
}
