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
    namespace: "ProjectPages.pixelix",
    locale,
  });

  return localizedMetadata({
    locale,
    path: "/work/pixelix",
    title: t("meta_title"),
  });
}

export default async function VeritatePage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({
    namespace: "ProjectPages.pixelix",
    locale,
  });
  const tCommon = await getTranslations({
    namespace: "ProjectPages.common",
    locale,
  });

  return (
    <div>
      <ProjectHero
        title="Pixelix"
        stats={[
          {
            label: tCommon("link"),
            value: "app.pixelix.social",
            href: "https://app.pixelix.social",
          },
          {
            label: tCommon("started"),
            value: "2024",
          },
          {
            label: tCommon("project_type"),
            value: tCommon("app"),
          },
          {
            label: tCommon("downloads"),
            value: "3,600+",
          },
        ]}
      />

      <div className="container mb-20 project-page">
        <Image
          src="/img/projects/pixelix/hero.png"
          alt={tCommon("screenshot_alt", { name: "Pixelix" })}
          width={0}
          height={0}
          sizes="100vw"
          className="w-full h-auto rounded-lg"
          priority
        />

        <h2>{tCommon("overview")}</h2>
        <p>
          {t.rich("overview", {
            pixelfed: (chunks) => (
              <a
                href="https://pixelfed.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                {chunks}
              </a>
            ),
          })}
        </p>

        <p>{t("availability")}</p>

        <div className="flex flex-wrap gap-3 my-5">
          <Link
            href="https://play.google.com/store/apps/details?id=com.daniebeler.pfpixelix"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/img/playstorebadge.svg"
              alt="Google Play Store badge"
              width={135}
              height={40}
              className="w-auto h-12 rounded-lg"
            />
          </Link>

          <Link
            href="https://apps.apple.com/app/pixelix-a-pixelfed-client/id6743839819"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/img/appstorebadge.svg"
              alt="App Store badge"
              width={120}
              height={40}
              className="w-auto h-12 rounded-lg"
            />
          </Link>

          <Link
            href="https://f-droid.org/packages/com.daniebeler.pfpixelix"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/img/fdroidbadge.svg"
              alt="F-Droid badge"
              width={120}
              height={40}
              className="w-auto h-12 rounded-lg"
            />
          </Link>
        </div>

        <h2>{t("open_source_title")}</h2>
        <p>
          {t.rich("license", {
            github: (chunks) => (
              <a
                href="https://github.com/ghostbyte-dev/pixelix"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                {chunks}
              </a>
            ),
          })}
        </p>

        <h2>{t("history_title")}</h2>

        <h3>{t("first_steps_title")}</h3>

        <p>{t("first_steps_1")}</p>

        <Image
          src="/img/projects/pixelix/first_post.png"
          alt={t("first_post_alt")}
          width={0}
          height={0}
          sizes="100vw"
          className="w-full max-w-2xl h-auto rounded-lg"
        />

        <p>{t("first_steps_2")}</p>

        <Image
          src="/img/projects/pixelix/old_logo.png"
          alt={t("old_logo_alt")}
          width={0}
          height={0}
          sizes="100vw"
          className="w-32 h-auto rounded-lg"
        />

        <p>{t("first_steps_3")}</p>

        <p>{t("first_steps_4")}</p>

        <Image
          src="/img/projects/pixelix/icon_selection.png"
          alt={t("icon_selection_alt")}
          width={0}
          height={0}
          sizes="100vw"
          className="w-full max-w-xl h-auto rounded-lg"
        />

        <p>{t("first_steps_5")}</p>

        <h3>{t("foss_title")}</h3>

        <p>{t("foss_1")}</p>

        <p>{t("foss_2")}</p>

        <Image
          src="/img/projects/pixelix/christmas_release.png"
          alt={t("release_alt")}
          width={0}
          height={0}
          sizes="100vw"
          className="w-full max-w-3xl h-auto rounded-lg"
        />

        <h3>{t("stats_title")}</h3>

        <p>
          {t.rich("stats", {
            stats: (chunks) => (
              <a
                href="https://github-release-stats.ghostbyte.dev/ghostbyte-dev/pixelix"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                {chunks}
              </a>
            ),
          })}
        </p>

        <h3>{t("promoting_title")}</h3>

        <p>{t("promoting_1")}</p>

        <p>{t("promoting_2")}</p>

        <h3>{t("ios_title")}</h3>

        <p>
          {t.rich("ios", {
            konstantin: (chunks) => (
              <a
                href="https://mastodon.social/@terrakok@androiddev.social"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                {chunks}
              </a>
            ),
          })}
        </p>

        <h3>{t("vernissage_title")}</h3>
        <p>
          {t.rich("vernissage", {
            vernissage: (chunks) => (
              <a
                href="https://joinvernissage.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                {chunks}
              </a>
            ),
          })}
        </p>

        <h3>{t("free_title")}</h3>
        <p>{t("free")}</p>
      </div>

      <MoreProjects
        lang={locale}
        projectsToShow={["Veritate", "Socialfolio"]}
      />
    </div>
  );
}
