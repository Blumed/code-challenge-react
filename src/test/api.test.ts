import { fetchArtworks, fetchArtworkById } from "@/utils/api";
import { vi } from "vitest";

const mockArtworksResponse = {
  pagination: {
    total: 100,
    limit: 20,
    offset: 0,
    total_pages: 5,
    current_page: 1,
    next_url: "https://api.artic.edu/api/v1/artworks?page=2",
  },
  data: [
    {
      id: "123",
      title: "Test Title",
      image_id: "12345",
      thumbnail: { alt_text: "Test alt text" },
      description: "Test Description",
      artist_title: "Test Artist",
    },
  ],
  config: {
    iiif_url: "https://www.artic.edu/iiif/2",
    website_url: "https://www.artic.edu",
  },
};

const mockArtworkResponse = {
  data: {
    id: "123",
    title: "Test Title",
    image_id: "54321",
    thumbnail: { alt_text: "Test alt text" },
    description: "Test Description",
    artist_title: "Test Artist",
  },
  config: {
    iiif_url: "https://www.artic.edu/iiif/2",
    website_url: "https://www.artic.edu",
  },
};

describe("fetchArtworks", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("fetches artworks with search term", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockArtworksResponse),
      }),
    );

    const result = await fetchArtworks("landscape");

    expect(fetch).toHaveBeenCalledWith(
      "https://api.artic.edu/api/v1/artworks/search",
      expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "application/json" },
      }),
    );
    expect(result).toEqual(mockArtworksResponse);
  });

  it("includes page parameter in request", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockArtworksResponse),
      }),
    );

    await fetchArtworks("test", 3);

    const fetchCall = vi.mocked(fetch).mock.calls[0];
    const body = JSON.parse(fetchCall[1]?.body as string);
    expect(body.page).toBe(3);
  });

  it("throws error on failed response", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
      }),
    );

    await expect(fetchArtworks("test")).rejects.toThrow(
      "Failed to fetch artworks",
    );
  });

  it("includes required query filters", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockArtworksResponse),
      }),
    );

    await fetchArtworks("test");

    const fetchCall = vi.mocked(fetch).mock.calls[0];
    const body = JSON.parse(fetchCall[1]?.body as string);

    expect(body.query.bool.must).toContainEqual({
      term: { is_public_domain: true },
    });
    expect(body.query.bool.must).toContainEqual({
      exists: { field: "image_id" },
    });
    expect(body.query.bool.must).toContainEqual({
      exists: { field: "description" },
    });
  });
});

describe("fetchArtworkById", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("fetches artwork by id", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockArtworkResponse),
      }),
    );

    const result = await fetchArtworkById("123");

    expect(fetch).toHaveBeenCalledWith(
      "https://api.artic.edu/api/v1/artworks/123?fields=id,title,description,image_id,thumbnail,classification_titles",
    );
    expect(result).toEqual(mockArtworkResponse);
  });

  it("throws error when artwork not found", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 404,
      }),
    );

    await expect(fetchArtworkById("999")).rejects.toThrow("Artwork not found");
  });
});
