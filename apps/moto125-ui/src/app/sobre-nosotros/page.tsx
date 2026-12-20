import type { Metadata } from "next";
import { BrowseLayout, Markdown } from "@moto125/ui";
import { getMirrorState } from "@/server/dataMirror";
import { buildSiteMetadataFromConfig } from "@/server/seo";

export async function generateMetadata(): Promise<Metadata> {
  const state = await getMirrorState();
  const cfg = state?.data?.config ?? null;
  const base = buildSiteMetadataFromConfig(cfg);

  return {
    ...base,
    title: "Sobre nosotros",
    alternates: { canonical: "/sobre-nosotros" },
    description: "Quiénes somos, qué hacemos y cómo trabajamos en moto125.cc.",
  };
}

export default async function AboutUsPage() {
  const state = await getMirrorState();
  const contentMd: string | undefined = state?.data?.pages?.aboutUs?.content;

  if (!contentMd || !contentMd.trim()) {
    return null;
  }

  return (
    <BrowseLayout breadcrumbs={[{ label: "Sobre nosotros" }]}>
      <Markdown source={contentMd} />
    </BrowseLayout>
  );
}
