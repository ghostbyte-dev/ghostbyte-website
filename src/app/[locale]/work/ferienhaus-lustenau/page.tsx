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
    namespace: "ProjectPages.ferienhaus-lustenau",
    locale,
  });

  return localizedMetadata({
    locale,
    path: "/work/ferienhaus-lustenau",
    title: t("meta_title"),
  });
}

export default async function VeritatePage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({
    namespace: "ProjectPages.ferienhaus-lustenau",
    locale,
  });
  const tCommon = await getTranslations({
    namespace: "ProjectPages.common",
    locale,
  });

  return (
    <div>
      <ProjectHero
        title="Ferienhaus Lustenau Website"
        stats={[
          {
            label: tCommon("link"),
            value: "ferienhaus-lustenau.at",
            href: "https://ferienhaus-lustenau.at",
          },
          {
            label: tCommon("started"),
            value: "2019",
          },
          {
            label: tCommon("project_type"),
            value: tCommon("website"),
          },
        ]}
      />
      <div className="container mb-20">
        <Image
          src="/img/projects/ferienhaus-lustenau/hero.png"
          alt={tCommon("screenshot_alt", { name: "Ferienhaus Lustenau" })}
          width={0}
          height={0}
          sizes="100vw"
          className="w-full h-auto rounded-lg"
          priority
        />

        <h2 className="text-3xl mt-10 mb-2">{tCommon("overview")}</h2>
        <p className="mb-10">{t("overview")}</p>

        <div className="grid grid-cols-2 gap-4 w-full">
          <Image
            src="/img/projects/ferienhaus-lustenau/general-section.png"
            alt={tCommon("screenshot_alt", { name: "Ferienhaus Lustenau" })}
            width={0}
            height={0}
            sizes="100vw"
            className="w-full h-auto col-span-2 rounded-lg"
            priority
          />

          <Image
            src="/img/projects/ferienhaus-lustenau/pictures-section.png"
            alt={tCommon("screenshot_alt", { name: "Ferienhaus Lustenau" })}
            width={0}
            height={0}
            sizes="100vw"
            className="w-full h-auto rounded-lg col-span-2 lg:col-span-1"
            priority
          />

          <Image
            src="/img/projects/ferienhaus-lustenau/surrounding-section.png"
            alt={tCommon("screenshot_alt", { name: "Ferienhaus Lustenau" })}
            width={0}
            height={0}
            sizes="100vw"
            className="w-full h-auto rounded-lg col-span-2 lg:col-span-1"
            priority
          />
        </div>
      </div>

      <div className="container"></div>

      <MoreProjects
        lang={locale}
        projectsToShow={["Veritate", "Socialfolio"]}
      />
    </div>
  );
}
