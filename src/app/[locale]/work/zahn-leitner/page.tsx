import type { Metadata } from "next";
import Image from "next/image";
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
    namespace: "ProjectPages.zahn-leitner",
    locale,
  });

  return localizedMetadata({
    locale,
    path: "/work/zahn-leitner",
    title: t("meta_title"),
  });
}

export default async function ZahnLeitnerPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({
    namespace: "ProjectPages.zahn-leitner",
    locale,
  });
  const tCommon = await getTranslations({
    namespace: "ProjectPages.common",
    locale,
  });

  return (
    <div>
      <ProjectHero
        title="Dr. Doris Leitner"
        stats={[
          {
            label: tCommon("link"),
            value: "zahn-leitner.at",
            href: "https://zahn-leitner.at",
          },
          {
            label: tCommon("year"),
            value: "2026",
          },
          {
            label: tCommon("project_type"),
            value: tCommon("website"),
          },
        ]}
      />

      <div className="container mb-20">
        <Image
          src="/img/projects/doris-leitner/doris_leitner_hero.png"
          alt={tCommon("screenshot_alt", { name: "Dr. Doris Leitner" })}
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

      <MoreProjects lang={locale} projectsToShow={["Pixelix", "Together"]} />
    </div>
  );
}
