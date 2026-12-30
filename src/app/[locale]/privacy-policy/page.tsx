import type { Metadata } from "next";
import type { Locale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Hero } from "@/src/components/Hero";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ namespace: "Meta", locale: locale });

  return {
    title: t("titlePrivacy"),
    description: t("descriptionPrivacy"),
    icons: [
      { rel: "icon", url: "/favicon.ico" },
      { rel: "icon", type: "image/svg+xml", url: "/favicon.svg" },
    ],
    alternates: {
      canonical: `https://ghostbyte.dev${
        locale === "de" ? "/de/datenschutz" : "/privacy-policy"
      }`,
    },
  };
}

const SECTIONS = [
  "general",
  "hosting",
  "tracking",
  "contact_form",
  "email",
  "changes",
] as const;

export default async function Privacy(props: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await props.params;

  const t = await getTranslations({ namespace: "Privacy", locale });

  return (
    <div>
      <Hero title={t("title")} description={t("description")} />
      <section className="container pb-40">
        {SECTIONS.map((section, index) => (
          <div key={section}>
            <h2 className="font-bold text-2xl mt-3">
              {index + 1}. {t(`${section}.title`)}
            </h2>
            <p className="whitespace-pre-line">{t(`${section}.text`)}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
