import { Link } from "@tanstack/react-router";
import { slugify } from "@/utils/slugify";

import type { Artwork, Artworks } from "@/types";

import "@components/styles/Cards.css";

interface CardsProps {
  artworks: Artworks | null;
}

// The component displays a grid of card elements which contains artwork information
// One item to note is the image size is set to 500. This reduces the size for performance and I found that most images exist with this size.
// With that said there maybe some images that either don't exist or they only exist at a size smaller than this.
// A way to handle this is to fetch the created url if it returns a 400 status filter it out.
export function Cards({ artworks }: CardsProps) {
  const imageBaseUrl = artworks?.config.iiif_url as string;
  return (
    <ul className="cards-container columns-4">
      {artworks?.data.map((artwork: Artwork) => {
        // fall back to title for alt text, like artwork details page
        const altText =
          artwork.thumbnail?.alt_text ||
          `${artwork.title} by ${artwork.artist_title || "Unknown Artist"}`;

        // Bound image sizes to avoid IIIF scale >100% errors on smaller assets
        const imageWidth = artwork.thumbnail?.width
          ? Math.min(600, artwork.thumbnail.width)
          : 600;
        const artworkId = String(artwork.id);
        const artistTitle = artwork.artist_title;
        const imageId = artwork.image_id;

        return (
          <li className="card" key={artworkId}>
            <img
              alt={altText ?? "loading"}
              src={`${imageBaseUrl}/${imageId}/full/${imageWidth},/0/default.jpg`}
              style={{ viewTransitionName: `artwork-${artworkId}` }}
            />

            <Link
              params={{ artworkId: artworkId, slug: slugify(artwork.title) }}
              to="/artwork/$artworkId/$slug"
              viewTransition
            >
              <span>{artistTitle ?? "Unknown Artist"}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
