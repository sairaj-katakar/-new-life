
import {
  Plus,
  MessageCircle,
  ArrowRight,
  Phone,
} from "lucide-react";

import {
  Container,
  SectionHeading,
  Button,
} from "@/components/ui";

import {
  Reveal,
  Stagger,
  StaggerItem,
} from "@/components/animations";

import { contactFaqs } from "@/data/contact-page";

export function ContactFAQ() {
  return (
    <section
      id="contact-faq"
      className="section-padding scroll-mt-28 bg-background"
    >
      <Container>

        <SectionHeading
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          title="Find Answers Before You Connect."
          description="Explore answers to common questions about the New Life platform and its financial management capabilities."
        />

        <div className="grid items-start gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">

          {/* FAQ Introduction */}

          <Reveal direction="right">

            <div className="rounded-[28px] border border-border bg-surface-secondary p-6 sm:p-8">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-soft text-primary">

                <MessageCircle
                  size={32}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />

              </div>

              <h3 className="mt-6 font-heading text-2xl font-extrabold text-heading">
                Still Have Questions?
              </h3>

              <p className="mt-4 text-sm leading-7 text-body-text">
                Connect with us to learn more about
                New Life, its financial management
                capabilities and connected platforms.
              </p>

              <div className="mt-6 space-y-3">

                <Button
                  href="tel:+917083232531"
                  fullWidth
                  leftIcon={
                    <Phone
                      size={18}
                      aria-hidden="true"
                    />
                  }
                >
                  Call Us
                </Button>

                <Button
                  href="/features"
                  variant="secondary"
                  fullWidth
                  rightIcon={
                    <ArrowRight
                      size={18}
                      aria-hidden="true"
                    />
                  }
                >
                  Explore All Features
                </Button>

              </div>

            </div>

          </Reveal>

          {/* FAQ Accordion */}

          <Stagger
            staggerDelay={0.07}
            className="space-y-4"
          >

            {contactFaqs.map((faq) => (

              <StaggerItem key={faq.id}>

                <details className="group overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-300 hover:border-primary/40 open:border-primary/40">

                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold leading-7 text-heading sm:p-6 [&::-webkit-details-marker]:hidden">

                    <span className="min-w-0">
                      {faq.question}
                    </span>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">

                      <Plus
                        size={20}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                      />

                    </span>

                  </summary>

                  <div className="border-t border-border px-5 py-5 sm:px-6">

                    <p className="wrap-break-word text-sm leading-7 text-body-text sm:text-base">
                      {faq.answer}
                    </p>

                  </div>

                </details>

              </StaggerItem>

            ))}

          </Stagger>

        </div>

      </Container>
    </section>
  );
}
