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
    namespace: "ProjectPages.daily-tasks",
    locale,
  });

  return localizedMetadata({
    locale,
    path: "/work/daily-tasks",
    title: t("meta_title"),
  });
}

export default async function VeritatePage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({
    namespace: "ProjectPages.daily-tasks",
    locale,
  });
  const tCommon = await getTranslations({
    namespace: "ProjectPages.common",
    locale,
  });

  return (
    <div>
      <ProjectHero
        title="Daily Tasks"
        stats={[
          {
            label: tCommon("link"),
            value: "Play Store",
            href: "https://play.google.com/store/apps/details?id=com.daniebeler.dailytasks",
          },
          {
            label: tCommon("started"),
            value: "2020",
          },
          {
            label: tCommon("project_type"),
            value: tCommon("app"),
          },
          {
            label: tCommon("downloads"),
            value: "1000+",
          },
        ]}
      />
      <div className="container mb-20">
        <Image
          src="/img/projects/daily-tasks/hero.webp"
          alt={tCommon("screenshot_alt", { name: "Daily Tasks" })}
          width={0}
          height={0}
          sizes="100vw"
          className="w-full h-auto rounded-lg"
          priority
        />

        <h2 className="text-3xl mt-10 mb-2">{tCommon("overview")}</h2>
        <p className="mb-10">{t("overview")}</p>

        <h2 className="text-3xl mt-10 mb-2">{t("method_title")}</h2>
        <p className="mb-10">
          {t.rich("method", {
            blog: (chunks) => (
              <Link href="/blog/ivy-lee-method" className="underline">
                {chunks}
              </Link>
            ),
          })}
        </p>

        <h2 className="text-3xl mt-10 mb-2">{t("app_title")}</h2>
        <p className="mb-4">{t("app_lists")}</p>
        <p>{t("app_widget")}</p>
      </div>

      <MoreProjects
        lang={locale}
        projectsToShow={["Pixelix", "Ferienhaus Lustenau"]}
      />
    </div>
  );
}
