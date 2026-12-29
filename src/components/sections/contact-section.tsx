
import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  Users,
  Monitor,
  Smartphone,
  MonitorSmartphone,
  CircleHelp,
  Network,
} from "lucide-react";

import {
  Container,
  Button,
} from "@/components/ui";

import {
  Reveal,
  Stagger,
  StaggerItem,
  Counter,
  Floating,
  MagneticButton,
  InteractiveCard,
} from "@/components/animations";

const platformLinks = [
  {
    icon: Monitor,
    title: "Web Admin Panel",
    description:
      "Explore centralized group administration, loan management and financial operations.",
    href: "/#web-admin",
    buttonText: "Explore Web Admin",
  },
  {
    icon: Smartphone,
    title: "Mobile Application",
    description:
      "Discover group financial management capabilities through a mobile interface.",
    href: "/#mobile-app",
    buttonText: "Explore Mobile App",
  },
];

const platformStats = [
  {
    icon: Users,
    value: 1000,
    prefix: "",
    suffix: "+",
    label: "Designed Group Capacity",
  },
  {
    icon: MonitorSmartphone,
    value: 2,
    prefix: "0",
    suffix: "",
    label: "Connected Platforms",
  },
  {
    icon: Layers,
    value: 1,
    prefix: "0",
    suffix: "",
    label: "Centralized Ecosystem",
  },
];

