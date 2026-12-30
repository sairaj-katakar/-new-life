
import {
  Monitor,
  Smartphone,
  Layers,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import {
  Container,
  SectionHeading,
  Button,
  Badge,
} from "@/components/ui";

import {
  Reveal,
  Floating,
  InteractiveCard,
} from "@/components/animations";

const platforms = [
  {
    title: "Web Admin Panel",
    label: "CENTRALIZED ADMINISTRATION",
    icon: Monitor,
    description:
      "A web-based administration experience designed to support centralized group and financial management.",
    href: "/web-admin",
    points: [
      "Multiple group administration",
      "Sanga Loans and Bank Loans",
      "Financial management capabilities",
    ],
  },
  {
    title: "Mobile Application",
    label: "CONNECTED MOBILE EXPERIENCE",
    icon: Smartphone,
    description:
      "A mobile platform designed to provide access to group administration and financial management activities.",
    href: "/mobile-app",
    points: [
      "Group management on the go",
      "Sanga Loans and Bank Loans",
      "Connected financial capabilities",
    ],
  },
];

export function PlatformAvailability() {
  return (
    <section className="section-padding bg-background">

      <Container>

        <SectionHeading
          eyebrow="PLATFORM AVAILABILITY"
          title="Connected Across Web and Mobile."
          description="Explore the two digital platforms that make up the New Life financial management ecosystem."
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-[1fr_140px_1fr]">

          {platforms.map((platform, index) => {

            const Icon = platform.icon;

            return (
              <div
                key={platform.title}
                className={
                  index === 0
                    ? "lg:col-start-1 lg:row-start-1"
                    : "lg:col-start-3 lg:row-start-1"
                }
              >

                <Reveal
                  direction={index === 0 ? "right" : "left"}
                  className="h-full"
                >

                  <InteractiveCard className="p-6 sm:p-8">

                    <div className="flex h-full flex-col">

                      {/* Platform illustration */}

                      <div className="relative isolate mb-7 flex h-48 items-center justify-center overflow-hidden rounded-2xl bg-primary-soft">

                        <div
                          aria-hidden="true"
                          className="grid-background absolute inset-0 -z-10 opacity-40"
                        />

                        <Floating distance={7}>

                          <div className="flex h-28 w-28 items-center justify-center rounded-3xl border border-border bg-surface text-primary shadow-card">

                            <Icon
                              size={58}
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />

                          </div>

                        </Floating>

                      </div>

                      <div>
                        <Badge>{platform.label}</Badge>
                      </div>

                      <h3 className="mt-5 font-heading text-2xl font-extrabold text-heading">
                        {platform.title}
                      </h3>

                      <p className="mt-4 text-sm leading-7 text-body-text sm:text-base">
                        {platform.description}
                      </p>

                      <ul className="mt-6 space-y-3">

                        {platform.points.map((point) => (

                          <li
                            key={point}
                            className="flex items-start gap-3"
                          >

                            <CheckCircle2
                              size={19}
                              className="mt-0.5 shrink-0 text-primary"
                              aria-hidden="true"
                            />

                            <span className="text-sm leading-6 text-body-text">
                              {point}
                            </span>

                          </li>

                        ))}

                      </ul>

                      <div className="mt-auto pt-8">

                        <Button
                          href={platform.href}
                          variant="secondary"
                          fullWidth
                          rightIcon={
                            <ArrowRight size={18} />
                          }
                        >
                          Explore Platform
                        </Button>

                      </div>

                    </div>

                  </InteractiveCard>

                </Reveal>

              </div>
            );
          })}

          {/* Central ecosystem connection */}

          <div className="hidden items-center justify-center lg:col-start-2 lg:row-start-1 lg:flex">

            <Reveal>

              <div className="flex flex-col items-center gap-4">

                <div className="h-16 w-px bg-linear-to-b from-transparent to-primary/40" />

                <Floating distance={5}>

                  <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-primary text-primary-foreground shadow-card">

                    <Layers
                      size={36}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />

                  </div>

                </Floating>

                <span className="text-center text-xs font-bold uppercase tracking-wider text-primary">
                  One Ecosystem
                </span>

                <div className="h-16 w-px bg-linear-to-b from-primary/40 to-transparent" />

              </div>

            </Reveal>

          </div>

        </div>

      </Container>

    </section>
  );
}
