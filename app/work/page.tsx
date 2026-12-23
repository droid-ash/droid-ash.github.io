import type { ReactNode } from "react";

function ExtLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-neutral-300 underline-offset-2 hover:decoration-neutral-600 dark:decoration-neutral-700 dark:hover:decoration-neutral-400"
    >
      {children}
    </a>
  );
}

type Role = {
  company: string;
  title: string;
  period: string;
  url?: string;
  bullets: ReactNode[];
};

const roles: Role[] = [
  {
    company: "Noon",
    title: "Member of Technical Staff",
    period: "Jun 2026 — Present",
    url: "https://noon.design/",
    bullets: [
      "Building Noon Design, with a focus on mobile engineering and AI.",
    ],
  },
  {
    company: "FinalRun",
    title: "Co-founder & CTO",
    period: "Nov 2024 — May 2026",
    url: "https://www.finalrun.app/",
    bullets: [
      "Built an AI QA agent for mobile apps that turns product intent into reliable end-to-end test runs on iOS and Android.",
      <>
        Shipped the open-source{" "}
        <ExtLink href="https://github.com/droid-ash/finalrun-agent">
          FinalRun agent
        </ExtLink>{" "}
        and cloud runner; early teams run full suites on every PR.
      </>,
    ],
  },
  {
    company: "Whatfix",
    title: "Senior Software Engineer",
    period: "Apr 2022 — Nov 2024",
    url: "https://whatfix.com",
    bullets: [
      <>
        Created{" "}
        <ExtLink href="https://support.whatfix.com/mobile/docs/install-whatfix-mobile">
          Whatfix for Mobile
        </ExtLink>{" "}
        after the Leap acquisition.
      </>,
      "Helped grow mobile ARR by ~$1.4M, landing UPS, NASA-JPL, and Heineken.",
      <>
        Co-inventor on{" "}
        <ExtLink href="https://patentsgazette.uspto.gov/week40/OG/html/1551-1/US12754750-20261006.html">
          U.S. Patent 12,754,750
        </ExtLink>
        , &ldquo;System and Method for Element Detection in Mobile Devices,&rdquo;
        granted in October 2026.
      </>,
    ],
  },
  {
    company: "Leap (acq. Whatfix)",
    title: "Android Developer",
    period: "Mar 2019 — Apr 2022",
    bullets: [
      "Founding Android engineer. Turned the founders' POC into the shipped product.",
      "Led SDK integrations across early enterprise customers including Jio, redBus, Yatra, OkCredit, Snapdeal, and ShopX.",
      "Built a compression layer for the large SDK JSON configuration, reducing payload size by ~40–50% to keep the SDK working under low-network conditions.",
    ],
  },
  {
    company: "SmartBeings",
    title: "Android Developer",
    period: "Jul 2017 — Feb 2019",
    bullets: [
      "Founding engineer on the Android companion app for a voice-AI home speaker.",
      "Integrated hotword detection (\"Hey Woohoo\") with Google ASR and shipped voice services for music, news, weather, Q&A, and video calling.",
    ],
  },
];

export default function WorkPage() {
  return (
    <>
      <h1 className="mb-7 text-balance font-semibold text-neutral-900 dark:text-neutral-100">
        Work
      </h1>
      <p className="mt-7">
        Eight years of mobile engineering across startups and enterprise
        rollouts.
      </p>
      <ol className="mt-10 space-y-10">
        {roles.map((role) => (
          <li
            key={`${role.company}-${role.period}`}
            className="flex flex-col gap-1 sm:flex-row sm:gap-6"
          >
            <span className="flex-none font-mono text-xs tabular-nums whitespace-nowrap text-neutral-500 sm:w-36 sm:pt-1">
              {role.period}
            </span>
            <div className="min-w-0">
              <h2 className="font-medium text-neutral-900 dark:text-neutral-100">
                {role.title}
                <span className="text-neutral-400 dark:text-neutral-500">
                  {" "}
                  ·{" "}
                </span>
                {role.url ? (
                  <ExtLink href={role.url}>{role.company}</ExtLink>
                ) : (
                  <span>{role.company}</span>
                )}
              </h2>
              <ul className="mt-2 space-y-2">
                {role.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
