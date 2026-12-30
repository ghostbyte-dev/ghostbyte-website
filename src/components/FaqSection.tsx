import { PlusSignIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Locale } from "next-intl";
import { getTranslations } from "next-intl/server";

const FAQ_IDS = [
  "services",
  "duration",
  "cost",
  "maintenance",
  "changes",
  "mobile",
  "existing",
] as const;

export default async function FaqSection({ lang }: { lang: Locale }) {
  const t = await getTranslations({ namespace: "Faq", locale: lang });

  return (
    <section id="faq" className="w-full py-12 md:py-24 lg:py-32 bg-light">
      <div className="container grid gap-8 lg:grid-cols-5">
        <h2 className="text-4xl sm:text-6xl lg:col-span-2">{t("title")}</h2>

        <div className="lg:col-span-3 border-y border-neutral-300 divide-y divide-neutral-300">
          {FAQ_IDS.map((id) => (
            <details key={id} name="faq" className="faq-item group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                <h3 className="text-xl font-semibold">{t(`${id}.question`)}</h3>
                <HugeiconsIcon
                  icon={PlusSignIcon}
                  aria-hidden="true"
                  className="size-6 shrink-0 text-neutral-800 transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                />
              </summary>
              <p className="pb-6 pr-12">{t(`${id}.answer`)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
