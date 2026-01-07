import DOMPurify from "dompurify";

export function sanitizeMarkup(dirty: string) {
  // biome-ignore lint/style/useNamingConvention: Need __html for compatibility with DOMPurify.
  return { __html: DOMPurify.sanitize(dirty) };
}
