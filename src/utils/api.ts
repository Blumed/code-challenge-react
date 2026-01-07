import { API_URL } from "@/consts";
import type { Artwork, Artworks, Config, ImageInfo } from "@/types";

type ArtworkResponse = {
  data: Artwork;
  config: Config;
};

/**
 * Fetching data from the chicago institution of art
 * Uses elastic search to query artwork data.
 * Data is also inconsistent and incomplete which is why I need the exists property.
 * Need to ensure all artwork is public domain.
 * Breaking the query out to make it more readable and ensure consistency instead of using square bracket syntax.
 *
 * Endpoint Documentation: https://api.artic.edu/docs/#introduction
 */
export async function fetchArtworks(
  searchTerm: string,
  page = 1,
): Promise<Artworks> {
  const response = await fetch(`${API_URL}/search`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      q: searchTerm,
      page: page,
      query: {
        bool: {
          must: [
            { term: { is_public_domain: true } },
            { exists: { field: "image_id" } },
            { exists: { field: "description" } },
          ],
        },
      },
      limit: 20,
      fields: [
        "id",
        "title",
        "image_id",
        "thumbnail",
        "description",
        "artist_title",
      ],
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch artworks");
  }

  return response.json();
}

export async function fetchArtworkById(id: string): Promise<ArtworkResponse> {
  const fields = [
    "id",
    "title",
    "description",
    "image_id",
    "thumbnail",
    "classification_titles",
  ].join(",");

  const response = await fetch(`${API_URL}/${id}?fields=${fields}`);

  if (!response.ok) {
    throw new Error("Artwork not found");
  }

  return response.json();
}

export async function fetchImageInfo(
  iiifUrl: string,
  imageId: string,
): Promise<ImageInfo> {
  // Fetch IIIF info.json so we can use source dimensions when building image URLs
  const response = await fetch(`${iiifUrl}/${imageId}/info.json`);

  if (!response.ok) {
    throw new Error("Failed to fetch image info");
  }

  return response.json();
}
