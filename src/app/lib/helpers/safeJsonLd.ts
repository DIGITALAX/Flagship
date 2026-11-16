const safeJsonLd = (value: unknown): string =>
  (JSON.stringify(value) ?? "").replace(/</g, "\\u003c");

export default safeJsonLd;
