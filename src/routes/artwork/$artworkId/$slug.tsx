import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { sanitizeMarkup } from "@utils/sanitizeMarkup";
import { DefaultLayout } from "@layouts/DefaultLayout";
import { fetchArtworkById, fetchImageInfo } from "@/utils/api";
import { ErrorMessage } from "@components/ErrorMessage";

import "@routes/styles/ArtworkDetails.css";

//Route Fetch and load specific artwork data from params
export const Route = createFileRoute("/artwork/$artworkId/$slug")({
  loader: async ({ params }) => {
    const artwork = await fetchArtworkById(params.artworkId);
    return { artwork };
  },
  errorComponent: ({ error }) => <ErrorMessage>{error.message}</ErrorMessage>,
  component: ArtworkDetails,
});

function ArtworkDetails() {
  const { artwork } = Route.useLoaderData();
  const [imageError, setImageError] = useState(false);

  const imageBaseUrl = artwork.config.iiif_url;
  const imageId = artwork.data.image_id;
  const altText = artwork.data.thumbnail?.alt_text ?? artwork.data.title;
  // Bound image sizes to avoid IIIF scale >100% errors on smaller assets
  const displayWidth = Math.min(843, artwork.data.thumbnail?.width ?? 843);
  const fallbackDownloadWidth = Math.min(
    1686,
    artwork.data.thumbnail?.width ?? 1686,
  );
  const mediaQueryList = window.matchMedia("(prefers-reduced-motion: reduce)");
  const prefersReducedMotion = mediaQueryList.matches;
  const classifications = artwork.data.classification_titles ?? [];

  function handleImageError() {
    setImageError(true);
  }

  // Creating an image download button.
  // Fetch info.json to cap the download image at the native size if larger or smaller than fallback
  async function handleImageDownload() {
    let downloadWidth = fallbackDownloadWidth;

    try {
      const info = await fetchImageInfo(imageBaseUrl, imageId);
      if (typeof info.width === "number" && info.width > 0) {
        // request the native width to get the largest available rendition
        downloadWidth = info.width;
      }
    } catch {
      // fall back to thumbnail width if info.json fails
      downloadWidth = fallbackDownloadWidth;
    }

    const imageUrl = `${imageBaseUrl}/${imageId}/full/${downloadWidth},/0/default.jpg`;
    const link = document.createElement("a");
    link.href = imageUrl;
    link.download = `${artwork.data.title}.jpg`;
    link.click();
  }

  function renderImage() {
    if (imageError) {
      return <ErrorMessage>Unable to load image</ErrorMessage>;
    }
    return (
      <picture className="artwork">
        <img
          alt={altText}
          onError={handleImageError}
          src={`${imageBaseUrl}/${imageId}/full/${displayWidth},/0/default.jpg`}
          style={{
            viewTransitionName: prefersReducedMotion
              ? ""
              : `artwork-${artwork.data.id}`,
          }}
        />
      </picture>
    );
  }

  return (
    <DefaultLayout pageContainerClassName="page-artwork-details">
      <title>{artwork.data.title} - ArtLook</title>
      <meta
        content={
          artwork.data.description?.slice(0, 160) ?? "View artwork details"
        }
        name="description"
      />
      <article className="page-headline">
        <div className="art-details">
          <div className="art-details-wrapper">
            <h1>{artwork.data.title}</h1>

            <div
              // biome-ignore lint/security/noDangerouslySetInnerHtml: <sanitizing data because it comes with markup>
              dangerouslySetInnerHTML={sanitizeMarkup(
                artwork.data.description ?? "Description in progress",
              )}
            />
            {classifications.length > 0 && (
              <aside className="classifications">
                <h2>Classifications</h2>

                <ul>
                  {artwork.data?.classification_titles.map((title: string) => {
                    return <li key={title}>{title}</li>;
                  })}
                </ul>

                <button
                  aria-label="Download image"
                  className="button"
                  onClick={handleImageDownload}
                  type="button"
                >
                  Download
                </button>
              </aside>
            )}
          </div>
        </div>

        {renderImage()}
      </article>
    </DefaultLayout>
  );
}
