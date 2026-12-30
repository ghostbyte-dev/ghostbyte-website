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
    namespace: "ProjectPages.veritate",
    locale,
  });

  return localizedMetadata({
    locale,
    path: "/work/veritate",
    title: t("meta_title"),
  });
}

export default async function VeritatePage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({
    namespace: "ProjectPages.veritate",
    locale,
  });
  const tCommon = await getTranslations({
    namespace: "ProjectPages.common",
    locale,
  });

  return (
    <div>
      <ProjectHero
        title="Veritate Website"
        stats={[
          {
            label: tCommon("link"),
            value: "veritate.at",
            href: "https://veritate.at",
          },
          {
            label: tCommon("started"),
            value: "2024",
          },
          {
            label: tCommon("project_type"),
            value: tCommon("website"),
          },
        ]}
      />

      <div className="container mb-20">
        <Image
          src="/img/projects/veritate/hero.png"
          alt={tCommon("screenshot_alt", { name: "Veritate" })}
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
            src="/img/projects/veritate/about_new.png"
            alt={tCommon("screenshot_alt", { name: "Veritate" })}
            width={0}
            height={0}
            sizes="100vw"
            className="w-full h-auto col-span-2 rounded-lg"
            priority
          />

          <Image
            src="/img/projects/veritate/songpage.png"
            alt={tCommon("screenshot_alt", { name: "Veritate" })}
            width={0}
            height={0}
            sizes="100vw"
            className="w-full h-auto rounded-lg"
            priority
          />

          <Image
            src="/img/projects/veritate/events.png"
            alt={tCommon("screenshot_alt", { name: "Veritate" })}
            width={0}
            height={0}
            sizes="100vw"
            className="w-full h-auto rounded-lg"
            priority
          />
        </div>
      </div>

      <div className="container"></div>

      <MoreProjects lang={locale} projectsToShow={["Pixelix", "Together"]} />
    </div>
  );
}
