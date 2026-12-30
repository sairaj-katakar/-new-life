
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import {
  Send,
  Headset,
  ShieldCheck,
  CheckCircle2,
  RotateCcw,
  ArrowUpRight,
  MessageCircle,
  Mail,
  MapPin,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Container,
  SectionHeading,
} from "@/components/ui";

import { Reveal } from "@/components/animations";

import {
  enquiryTypes,
  contactDetails,
} from "@/data/contact-page";

const CONTACT_EMAIL = "sairajkatkar2005@gmail.com";
const WHATSAPP_NUMBER = "917083232531";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  organization: "",
  enquiryType: "General Enquiry",
  message: "",
  privacyAccepted: false,
};

type ContactFormData = typeof initialForm;

const inputClass =
  "min-h-12 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-heading outline-none transition-colors duration-300 placeholder:text-body-text/70 focus:border-primary focus:ring-2 focus:ring-primary/15";

const labelClass =
  "mb-2 block text-sm font-semibold text-heading";

export function ContactForm() {
  const [form, setForm] =
    useState<ContactFormData>(initialForm);

  const [preview, setPreview] =
    useState<ContactFormData | null>(null);

  const [error, setError] = useState("");

  const reduceMotion = useReducedMotion();

  function updateField<K extends keyof ContactFormData>(
    field: K,
    value: ContactFormData[K]
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setPreview(null);
    setError("");
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (
      !form.fullName.trim() ||
      !form.email.trim() ||
      !form.message.trim() ||
      !form.privacyAccepted
    ) {
      setError(
        "Please complete all required fields and acknowledge the Privacy Policy."
      );
      return;
    }

    setError("");

    setPreview({
      ...form,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      organization: form.organization.trim(),
      message: form.message.trim(),
    });
  }

  function resetForm() {
    setForm({ ...initialForm });
    setPreview(null);
    setError("");
  }

  function createEmailLink(data: ContactFormData) {
    const subject = `New Life - ${data.enquiryType}`;

    const body = [
      "Hello New Life Team,",
      "",
      `Name: ${data.fullName}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || "Not provided"}`,
      `Organization: ${data.organization || "Not provided"}`,
      `Enquiry Type: ${data.enquiryType}`,
      "",
      "Message:",
      data.message,
      "",
      "Thank you.",
    ].join("\n");

    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  const whatsappLink =
    `https://wa.me/${WHATSAPP_NUMBER}?text=` +
    encodeURIComponent(
      "Hello, I would like to know more about New Life."
    );

  return (
    <section
      id="contact-form"
      className="section-padding scroll-mt-28 border-y border-border bg-surface-secondary"
    >
      <Container>

        <SectionHeading
          eyebrow="GET IN TOUCH"
          title="Tell Us About Your Requirements."
          description="Connect with New Life for product information, group management enquiries and platform demonstrations."
        />

        <div className="grid items-start gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-8">

          {/* Enquiry Form */}

          <Reveal direction="right" className="min-w-0">

            <div className="rounded-[28px] border border-border bg-surface p-5 shadow-card sm:p-8 lg:p-10">

              <div className="mb-8">

                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                  <Mail size={28} aria-hidden="true" />
                </div>

                <h3 className="font-heading text-2xl font-extrabold text-heading sm:text-3xl">
                  Get in Touch
                </h3>

                <p className="mt-3 text-sm leading-7 text-body-text">
                  Complete the form to prepare your
                  enquiry and send it using your email
                  application.
                </p>

                <p className="mt-3 text-xs text-body-text">
                  Fields marked with * are required.
                </p>

              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-6"
              >

                <div className="grid gap-5 sm:grid-cols-2">

                  {/* Full Name */}

                  <div>
                    <label
                      htmlFor="fullName"
                      className={labelClass}
                    >
                      Full Name *
                    </label>

                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="Enter your full name"
                      required
                      maxLength={100}
                      value={form.fullName}
                      onChange={(event) =>
                        updateField(
                          "fullName",
                          event.target.value
                        )
                      }
                      className={inputClass}
                    />
                  </div>

                  {/* Email */}

                  <div>
                    <label
                      htmlFor="email"
                      className={labelClass}
                    >
                      Email Address *
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="Enter your email"
                      required
                      maxLength={254}
                      value={form.email}
                      onChange={(event) =>
                        updateField(
                          "email",
                          event.target.value
                        )
                      }
                      className={inputClass}
                    />
                  </div>

                  {/* Phone */}

                  <div>
                    <label
                      htmlFor="phone"
                      className={labelClass}
                    >
                      Phone Number
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 XXXXX XXXXX"
                      maxLength={25}
                      value={form.phone}
                      onChange={(event) =>
                        updateField(
                          "phone",
                          event.target.value
                        )
                      }
                      className={inputClass}
                    />
                  </div>

                  {/* Organization */}

                  <div>
                    <label
                      htmlFor="organization"
                      className={labelClass}
                    >
                      Organization
                    </label>

                    <input
                      id="organization"
                      name="organization"
                      type="text"
                      autoComplete="organization"
                      placeholder="Organization name"
                      maxLength={150}
                      value={form.organization}
                      onChange={(event) =>
                        updateField(
                          "organization",
                          event.target.value
                        )
                      }
                      className={inputClass}
                    />
                  </div>

                </div>

                {/* Enquiry Category */}

                <div>
                  <label
                    htmlFor="enquiryType"
                    className={labelClass}
                  >
                    Enquiry Type *
                  </label>

                  <select
                    id="enquiryType"
                    name="enquiryType"
                    required
                    value={form.enquiryType}
                    onChange={(event) =>
                      updateField(
                        "enquiryType",
                        event.target.value
                      )
                    }
                    className={`${inputClass} cursor-pointer`}
                  >
                    {enquiryTypes.map((type) => (
                      <option
                        key={type}
                        value={type}
                        className="bg-surface text-heading"
                      >
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}

                <div>

                  <div className="mb-2 flex items-center justify-between gap-3">

                    <label
                      htmlFor="message"
                      className="text-sm font-semibold text-heading"
                    >
                      Your Message *
                    </label>

                    <span className="text-xs text-body-text">
                      {form.message.length}/1000
                    </span>

                  </div>

                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    maxLength={1000}
                    placeholder="Tell us about your requirements..."
                    value={form.message}
                    onChange={(event) =>
                      updateField(
                        "message",
                        event.target.value
                      )
                    }
                    className={`${inputClass} resize-y`}
                  />

                  <p className="mt-2 text-xs leading-6 text-body-text">
                    Please do not include passwords,
                    bank account details or confidential
                    financial information.
                  </p>

                </div>

                {/* Privacy Acknowledgement */}

                <div className="flex items-start gap-3 rounded-xl border border-border bg-background p-4">

                  <input
                    id="privacyAccepted"
                    name="privacyAccepted"
                    type="checkbox"
                    required
                    checked={form.privacyAccepted}
                    onChange={(event) =>
                      updateField(
                        "privacyAccepted",
                        event.target.checked
                      )
                    }
                    className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-primary"
                  />

                  <div className="text-sm leading-6 text-body-text">

                    <label
                      htmlFor="privacyAccepted"
                      className="cursor-pointer"
                    >
                      I have read the Privacy Policy
                      and understand how this enquiry
                      form works.
                    </label>

                    {" "}

                    <Link
                      href="/privacy-policy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-primary underline underline-offset-4"
                    >
                      View Privacy Policy
                    </Link>

                  </div>

                </div>

                {/* Validation Error */}

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-error/30 bg-error/10 p-4 text-sm text-error"
                  >
                    {error}
                  </p>
                )}

                {/* Form Buttons */}

                <div className="flex flex-col gap-3 sm:flex-row">

                  <button
                    type="submit"
                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-3 rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-colors duration-300 hover:bg-primary-hover"
                  >
                    <Send size={19} aria-hidden="true" />
                    Preview Enquiry
                  </button>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 font-semibold text-heading transition-colors hover:border-primary hover:text-primary"
                  >
                    <RotateCcw
                      size={18}
                      aria-hidden="true"
                    />
                    Reset
                  </button>

                </div>

                {/* Enquiry Preview */}

                <AnimatePresence>

                  {preview && (
                    <motion.div
                      initial={
                        reduceMotion
                          ? false
                          : { opacity: 0, y: 12 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.3,
                      }}
                      className="rounded-2xl border border-primary/30 bg-primary-soft p-5"
                    >

                      <div
                        role="status"
                        className="flex items-start gap-3"
                      >

                        <CheckCircle2
                          size={24}
                          className="mt-0.5 shrink-0 text-primary"
                          aria-hidden="true"
                        />

                        <div>
                          <h4 className="font-bold text-heading">
                            Your Enquiry Is Ready
                          </h4>

                          <p className="mt-2 text-sm leading-6 text-body-text">
                            Review your information below.
                            No message has been sent yet.
                          </p>
                        </div>

                      </div>

                      <dl className="mt-5 space-y-3 wrap-break-word text-sm text-heading">

                        <div>
                          <dt className="font-bold">Name</dt>
                          <dd>{preview.fullName}</dd>
                        </div>

                        <div>
                          <dt className="font-bold">Email</dt>
                          <dd>{preview.email}</dd>
                        </div>

                        {preview.phone && (
                          <div>
                            <dt className="font-bold">
                              Phone
                            </dt>
                            <dd>{preview.phone}</dd>
                          </div>
                        )}

                        {preview.organization && (
                          <div>
                            <dt className="font-bold">
                              Organization
                            </dt>
                            <dd>{preview.organization}</dd>
                          </div>
                        )}

                        <div>
                          <dt className="font-bold">
                            Enquiry Type
                          </dt>
                          <dd>{preview.enquiryType}</dd>
                        </div>

                        <div>
                          <dt className="font-bold">
                            Message
                          </dt>
                          <dd className="whitespace-pre-wrap">
                            {preview.message}
                          </dd>
                        </div>

                      </dl>

                      <a
                        href={createEmailLink(preview)}
                        className="mt-6 flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                      >
                        <Mail
                          size={19}
                          aria-hidden="true"
                        />

                        Open Email Draft

                        <ArrowUpRight
                          size={17}
                          aria-hidden="true"
                        />
                      </a>

                      <p className="mt-3 text-xs leading-6 text-body-text">
                        This opens your configured email
                        application. Review and send the
                        message from there.
                      </p>

                    </motion.div>
                  )}

                </AnimatePresence>

              </form>

            </div>

          </Reveal>

          {/* Contact Information Sidebar */}

          <Reveal direction="left" className="min-w-0">

            <aside className="relative isolate overflow-hidden rounded-[28px] bg-linear-to-br from-[#064E3B] via-[#047857] to-[#0F766E] p-6 text-white shadow-xl sm:p-8">

              <div
                aria-hidden="true"
                className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full border border-white/20"
              />

              <div
                aria-hidden="true"
                className="absolute -bottom-24 -left-24 -z-10 h-72 w-72 rounded-full border border-white/15"
              />

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10">

                <Headset
                  size={34}
                  strokeWidth={1.7}
                  className="text-[#F4D58D]"
                  aria-hidden="true"
                />

              </div>

              <h3 className="mt-6 font-heading text-3xl font-extrabold text-white">
                Let&apos;s Connect.
              </h3>

              <p className="mt-4 text-sm leading-7 text-emerald-50">
                Have questions about New Life?
                Connect with us to explore our
                group financial management solutions.
              </p>

              {/* Contact Details */}

              <div className="mt-8 space-y-5">

                {contactDetails.map((detail) => {
                  const Icon = detail.icon;

                  const isExternal =
                    detail.href.startsWith("https://");

                  return (
                    <div
                      key={detail.id}
                      className="flex items-start gap-4 border-b border-white/15 pb-5"
                    >

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10">

                        <Icon
                          size={22}
                          className="text-[#F4D58D]"
                          aria-hidden="true"
                        />

                      </div>

                      <div className="min-w-0 flex-1">

                        <h4 className="font-semibold text-white">
                          {detail.title}
                        </h4>

                        {detail.href ? (
                          <a
                            href={detail.href}
                            target={
                              isExternal
                                ? "_blank"
                                : undefined
                            }
                            rel={
                              isExternal
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="mt-1 flex items-start gap-2 wrap-break-word text-sm leading-6 text-emerald-50 hover:underline"
                          >
                            <span className="min-w-0">
                              {detail.value}
                            </span>

                            <ArrowUpRight
                              size={15}
                              className="mt-1 shrink-0"
                              aria-hidden="true"
                            />
                          </a>
                        ) : (
                          <p className="mt-1 text-sm leading-6 text-emerald-100">
                            {detail.value}
                          </p>
                        )}

                      </div>

                    </div>
                  );
                })}

              </div>

              {/* WhatsApp Contact */}

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#25D366] px-5 py-4 font-bold text-[#052E16] transition-all duration-300 hover:-translate-y-1 hover:bg-[#20BD5A] hover:shadow-lg motion-reduce:transform-none"
              >
                <MessageCircle
                  size={22}
                  aria-hidden="true"
                />

                Chat on WhatsApp

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                />
              </a>

              {/* Location Link */}

              <a
                href="https://www.google.com/maps/search/?api=1&query=Bengaluru%2C+Karnataka%2C+India"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex min-h-12 w-full items-center justify-center gap-3 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                <MapPin size={19} aria-hidden="true" />

                View Bengaluru on Map

                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                />
              </a>

              {/* Privacy Information */}

              <div className="mt-8 rounded-2xl border border-white/20 bg-white/10 p-5">

                <ShieldCheck
                  size={28}
                  className="text-[#F4D58D]"
                  aria-hidden="true"
                />

                <h4 className="mt-4 font-bold text-white">
                  Your Privacy Matters
                </h4>

                <p className="mt-3 text-sm leading-7 text-emerald-50">
                  Your enquiry is prepared locally
                  in your browser. Information is
                  only sent when you choose to send
                  it through your email application.
                </p>

                <Link
                  href="/privacy-policy"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#F4D58D] hover:underline"
                >
                  Privacy Policy

                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                  />
                </Link>

              </div>

            </aside>

          </Reveal>

        </div>

      </Container>
    </section>
  );
}
