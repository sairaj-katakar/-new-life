
import {
  House,
  ArrowRight,
  Compass,
  Layers,
  MessageCircle,
} from "lucide-react";

import {
  Container,
  Button,
  Badge,
} from "@/components/ui";

import {
  Reveal,
  Floating,
} from "@/components/animations";

export default function NotFound() {
  return (
    <section className="hero-background relative isolate flex min-h-[75vh] items-center overflow-hidden py-20">

      <div
        aria-hidden="true"
        className="grid-background pointer-events-none absolute inset-0 -z-10 opacity-50"
      />

      <Container>

        <div className="mx-auto max-w-3xl text-center">

          <Reveal>

            <Badge
              icon={<Compass size={15} />}
            >
              PAGE NOT FOUND
            </Badge>

            <div className="relative mx-auto mt-8 flex h-48 max-w-sm items-center justify-center sm:h-64">

              <div
                aria-hidden="true"
                className="absolute h-44 w-44 rounded-full bg-primary-soft sm:h-60 sm:w-60"
              />

              <div
                aria-hidden="true"
                className="absolute h-36 w-36 rounded-full border border-dashed border-primary/30 sm:h-52 sm:w-52"
              />

              <Floating
                distance={8}
                duration={4}
                className="relative"
              >

                <span
                  aria-hidden="true"
                  className="gradient-text font-heading text-[110px] font-extrabold leading-none tracking-tighter sm:text-[180px]"
                >
                  404
                </span>

              </Floating>

            </div>

            <h1 className="mt-6 font-heading text-3xl font-extrabold tracking-tight text-heading sm:text-5xl">

              Looks Like You&apos;ve

              <span className="block text-primary">
                Lost Your Way.
              </span>

            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-body-text">

              The page you are looking for may have
              moved, been removed or no longer exists.
              Let&apos;s get you back to the New Life
              ecosystem.

            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">

              <Button
                href="/"
                size="lg"
                leftIcon={<House size={20} />}
              >
                Back to Home
              </Button>

              <Button
                href="/features"
                variant="secondary"
                size="lg"
                rightIcon={<ArrowRight size={20} />}
              >
                Explore Features
              </Button>

            </div>

          </Reveal>

          <Reveal delay={0.2}>

            <div className="mt-12 grid gap-4 sm:grid-cols-2">

              <Button
                href="/web-admin"
                variant="ghost"
                leftIcon={<Layers size={20} />}
                className="border-border bg-surface"
              >
                Explore Our Platforms
              </Button>

              <Button
                href="/contact"
                variant="ghost"
                leftIcon={<MessageCircle size={20} />}
                className="border-border bg-surface"
              >
                Contact Us
              </Button>

            </div>

          </Reveal>

        </div>

      </Container>

    </section>
  );
}
