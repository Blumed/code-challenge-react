export type Artworks = {
  pagination: Pagination;
  data: Artwork[];
  config: Config;
};

export type Pagination = {
  total: number;
  limit: number;
  offset: number;
  total_pages: number;
  current_page: number;
  // can be null on last page
  next_url: string | null;
};

export type Artwork = {
  // API sets keyType=integer in AbstractTransformer https://github.com/art-institute-of-chicago/data-aggregator/blob/develop/app/Transformers/Outbound/AbstractTransformer.php#L18
  id: number;
  title: string;
  // thumbnail can be null or missing https://github.com/art-institute-of-chicago/data-aggregator/blob/develop/app/Transformers/Outbound/Collections/Artwork.php#L73
  // not in your exists filter
  thumbnail?: Thumbnail | null;
  description: string;
  // not in your exists filter, can be null or missing
  artist_title?: string | null;
  image_id: string;
  // classification_titles comes from plucked titles; empty array when none (see https://github.com/art-institute-of-chicago/data-aggregator/blob/develop/app/Transformers/Outbound/Collections/Artwork.php#647)
  classification_titles: string[];
};

export type Thumbnail = {
  // keys are present when thumbnail exists; values may be null
  lqip: string | null;
  width: number | null;
  height: number | null;
  alt_text: string | null;
};

export type Config = {
  iiif_url: string;
  website_url: string;
};

export type ImageInfo = {
  width?: number;
  height?: number;
};
