import { sanitizeMarkup } from "@utils/sanitizeMarkup";

describe("sanitizeMarkup", () => {
  it("returns an object with __html property", () => {
    const result = sanitizeMarkup("<p>Sanitized</p>");
    expect(result).toHaveProperty("__html");
  });

  it("preserves safe HTML tags", () => {
    const result = sanitizeMarkup("<p>Sanitized <strong>works</strong></p>");
    expect(result.__html).toBe("<p>Sanitized <strong>works</strong></p>");
  });

  it("removes script tags", () => {
    const result = sanitizeMarkup('<script>alert("xss")</script><p>Sanitized works</p>');
    expect(result.__html).toBe("<p>Sanitized works</p>");
  });
});
