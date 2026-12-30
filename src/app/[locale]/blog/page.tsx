import type { Metadata } from "next";
import type { Locale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { MoreStories } from "@/src/components/blog/more-stories";
import { Hero } from "@/src/components/Hero";
import { getAllPosts } from "@/src/utils/blogApi";
import { localizedMetadata } from "@/src/utils/localizedMetadata";

interface Props {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ namespace: "Meta", locale });

  return localizedMetadata({ locale, path: "/blog", title: t("titleBlog") });
}

export default async function BlogOverviewPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ namespace: "Blog", locale });
  const allPosts = getAllPosts();

  return (
    <div>
      <Hero title={t("title")} description={t("description")} />

      <div className="container">
        {allPosts.length > 0 && <MoreStories posts={allPosts} />}
      </div>
    </div>
  );
}
