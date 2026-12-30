import type { Locale } from "next-intl";
import { getTranslations } from "next-intl/server";
import GhostSwarm from "./GhostSwarm";

export default async function HeroSection({ lang }: { lang: Locale }) {
  const t = await getTranslations({ namespace: "Hero", locale: lang });
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 relative overflow-hidden flex flex-col items-center min-h-[70vh] justify-center">
      <div className="container relative z-10">
        <div className="flex flex-row">
          <div className="flex flex-col justify-cente space-y-4">
            <div className="space-y-2">
              <h1 className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-extrabold text-neutral-800 uppercase">
                <span>{t("headline_1")}</span>
                <br />
                <span>{t("headline_2")}</span>
                <br />
                <span>{t("headline_3")}</span>
              </h1>
              <p className="max-w-4/5 md:max-w-[600px] text-neutral-600 mt-6 md:text-xl">
                {t("description")}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="hidden lg:block">
        <GhostSwarm />
      </div>
    </section>
  );
}
