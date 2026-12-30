import type { Metadata } from "next";
import Image from "next/image";
import type { Locale } from "@/i18n-config";
import MoreProjects from "@/src/components/projects/MoreProjects";
import ProjectHero from "@/src/components/projects/ProjectHero";

export const metadata: Metadata = {
  title: "Now & Again by Ghostbyte",
  alternates: {
    canonical: "https://ghostbyte.dev/work/now-and-again",
  },
};

const FEATURES = [
  {
    image: "/img/projects/now-and-again/home.webp",
    alt: "Task list in Now & Again with a progress bar for each task",
    title: "See what's due",
    text: "Each bar has one segment per day. It turns orange when a task is due today and red when it's overdue. The label next to it says the same in words.",
  },
  {
    image: "/img/projects/now-and-again/edit.webp",
    alt: "Editing a task and its interval in Now & Again",
    title: "Set your own interval",
    text: "Choose anything from 1 to 365 days. Forgot to check something off? Just change the date you last did it.",
  },
  {
    image: "/img/projects/now-and-again/widget.webp",
    alt: "Now & Again widget on a phone's home screen",
    title: "Check off from the home screen",
    text: "The widget shows your tasks and lets you mark them as done without opening the app.",
  },
];

export default async function NowAndAgainPage(props: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await props.params;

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
            label: "Source Code",
            value: "GitHub",
            href: "https://github.com/ghostbyte-dev/now-and-again",
          },
          {
            label: "Started",
            value: "2026",
          },
        ]}
      />
      <div className="container mb-20">
        <Image
          src="/img/projects/now-and-again/hero.webp"
          alt="Now & Again task list, home screen widget and task editor"
          width={1920}
          height={1080}
          sizes="100vw"
          className="w-full h-auto rounded-lg"
          priority
        />

        <h2 className="text-3xl mt-10 mb-2">Overview</h2>
        <p className="mb-4">
          Some things matter because you do them regularly: calling a friend,
          watering the plants, going for a run. In Now & Again, you choose the
          longest break you're okay with for each task. Check it off when you've
          done it, and the clock starts over. Doing it early is always fine.
        </p>
        <p className="mb-10">
          A daily reminder tells you what's due and stays quiet when there's
          nothing to do. The app needs no account and has no ads or tracking.
          Your tasks stay on your device.
        </p>

        <div className="grid gap-10 sm:grid-cols-3">
          {FEATURES.map((feature) => (
            <div key={feature.title}>
              <Image
                src={feature.image}
                alt={feature.alt}
                width={1080}
                height={2400}
                sizes="(max-width: 640px) 100vw, 33vw"
                className="w-full h-auto rounded-3xl"
              />
              <h3 className="text-2xl font-bold mt-4 mb-1">{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          ))}
        </div>
      </div>

      <MoreProjects lang={locale} projectsToShow={["Pixelix", "Daily Tasks"]} />
    </div>
  );
}
