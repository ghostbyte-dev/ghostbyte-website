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
    namespace: "ProjectPages.now-and-again",
    locale,
  });

  return localizedMetadata({
    locale,
    path: "/work/now-and-again",
    title: t("meta_title"),
  });
}

export default async function NowAndAgainPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({
    namespace: "ProjectPages.now-and-again",
    locale,
  });
  const tCommon = await getTranslations({
    namespace: "ProjectPages.common",
    locale,
  });

  return (
    <div>
      <ProjectHero
        title="Now & Again"
        stats={[
          {
            label: "Android",
            value: "Google Play",
            href: "https://play.google.com/store/apps/details?id=dev.ghostbyte.nowandagain",
          },
          {
            label: "iOS",
            value: "App Store",
            href: "https://apps.apple.com/us/app/now-and-again/id6846746970",
          },
          {
            label: tCommon("source_code"),
            value: "GitHub",
            href: "https://github.com/ghostbyte-dev/now-and-again",
          },
          {
            label: tCommon("started"),
            value: "2026",
          },
        ]}
      />
      <div className="container mb-20">
        <Image
          src="/img/projects/now-and-again/hero.webp"
          alt={t("hero_alt")}
          width={1920}
          height={1080}
          sizes="100vw"
          className="w-full h-auto rounded-lg"
          priority
        />

        <h2 className="text-3xl mt-10 mb-2">{tCommon("overview")}</h2>
        <p className="mb-4">{t("overview")}</p>
        <p>{t("overview_more")}</p>
      </div>

      <MoreProjects lang={locale} projectsToShow={["Pixelix", "Daily Tasks"]} />
    </div>
  );
}
