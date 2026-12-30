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
    namespace: "ProjectPages.socialfolio",
    locale,
  });

  return localizedMetadata({
    locale,
    path: "/work/socialfolio",
    title: t("meta_title"),
  });
}

export default async function VeritatePage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({
    namespace: "ProjectPages.socialfolio",
    locale,
  });
  const tCommon = await getTranslations({
    namespace: "ProjectPages.common",
    locale,
  });

  return (
    <div>
      <ProjectHero
        title="Socialfolio"
        stats={[
          {
            label: tCommon("link"),
            value: "socialfolio.me",
            href: "https://socialfolio.me",
          },
          {
            label: tCommon("project_start"),
            value: "2025",
          },
          {
            label: tCommon("project_type"),
            value: tCommon("web_platform"),
          },
          {
            label: tCommon("users"),
            value: "220+",
          },
        ]}
      />
      <div className="container mb-20">
        <Image
          src="/img/projects/socialfolio/hero.webp"
          alt={tCommon("screenshot_alt", { name: "Socialfolio" })}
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
        projectsToShow={["Ferienhaus Lustenau", "Pixelix"]}
      />
    </div>
  );
}
