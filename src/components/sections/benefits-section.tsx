
import {
  ArrowRight,
  ArrowUpRight,
  Network,
  Users,
  Layers,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import {
  Container,
  Badge,
  Button,
} from "@/components/ui";

import {
  Reveal,
  Stagger,
  StaggerItem,
  InteractiveCard,
  Counter,
  MagneticButton,
} from "@/components/animations";

import { platformBenefits } from "@/data/benefits";
import { cn } from "@/lib/utils";

const benefitTones = {
  emerald: {
    icon: "bg-primary-soft text-primary",
    line: "bg-primary",
    tag: "border-primary/20 bg-primary-soft text-primary",
  },
  teal: {
    icon: "bg-secondary/10 text-secondary",
    line: "bg-secondary",
    tag: "border-secondary/20 bg-secondary/10 text-secondary",
  },
  gold: {
    icon: "bg-accent/20 text-heading",
    line: "bg-accent",
    tag: "border-accent/30 bg-accent/10 text-heading",
  },
};

const networkNodes = Array.from(
  { length: 6 },
  (_, index) => {
    const angle = (index * Math.PI) / 3;

    return {
      id: index,
      x: 100 + 70 * Math.cos(angle),
      y: 100 + 70 * Math.sin(angle),
    };
  }
);

export function BenefitsSection() {
  return (
    <section
      id="benefits"
      aria-labelledby="benefits-heading"
      className="
        relative isolate overflow-hidden
        scroll-mt-24 border-y border-border
        bg-surface-secondary
        py-16 sm:py-24 lg:py-28
      "
    >

      {/* Decorative Background */}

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
          -right-48 top-0 -z-10
          h-[500px] w-[500px]
          rounded-full bg-primary/10 blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-48 -left-48 -z-10
          h-[450px] w-[450px]
          rounded-full bg-secondary/10 blur-3xl
        "
      />

      <Container>

        {/* Section Introduction */}

        <Reveal>

          <div className="mx-auto mb-14 max-w-4xl text-center">

            <Badge
              icon={
                <Sparkles
                  size={16}
                  aria-hidden="true"
                />
              }
            >
              Why Choose New Life
            </Badge>

            <h2
              id="benefits-heading"
              className="
                mt-6 font-heading
                text-3xl font-extrabold
                leading-tight tracking-tight
                text-heading sm:text-4xl
                lg:text-5xl
              "
            >
              Built Around Your Groups.

              <span className="gradient-text mt-2 block">
                Designed for Better Management.
              </span>
            </h2>

            <p
              className="
                mx-auto mt-5 max-w-3xl
                text-base leading-8
                text-body-text sm:text-lg
              "
            >
              Discover the benefits of bringing group
              administration, financial operations,
              reporting and profit sharing together
              through one centralized platform.
            </p>

          </div>

        </Reveal>

        {/* Featured Capacity Banner */}

        <Reveal distance={30}>

          <article
            className="
              group relative isolate
              overflow-hidden rounded-[32px]
              bg-linear-to-br
              from-[#064E3B]
              via-[#047857]
              to-[#0F766E]
              p-6 text-white shadow-xl
              sm:p-10 lg:p-14
            "
          >

            {/* Decorative Rings */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -right-32 -top-32 -z-10
                h-96 w-96 rounded-full
                border border-white/15
              "
            />

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -right-20 -top-20 -z-10
                h-96 w-96 rounded-full
                border border-white/10
              "
            />

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -bottom-40 -left-20 -z-10
                h-96 w-96 rounded-full
                bg-white/10 blur-3xl
              "
            />

            <div
              className="
                grid items-center gap-10
                lg:grid-cols-[1.2fr_0.8fr]
              "
            >

              {/* Banner Information */}

              <div>

                <div
                  className="
                    flex h-14 w-14
                    items-center justify-center
                    rounded-2xl border
                    border-white/20 bg-white/10
                  "
                >
                  <Network
                    size={30}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </div>

                <p
                  className="
                    mt-6 text-xs font-bold
                    uppercase tracking-widest
                    text-emerald-100
                  "
                >
                  Centralized Financial Ecosystem
                </p>

                <h3
                  className="
                    mt-4 font-heading
                    text-2xl font-extrabold
                    leading-tight text-white
                    sm:text-3xl lg:text-4xl
                  "
                >
                  Centralized Management at Scale.
                </h3>

                <p
                  className="
                    mt-5 max-w-2xl
                    text-sm leading-8
                    text-emerald-50 sm:text-base
                  "
                >
                  New Life is designed to bring multiple
                  groups, financial activities and
                  administrative capabilities together
                  through one centralized digital platform.
                </p>

                {/* Capacity Highlights */}

                <div className="mt-7 grid gap-3 sm:grid-cols-2">

                  {[
                    "Multiple Group Management",
                    "Centralized Financial Records",
                    "Web and Mobile Platforms",
                    "Unified Financial Administration",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle2
                        size={19}
                        className="shrink-0 text-emerald-200"
                        aria-hidden="true"
                      />

                      <span className="text-sm text-white">
                        {item}
                      </span>
                    </div>
                  ))}

                </div>

                <div className="mt-8">

                  <Button
                    href="/#overview"
                    variant="accent"
                    size="lg"
                    rightIcon={
                      <ArrowRight
                        size={19}
                        aria-hidden="true"
                      />
                    }
                  >
                    Explore Our Ecosystem
                  </Button>

                </div>

              </div>

              {/* Capacity Visualization */}

              <div
                className="
                  rounded-3xl border
                  border-white/20 bg-white/10
                  p-6 text-center
                  backdrop-blur-sm sm:p-8
                "
              >

                <svg
                  viewBox="0 0 200 200"
                  aria-hidden="true"
                  className="
                    mx-auto w-full max-w-[220px]
                    transition-transform duration-500
                    group-hover:scale-105
                    motion-reduce:transform-none
                  "
                >

                  {/* Network Rings */}

                  {[35, 52, 70].map((radius) => (
                    <circle
                      key={radius}
                      cx="100"
                      cy="100"
                      r={radius}
                      fill="none"
                      stroke="white"
                      strokeOpacity="0.15"
                      strokeDasharray="4 5"
                    />
                  ))}

                  {/* Network Connections */}

                  {networkNodes.map((node) => (
                    <g key={node.id}>

                      <line
                        x1="100"
                        y1="100"
                        x2={node.x}
                        y2={node.y}
                        stroke="#A7F3D0"
                        strokeOpacity="0.6"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />

                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="13"
                        fill="#047857"
                        stroke="#A7F3D0"
                        strokeWidth="1.5"
                      />

                      <circle
                        cx={node.x}
                        cy={node.y - 3}
                        r="3"
                        fill="#D1FAE5"
                      />

                      <path
                        d={`
                          M ${node.x - 6} ${node.y + 6}
                          Q ${node.x - 6} ${node.y}
                          ${node.x} ${node.y}
                          Q ${node.x + 6} ${node.y}
                          ${node.x + 6} ${node.y + 6}
                        `}
                        fill="#D1FAE5"
                      />

                    </g>
                  ))}

                  {/* Central Hub */}

                  <circle
                    cx="100"
                    cy="100"
                    r="31"
                    fill="#34D399"
                    fillOpacity="0.15"
                  />

                  <circle
                    cx="100"
                    cy="100"
                    r="25"
                    fill="#D1FAE5"
                  />

                  <text
                    x="100"
                    y="104"
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="800"
                    fill="#064E3B"
                  >
                    NL
                  </text>

                </svg>

                <div
                  className="
                    mt-3 font-heading
                    text-5xl font-extrabold
                    text-white sm:text-6xl
                  "
                >
                  <Counter
                    value={1000}
                    suffix="+"
                  />
                </div>

                <p
                  className="
                    mt-3 text-sm font-semibold
                    text-emerald-50
                  "
                >
                  Designed Group Capacity
                </p>

                <p
                  className="
                    mt-2 text-xs leading-relaxed
                    text-emerald-100
                  "
                >
                  One centralized platform for
                  multi-group administration.
                </p>

              </div>

            </div>

          </article>

        </Reveal>

        {/* Premium Benefits Grid */}

        <Stagger
          className="
            mt-6 grid grid-cols-1 gap-5
            md:grid-cols-2
            xl:grid-cols-3 xl:gap-6
          "
          staggerDelay={0.1}
        >

          {platformBenefits.map((benefit) => {
            const Icon = benefit.icon;

            const tone = benefitTones[benefit.tone];

            return (
              <StaggerItem key={benefit.id}>

                <InteractiveCard
                  className="
                    min-h-[300px]
                    rounded-3xl p-6 sm:p-8
                  "
                >

                  <article className="flex h-full flex-col">

                    {/* Benefit Icon */}

                    <div className="flex items-start justify-between gap-3">

                      <div
                        className={cn(
                          "flex h-14 w-14",
                          "items-center justify-center",
                          "rounded-2xl",
                          "transition-transform duration-300",
                          "group-hover:scale-110",
                          "motion-reduce:transform-none",
                          tone.icon
                        )}
                      >
                        <Icon
                          size={28}
                          strokeWidth={1.7}
                          aria-hidden="true"
                        />
                      </div>

                      <Sparkles
                        size={19}
                        aria-hidden="true"
                        className="
                          text-primary opacity-30
                          transition-opacity duration-300
                          group-hover:opacity-100
                        "
                      />

                    </div>

                    {/* Benefit Information */}

                    <h3
                      className="
                        mt-6 font-heading
                        text-xl font-bold
                        leading-snug text-heading
                      "
                    >
                      {benefit.title}
                    </h3>

                    <p
                      className="
                        mt-3 text-sm leading-7
                        text-body-text
                      "
                    >
                      {benefit.description}
                    </p>

                    {/* Benefit Highlights */}

                    <div className="mt-auto pt-6">

                      <div className="flex flex-wrap gap-2">

                        {benefit.highlights.map(
                          (highlight) => (
                            <span
                              key={highlight}
                              className={cn(
                                "rounded-full border",
                                "px-3 py-1.5",
                                "text-[10px] font-semibold",
                                tone.tag
                              )}
                            >
                              {highlight}
                            </span>
                          )
                        )}

                      </div>

                      {/* Animated Accent Line */}

                      <div
                        aria-hidden="true"
                        className={cn(
                          "mt-6 h-1 w-10 rounded-full",
                          "transition-all duration-500",
                          "group-hover:w-24",
                          "motion-reduce:transition-none",
                          tone.line
                        )}
                      />

                    </div>

                  </article>

                </InteractiveCard>

              </StaggerItem>
            );
          })}

        </Stagger>

        {/* Bottom Call to Action */}

        <Reveal delay={0.2}>

          <div
            className="
              relative mt-12 overflow-hidden
              rounded-3xl border border-border
              bg-surface p-6 sm:p-9
              lg:mt-16
            "
          >

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -right-20 -top-20
                h-64 w-64 rounded-full
                bg-primary/10 blur-3xl
              "
            />

            <div
              className="
                relative flex flex-col gap-6
                lg:flex-row lg:items-center
                lg:justify-between
              "
            >

              <div className="flex items-start gap-4">

                <div
                  className="
                    hidden h-14 w-14 shrink-0
                    items-center justify-center
                    rounded-2xl bg-primary-soft
                    text-primary sm:flex
                  "
                >
                  <Users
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
                      sm:text-2xl
                    "
                  >
                    Discover a Unified Approach
                    to Group Finance.
                  </h3>

                  <p
                    className="
                      mt-3 max-w-2xl
                      text-sm leading-7
                      text-body-text
                    "
                  >
                    Explore how New Life brings
                    group administration and essential
                    financial capabilities together.
                  </p>

                </div>

              </div>

              <div className="flex shrink-0 flex-wrap gap-3">

                <MagneticButton>

                  <Button
                    href="/#features"
                    rightIcon={
                      <ArrowUpRight
                        size={18}
                        aria-hidden="true"
                      />
                    }
                  >
                    Explore Features
                  </Button>

                </MagneticButton>

                <Button
                  href="/#how-it-works"
                  variant="secondary"
                  leftIcon={
                    <Layers
                      size={17}
                      aria-hidden="true"
                    />
                  }
                >
                  How It Works
                </Button>

              </div>

            </div>

          </div>

        </Reveal>

      </Container>

    </section>
  );
}
