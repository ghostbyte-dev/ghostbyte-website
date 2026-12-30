import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n-config";
import MoreProjects from "@/src/components/projects/MoreProjects";
import ProjectHero from "@/src/components/projects/ProjectHero";
import { localizedMetadata } from "@/src/utils/localizedMetadata";

interface Props {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    namespace: "ProjectPages.github-release-stats",
    locale,
  });

  return localizedMetadata({
    locale,
    path: "/work/github-release-stats",
    title: t("meta_title"),
  });
}

export default async function VeritatePage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({
    namespace: "ProjectPages.github-release-stats",
    locale,
  });
  const tCommon = await getTranslations({
    namespace: "ProjectPages.common",
    locale,
  });

  return (
    <div>
      <ProjectHero
        title="Github Release Stats"
        stats={[
          {
            label: tCommon("link"),
            value: "github-release-stats.ghostbyte.dev",
            href: "https://github-release-stats.ghostbyte.dev",
          },
          {
            label: tCommon("started"),
            value: "2025",
          },
          {
            label: tCommon("project_type"),
            value: tCommon("website"),
          },
        ]}
      />
      <div className="container mb-20">
        <Image
          src="/img/projects/github-release-stats/hero.webp"
          alt={tCommon("screenshot_alt", { name: "Github Release Stats" })}
          width={0}
          height={0}
          sizes="100vw"
          className="w-full h-auto rounded-lg"
          priority
        />

        <h2 className="text-3xl mt-10 mb-2">{tCommon("overview")}</h2>
        <p className="mb-10">{t("overview")}</p>
      </div>

      <div className="container"></div>

      <MoreProjects
        lang={locale}
        projectsToShow={["Ghostbyte Library", "Pixelix"]}
      />
    </div>
  );
}
