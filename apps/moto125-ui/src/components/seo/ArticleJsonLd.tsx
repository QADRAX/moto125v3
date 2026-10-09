import JsonLd from "./JsonLd";

type Props = {
  url: string;
  title: string;
  description?: string | null;
  image?: string | null;
  datePublished?: string | null;
  dateModified?: string | null;
  authorName?: string | null;
  publisherName?: string | null;
  publisherLogo?: string | null;
  section?: string | null;
  keywords?: string[];
};

export default function ArticleJsonLd({
  url,
  title,
  description,
  image,
  datePublished,
  dateModified,
  authorName,
  publisherName,
  publisherLogo,
  section,
  keywords,
}: Props) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    mainEntityOfPage: url,
    headline: title,
    description: description ?? undefined,
    image: image ? [image] : undefined,
    datePublished: datePublished ?? undefined,
    dateModified: dateModified ?? datePublished ?? undefined,
    author: authorName ? { "@type": "Person", name: authorName } : undefined,
    publisher: publisherName
      ? {
          "@type": "Organization",
          name: publisherName,
          logo: publisherLogo
            ? { "@type": "ImageObject", url: publisherLogo }
            : undefined,
        }
      : undefined,
    articleSection: section ?? undefined,
    keywords: keywords?.length ? keywords.join(", ") : undefined,
  };

  return <JsonLd data={data} />;
}