const networkNodes = [
  { x: 45, y: 40 },
  { x: 110, y: 20 },
  { x: 110, y: 120 },
  { x: 290, y: 20 },
  { x: 290, y: 120 },
  { x: 355, y: 40 },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="
        relative isolate overflow-hidden
        scroll-mt-24 border-t border-border
        bg-surface-secondary
        py-16 sm:py-24 lg:py-28
      "
    >

      {/* Decorative Section Background */}

      <div
        aria-hidden="true"
        className="
          grid-background pointer-events-none
          absolute inset-0 -z-10 opacity-20
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -left-48 top-0 -z-10
          h-[450px] w-[450px]
          rounded-full bg-primary/10 blur-3xl
        "
      />

      <Container>

        {/* Premium Main CTA Banner */}

        <Reveal distance={30}>

          <div
            className="
              relative isolate overflow-hidden
              rounded-[32px]
              bg-linear-to-br
              from-[#064E3B]
              via-[#047857]
              to-[#0F766E]
              px-5 py-10 text-white
              shadow-2xl sm:px-10 sm:py-14
              lg:rounded-[40px]
              lg:px-16 lg:py-20
            "
          >

            {/* Decorative Background Rings */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -left-48 -top-48 -z-10
                h-[500px] w-[500px]
                rounded-full border
                border-white/10
              "
            />

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -left-32 -top-32 -z-10
                h-[500px] w-[500px]
                rounded-full border
                border-white/10
              "
            />

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -bottom-48 -right-48 -z-10
                h-[550px] w-[550px]
                rounded-full border
                border-white/15
              "
            />

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -bottom-32 -right-32 -z-10
                h-[550px] w-[550px]
                rounded-full border
                border-white/10
              "
            />

            {/* Decorative Glow */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                left-1/2 top-0 -z-10
                h-72 w-72
                -translate-x-1/2
                rounded-full bg-white/10
                blur-3xl
              "
            />

            {/* Financial Network Illustration */}

            <div
              aria-hidden="true"
              className="
                relative mx-auto mb-5
                max-w-[400px]
              "
            >

              <svg
                viewBox="0 0 400 140"
                className="w-full"
              >

                {/* Network Connections */}

                {networkNodes.map((node, index) => (
                  <g key={index}>

                    <line
                      x1="200"
                      y1="70"
                      x2={node.x}
                      y2={node.y}
                      stroke="#A7F3D0"
                      strokeWidth="1.5"
                      strokeOpacity="0.5"
                      strokeDasharray="5 6"
                    />

                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="13"
                      fill="#34D399"
                      fillOpacity="0.12"
                      stroke="#A7F3D0"
                      strokeOpacity="0.6"
                    />

                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="4"
                      fill="#A7F3D0"
                    />

                  </g>
                ))}

                {/* Central Network Rings */}

                {[42, 52, 62].map((radius) => (
                  <circle
                    key={radius}
                    cx="200"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="#A7F3D0"
                    strokeOpacity="0.2"
                  />
                ))}

              </svg>

              {/* Floating Central Icon */}

              <div
                className="
                  absolute inset-0 flex
                  items-center justify-center
                "
              >

                <Floating distance={5} duration={5}>

                  <div
                    className="
                      flex h-16 w-16
                      items-center justify-center
                      rounded-3xl border
                      border-white/30
                      bg-white/15
                      text-white shadow-xl
                      backdrop-blur-sm
                      sm:h-20 sm:w-20
                    "
                  >
                    <Layers
                      size={36}
                      strokeWidth={1.6}
                    />
                  </div>

                </Floating>

              </div>

            </div>

            {/* Main CTA Content */}

            <div className="relative mx-auto max-w-4xl text-center">

              <div
                className="
                  mx-auto inline-flex items-center
                  gap-2 rounded-full
                  border border-white/20
                  bg-white/10 px-4 py-2
                  text-xs font-semibold
                  tracking-wide text-emerald-50
                "
              >
                <Network
                  size={16}
                  aria-hidden="true"
                />

                Discover New Life
              </div>

              <h2
                id="contact-heading"
                className="
                  mt-7 font-heading
                  text-3xl font-extrabold
                  leading-tight tracking-tight
                  text-white sm:text-4xl
                  lg:text-5xl xl:text-6xl
                "
              >
                One Platform. Multiple Groups.

                <span
                  className="
                    mt-3 block
                    text-[#F4D58D]
                  "
                >
                  One Connected Financial Ecosystem.
                </span>
              </h2>

              <p
                className="
                  mx-auto mt-6 max-w-3xl
                  text-sm leading-8
                  text-emerald-50
                  sm:text-base lg:text-lg
                "
              >
                Bring group administration, Sanga Loans,
                Bank Loans, financial transactions,
                reports, ledgers and profit sharing
                together through the New Life
                financial management platform.
              </p>

              {/* Main CTA Buttons */}

              <div
                className="
                  mt-9 flex flex-col
                  items-stretch justify-center
                  gap-4 sm:flex-row
                  sm:items-center
                "
              >

                <MagneticButton className="w-full sm:w-auto">

                  <Button
                    href="/#overview"
                    variant="accent"
                    size="lg"
                    className="w-full sm:w-auto"
                    rightIcon={
                      <ArrowRight
                        size={20}
                        aria-hidden="true"
                      />
                    }
                  >
                    Explore Platform
                  </Button>

                </MagneticButton>

                <Button
                  href="/#features"
                  variant="secondary"
                  size="lg"
                  className="
                    border-white/40
                    bg-white/10 text-white
                    hover:border-white
                    hover:bg-white/20
                    hover:text-white
                  "
                  rightIcon={
                    <ArrowUpRight
                      size={19}
                      aria-hidden="true"
                    />
                  }
                >
                  Discover Features
                </Button>

              </div>

            </div>

            {/* Platform Capacity Statistics */}

            <Stagger
              className="
                relative mt-12 grid
                gap-6 border-t
                border-white/20 pt-9
                sm:grid-cols-3
                lg:mt-16 lg:pt-12
              "
              staggerDelay={0.12}
            >

              {platformStats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <StaggerItem key={stat.label}>

                    <div
                      className="
                        flex h-full flex-col
                        items-center justify-center
                        rounded-2xl border
                        border-white/15
                        bg-white/5 p-5
                        text-center
                        transition-colors duration-300
                        hover:bg-white/10
                        sm:border-0
                        sm:bg-transparent
                      "
                    >

                      <Icon
                        size={28}
                        strokeWidth={1.7}
                        className="text-emerald-200"
                        aria-hidden="true"
                      />

                      <p
                        className="
                          mt-4 font-heading
                          text-3xl font-extrabold
                          text-white sm:text-4xl
                        "
                      >
                        <Counter
                          value={stat.value}
                          prefix={stat.prefix}
                          suffix={stat.suffix}
                        />
                      </p>

                      <p
                        className="
                          mt-2 text-xs
                          font-medium
                          text-emerald-50
                          sm:text-sm
                        "
                      >
                        {stat.label}
                      </p>

                    </div>

                  </StaggerItem>
                );
              })}

            </Stagger>

          </div>

        </Reveal>

        {/* Platform Navigation Cards */}

        <Stagger
          className="
            mt-6 grid gap-5
            md:grid-cols-2 lg:gap-6
          "
          staggerDelay={0.12}
        >

          {platformLinks.map((platform) => {
            const Icon = platform.icon;

            return (
              <StaggerItem key={platform.title}>

                <InteractiveCard
                  className="rounded-3xl p-6 sm:p-8"
                >

                  <article className="flex h-full flex-col">

                    <div className="flex items-start gap-4">

                      <div
                        className="
                          flex h-14 w-14 shrink-0
                          items-center justify-center
                          rounded-2xl
                          bg-primary-soft text-primary
                          transition-transform
                          duration-300
                          group-hover:scale-110
                          motion-reduce:transform-none
                        "
                      >
                        <Icon
                          size={28}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </div>

                      <div>

                        <h3
                          className="
                            font-heading text-xl
                            font-bold text-heading
                          "
                        >
                          {platform.title}
                        </h3>

                        <p
                          className="
                            mt-3 text-sm leading-7
                            text-body-text
                          "
                        >
                          {platform.description}
                        </p>

                      </div>

                    </div>

                    <div className="mt-auto pt-6">

                      <Link
                        href={platform.href}
                        className="
                          inline-flex items-center
                          gap-2 rounded-md
                          text-sm font-semibold
                          text-primary
                          focus-visible:outline-2
                          focus-visible:outline-offset-4
                          focus-visible:outline-ring
                        "
                      >
                        {platform.buttonText}

                        <ArrowUpRight
                          size={18}
                          className="
                            transition-transform
                            duration-300
                            group-hover:-translate-y-1
                            group-hover:translate-x-1
                            motion-reduce:transform-none
                          "
                          aria-hidden="true"
                        />

                      </Link>

                    </div>

                  </article>

                </InteractiveCard>

              </StaggerItem>
            );
          })}

        </Stagger>

        {/* Additional Information and FAQ */}

        <Reveal delay={0.15}>

          <div
            className="
              mt-6 flex flex-col gap-5
              rounded-3xl border border-border
              bg-surface p-6
              sm:p-8 lg:flex-row
              lg:items-center
              lg:justify-between
            "
          >

            <div className="flex items-start gap-4">

              <div
                className="
                  flex h-12 w-12 shrink-0
                  items-center justify-center
                  rounded-xl bg-primary-soft
                  text-primary
                "
              >
                <CircleHelp
                  size={25}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </div>

              <div>

                <h3
                  className="
                    font-heading text-lg
                    font-bold text-heading
                  "
                >
                  Looking for More Information?
                </h3>

                <p
                  className="
                    mt-2 max-w-2xl
                    text-sm leading-7
                    text-body-text
                  "
                >
                  Find answers to common questions
                  about New Life, its financial
                  capabilities and available platforms.
                </p>

              </div>

            </div>

            <Button
              href="/#faq"
              variant="secondary"
              className="shrink-0"
              rightIcon={
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                />
              }
            >
              View FAQs
            </Button>

          </div>

        </Reveal>

      </Container>

    </section>
  );
}
