
"use client";

import { useState } from "react";

import {
  MapPin,
  Navigation,
  ArrowUpRight,
  Mail,
  Phone,
  Map,
} from "lucide-react";

import {
  Container,
  SectionHeading,
  Button,
} from "@/components/ui";

import { Reveal } from "@/components/animations";

const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=Bengaluru%2C+Karnataka%2C+India";

export function ContactLocation() {
  const [showMap, setShowMap] = useState(false);

  return (
    <section
      id="contact-location"
      className="section-padding scroll-mt-28 border-y border-border bg-surface-secondary"
    >
      <Container>

        <SectionHeading
          eyebrow="OUR LOCATION"
          title="Connect With Us in Bengaluru."
          description="Explore our listed location and contact New Life for platform-related information."
        />

        <Reveal>

          <div className="grid overflow-hidden rounded-[32px] border border-border bg-surface shadow-card lg:grid-cols-[0.8fr_1.2fr]">

            {/* Location Information */}

            <div className="p-6 sm:p-8 lg:p-10">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-soft text-primary">

                <MapPin
                  size={32}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />

              </div>

              <h3 className="mt-6 font-heading text-2xl font-extrabold text-heading">
                New Life
              </h3>

              <p className="mt-3 text-base leading-7 text-body-text">
                Bengaluru, Karnataka, India
              </p>

              <p className="mt-4 text-sm leading-7 text-body-text">
                Contact us for information about
                New Life, product demonstrations
                and group financial management
                requirements.
              </p>

              <div className="mt-7 space-y-4">

                <a
                  href="mailto:sairajkatkar2005@gmail.com"
                  className="flex items-start gap-3 rounded-xl border border-border bg-background p-4 text-sm text-heading transition-colors hover:border-primary/40"
                >

                  <Mail
                    size={20}
                    className="shrink-0 text-primary"
                    aria-hidden="true"
                  />

                  <span className="min-w-0 wrap-break-word">
                    sairajkatkar2005@gmail.com
                  </span>

                </a>

                <a
                  href="tel:+917083232531"
                  className="flex items-center gap-3 rounded-xl border border-border bg-background p-4 text-sm text-heading transition-colors hover:border-primary/40"
                >

                  <Phone
                    size={20}
                    className="shrink-0 text-primary"
                    aria-hidden="true"
                  />

                  +91 70832 32531

                </a>

              </div>

              <div className="mt-7">

                <Button
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  fullWidth
                  leftIcon={
                    <Navigation
                      size={18}
                      aria-hidden="true"
                    />
                  }
                  rightIcon={
                    <ArrowUpRight
                      size={17}
                      aria-hidden="true"
                    />
                  }
                >
                  Explore Location
                </Button>

              </div>

            </div>

            {/* Google Maps */}

            <div className="relative min-h-[360px] overflow-hidden border-t border-border bg-background lg:min-h-[480px] lg:border-l lg:border-t-0">

              {showMap ? (

                <iframe
                  title="Map of Bengaluru, Karnataka"
                  src="https://maps.google.com/maps?q=Bengaluru%2C%20Karnataka%2C%20India&t=&z=11&ie=UTF8&iwloc=&output=embed"
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />

              ) : (

                <div className="grid-background flex h-full min-h-[360px] flex-col items-center justify-center gap-5 p-8 text-center">

                  <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-primary-soft text-primary">

                    <Map
                      size={40}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />

                  </div>

                  <h3 className="font-heading text-2xl font-extrabold text-heading">
                    Bengaluru, India
                  </h3>

                  <p className="max-w-sm text-sm leading-7 text-body-text">
                    Load the interactive Google Map
                    to explore the city. Loading the
                    map connects to Google Maps.
                  </p>

                  <Button
                    onClick={() => setShowMap(true)}
                    leftIcon={
                      <MapPin
                        size={18}
                        aria-hidden="true"
                      />
                    }
                  >
                    Load Interactive Map
                  </Button>

                </div>

              )}

            </div>

          </div>

        </Reveal>

        <p className="mt-5 text-center text-xs leading-6 text-body-text">
          The map represents the listed city location.
          Please contact us before planning an office visit.
        </p>

      </Container>
    </section>
  );
}
