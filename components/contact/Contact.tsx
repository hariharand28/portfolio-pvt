'use client';

import { FormEvent, ReactNode, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Code2,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  X,
} from 'lucide-react';

import { ScrollReveal } from '@/components/effects/ScrollReveal';
import { MagneticButton } from '@/components/effects/MagneticButton';
import { profile } from '@/data/profile';

export function Contact() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    if (!showPopup) return;

    const timer = window.setTimeout(() => {
      setShowPopup(false);
    }, 4000);

    return () => window.clearTimeout(timer);
  }, [showPopup]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const subject = String(formData.get('subject') || '').trim();
    const message = String(formData.get('message') || '').trim();

    const finalSubject =
      subject || `Portfolio enquiry from ${name || 'Website visitor'}`;

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      '',
      message,
    ].join('\n');

    const mailto = [
      `mailto:${profile.email}`,
      `?subject=${encodeURIComponent(finalSubject)}`,
      `&body=${encodeURIComponent(body)}`,
    ].join('');

    setShowPopup(true);

    window.setTimeout(() => {
      window.location.href = mailto;
    }, 500);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden"
      aria-labelledby="contact-heading"
    >
      {/* =========================================================
          BACKGROUND
      ========================================================== */}

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 70% at 50% 0%, rgba(88,7,17,0.25) 0%, rgba(18,3,7,0.70) 42%, rgba(3,3,5,0.98) 84%)',
        }}
      />

      <motion.div
        className="pointer-events-none absolute -left-[16%] top-[10%] h-[500px] w-[500px] rounded-full blur-[150px]"
        animate={{
          opacity: [0.10, 0.17, 0.10],
          x: [0, 15, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          background:
            'radial-gradient(circle, rgba(198,18,40,0.35), transparent 70%)',
        }}
      />

      <motion.div
        className="pointer-events-none absolute -right-[15%] bottom-[5%] h-[500px] w-[500px] rounded-full blur-[165px]"
        animate={{
          opacity: [0.04, 0.08, 0.04],
          x: [0, -15, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          background:
            'radial-gradient(circle, rgba(30,60,125,0.20), transparent 70%)',
        }}
      />

      <img
        src="/images/effects/click-web.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-[240px] -top-[220px] h-[600px] w-[600px] object-contain opacity-[0.04]"
        style={{
          transform: 'rotate(-15deg)',
        }}
      />

      <img
        src="/images/effects/click-web.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[250px] -right-[220px] h-[620px] w-[620px] object-contain opacity-[0.035]"
        style={{
          transform: 'rotate(168deg)',
        }}
      />

      <div
        className="pointer-events-none absolute left-0 right-0 top-[20%] h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(227,27,47,0.24), transparent)',
        }}
      />

      {/* =========================================================
          CONTENT
      ========================================================== */}

      <div className="container relative z-10 mx-auto max-w-[1380px] px-6 py-24 md:px-10 md:py-32">
        {/* =======================================================
            HEADING
        ======================================================== */}

        <ScrollReveal direction="up">
          <div className="max-w-4xl">
            <p
              className="mb-4 uppercase"
              style={{
                color: '#E31B2F',
                fontSize: '0.68rem',
                fontWeight: 900,
                letterSpacing: '0.24em',
              }}
            >
              Contact
            </p>

            <h2
              id="contact-heading"
              className="font-black tracking-[-0.045em]"
              style={{
                color: '#F4F4F4',
                fontSize: 'clamp(3.1rem, 7vw, 6.2rem)',
                lineHeight: 0.9,
              }}
            >
              Get in
              <span
                className="ml-3"
                style={{
                  color: '#E31B2F',
                }}
              >
                Touch
              </span>
            </h2>

            <p
              className="mt-6 max-w-2xl"
              style={{
                color: 'rgba(255,255,255,0.52)',
                fontSize: '1rem',
                lineHeight: 1.8,
              }}
            >
              Have a project, opportunity, idea, or question?
              <br />
              Send me a message and let&apos;s talk.
            </p>
          </div>
        </ScrollReveal>

        {/* =======================================================
            MAIN GRID
        ======================================================== */}

        <div className="mt-14 grid gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          {/* =====================================================
              LEFT — DETAILS
          ====================================================== */}

          <ScrollReveal direction="left">
            <div className="relative">
              <h3
                className="font-black"
                style={{
                  color: '#F2F2F2',
                  fontSize: '2rem',
                  lineHeight: 1.05,
                }}
              >
                Let&apos;s work together.
              </h3>

              <p
                className="mt-5 max-w-md"
                style={{
                  color: 'rgba(255,255,255,0.48)',
                  fontSize: '0.9rem',
                  lineHeight: 1.85,
                }}
              >
                I&apos;m interested in software engineering opportunities,
                meaningful collaborations, and building products that solve
                real problems.
              </p>

              {/* Contact details */}
              <div className="mt-9 space-y-6">
                <ContactItem
                  icon={<Mail size={18} />}
                  label="Email"
                  value={profile.email}
                  href={`mailto:${profile.email}`}
                />

                <ContactItem
                  icon={<Phone size={18} />}
                  label="Phone"
                  value="9600949684"
                  href="tel:+919600949684"
                />

                <ContactItem
                  icon={<MapPin size={18} />}
                  label="Location"
                  value="Kanchipuram, India"
                />
              </div>

              {/* Divider */}
              <div
                className="my-10 h-px"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(255,255,255,0.10), transparent)',
                }}
              />

              {/* Social */}
              <div>
                <p
                  className="mb-4 uppercase"
                  style={{
                    color: 'rgba(255,255,255,0.30)',
                    fontSize: '0.58rem',
                    fontWeight: 900,
                    letterSpacing: '0.18em',
                  }}
                >
                  Connect
                </p>

                <div className="flex flex-wrap gap-3">
                  <SocialLink
                    href={profile.github}
                    label="GitHub"
                    logo="/images/logos/github.webp"
                  />

                  <SocialLink
                    href={profile.linkedin}
                    label="LinkedIn"
                    logo="/images/logos/linkedin.webp"

                  />

                  <SocialLink
                    href={profile.leetcode}
                    label="LeetCode"
                    logo="/tech/leetcode.png"
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* =====================================================
              RIGHT — MESSAGE
          ====================================================== */}

          <ScrollReveal direction="right" delay={0.08}>
            <div className="relative">
              {/* simple red line */}
              <div
                className="mb-8 h-px w-full"
                style={{
                  background:
                    'linear-gradient(90deg, #E31B2F, rgba(227,27,47,0.12), transparent)',
                }}
              />

              <div className="mb-8">
                <p
                  className="mb-2 uppercase"
                  style={{
                    color: '#E31B2F',
                    fontSize: '0.62rem',
                    fontWeight: 900,
                    letterSpacing: '0.20em',
                  }}
                >
                  Send a message
                </p>

                <h3
                  className="font-black"
                  style={{
                    color: '#F4F4F4',
                    fontSize: '2rem',
                    lineHeight: 1.05,
                  }}
                >
                  Tell me what you&apos;re building.
                </h3>
              </div>

              <form
                onSubmit={handleSubmit}
                className="max-w-[700px] space-y-6"
              >
                {/* Name / Email */}
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field
                    id="contact-name"
                    name="name"
                    label="Name"
                    placeholder="Your name"
                    type="text"
                    required
                  />

                  <Field
                    id="contact-email"
                    name="email"
                    label="Email"
                    placeholder="you@example.com"
                    type="email"
                    required
                  />
                </div>

                {/* Subject */}
                <Field
                  id="contact-subject"
                  name="subject"
                  label="Subject"
                  placeholder="What is this about?"
                  type="text"
                />

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block"
                    style={{
                      color: '#EAEAEA',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                    }}
                  >
                    Message
                    <span
                      className="ml-1"
                      style={{
                        color: '#E31B2F',
                      }}
                    >
                      *
                    </span>
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Write your message here..."
                    className="w-full resize-none rounded-xl border bg-transparent px-4 py-3.5 text-[0.88rem] text-white outline-none transition-all duration-300 placeholder:text-white/25 focus:border-red-500/60 focus:ring-1 focus:ring-red-500/20"
                    style={{
                      borderColor: 'rgba(255,255,255,0.12)',
                    }}
                  />
                </div>

                {/* Send */}
                <div className="pt-1">
                  <MagneticButton>
                    <button
                      type="submit"
                      className="group inline-flex min-h-[50px] items-center gap-3 rounded-xl border px-7 transition-all duration-300"
                      style={{
                        borderColor: 'rgba(227,27,47,0.55)',
                        background: '#B51224',
                        color: '#FFFFFF',
                        fontSize: '0.68rem',
                        fontWeight: 900,
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                      }}
                    >
                      Send Message

                      <Send
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </button>
                  </MagneticButton>
                </div>
              </form>
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom separator */}
        <div
          className="mt-24 h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)',
          }}
        />
      </div>

      {/* =========================================================
          SEND CONFIRMATION POPUP
      ========================================================== */}

      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 10,
              scale: 0.98,
            }}
            transition={{
              duration: 0.25,
              ease: 'easeOut',
            }}
            className="fixed bottom-6 right-6 z-[100] w-[min(360px,calc(100vw-32px))]"
          >
            <div
              className="border px-5 py-4"
              style={{
                borderColor: 'rgba(227,27,47,0.35)',
                background: 'rgba(10,10,12,0.97)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.45)',
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                  style={{
                    background: 'rgba(227,27,47,0.12)',
                    color: '#E31B2F',
                  }}
                >
                  <Check size={17} />
                </div>

                <div className="min-w-0 flex-1">
                  <div
                    className="font-bold"
                    style={{
                      color: '#F4F4F4',
                      fontSize: '0.82rem',
                    }}
                  >
                    Opening your email app
                  </div>

                  <p
                    className="mt-1"
                    style={{
                      color: 'rgba(255,255,255,0.45)',
                      fontSize: '0.68rem',
                      lineHeight: 1.5,
                    }}
                  >
                    Your message has been prepared and addressed to{' '}
                    {profile.email}.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowPopup(false)}
                  aria-label="Close notification"
                  className="shrink-0"
                  style={{
                    color: 'rgba(255,255,255,0.35)',
                  }}
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ===============================================================
   CONTACT ITEM
================================================================ */

function ContactItem({
  icon,
  label,
  value,
  href,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="group flex items-start gap-4">
      <div
        className="mt-0.5 shrink-0"
        style={{
          color: '#E31B2F',
        }}
      >
        {icon}
      </div>

      <div>
        <div
          className="uppercase"
          style={{
            color: 'rgba(255,255,255,0.28)',
            fontSize: '0.55rem',
            fontWeight: 900,
            letterSpacing: '0.15em',
          }}
        >
          {label}
        </div>

        <div
          className="mt-1 font-semibold transition-colors duration-300 group-hover:text-white"
          style={{
            color: 'rgba(255,255,255,0.67)',
            fontSize: '0.82rem',
          }}
        >
          {value}
        </div>
      </div>
    </div>
  );

  if (!href) {
    return content;
  }

  return (
    <a
      href={href}
      className="block no-underline"
      style={{
        textDecoration: 'none',
      }}
    >
      {content}
    </a>
  );
}

/* ===============================================================
   SOCIAL LINK
================================================================ */

function SocialLink({
  href,
  label,
  logo,
  icon,
}: {
  href: string;
  label: string;
  logo?: string;
  icon?: ReactNode;
}) {
  return (
    <MagneticButton strength={0.16}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-2.5 rounded-lg border px-4 py-2.5 transition-all duration-300"
        style={{
          borderColor: 'rgba(255,255,255,0.10)',
          color: 'rgba(255,255,255,0.55)',
          textDecoration: 'none',
        }}
      >
        {logo ? (
          <img
            src={logo}
            alt={`${label} logo`}
            className="h-[18px] w-[18px] object-contain opacity-80 transition-opacity duration-300 group-hover:opacity-100"
          />
        ) : (
          <span
            className="transition-colors duration-300 group-hover:text-white"
            style={{
              color: 'rgba(255,255,255,0.55)',
            }}
          >
            {icon}
          </span>
        )}

        <span
          className="font-bold uppercase transition-colors duration-300 group-hover:text-white"
          style={{
            fontSize: '0.62rem',
            letterSpacing: '0.10em',
          }}
        >
          {label}
        </span>

        <ArrowUpRight
          size={13}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          style={{
            color: 'rgba(255,255,255,0.30)',
          }}
        />
      </a>
    </MagneticButton>
  );
}

/* ===============================================================
   FORM FIELD
================================================================ */

function Field({
  id,
  name,
  label,
  placeholder,
  type,
  required = false,
}: {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block"
        style={{
          color: '#EAEAEA',
          fontSize: '0.72rem',
          fontWeight: 800,
        }}
      >
        {label}

        {required && (
          <span
            className="ml-1"
            style={{
              color: '#E31B2F',
            }}
          >
            *
          </span>
        )}
      </label>

      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border bg-transparent px-4 py-3.5 text-[0.88rem] text-white outline-none transition-all duration-300 placeholder:text-white/25 focus:border-red-500/60 focus:ring-1 focus:ring-red-500/20"
        style={{
          borderColor: 'rgba(255,255,255,0.12)',
        }}
      />
    </div>
  );
}