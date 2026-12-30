import type { Metadata } from "next";

const BASE_URL = "https://ghostbyte.dev";

/** Page metadata whose canonical URL points to the page's own language. */
export function localizedMetadata({
  locale,
  path,
  title,
}: {
  locale: string;
  path: string;
  title: string;
}): Metadata {
  const en = `${BASE_URL}${path}`;
  const de = `${BASE_URL}/de${path}`;

  return {
    title,
    alternates: {
      canonical: locale === "de" ? de : en,
      languages: { en, de },
    },
  };
}
