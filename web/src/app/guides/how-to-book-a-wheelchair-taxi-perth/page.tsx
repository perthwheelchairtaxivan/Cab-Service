import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import SlideUp from "@/components/animations/SlideUp";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { SITE_URL, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: {
    absolute: "How to Book a Wheelchair Taxi in Perth WA",
  },
  description:
    "Step-by-step guide to booking a wheelchair taxi in Perth, WA. Call, WhatsApp, or enquire online 24/7 with your wheelchair and trip details.",
  alternates: {
    canonical: `${SITE_URL}/guides/how-to-book-a-wheelchair-taxi-perth`,
  },
  openGraph: {
    title: "How to Book a Wheelchair Taxi in Perth WA",
    description:
      "Step-by-step guide to booking a wheelchair taxi in Perth, WA. Call, WhatsApp, or enquire online 24/7 with your wheelchair and trip details.",
    url: `${SITE_URL}/guides/how-to-book-a-wheelchair-taxi-perth`,
    type: "article",
    siteName: SITE_CONFIG.name,
    locale: "en_AU",
    images: [
      {
        url: `${SITE_URL}/images/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "How to Book a Wheelchair Taxi in Perth WA",
      },
    ],
  },
};

// TODO: Confirm and document exact pricing/quoting workflow once verified.
const bookingFAQs = [
  {
    q: "How do I book a wheelchair taxi in Perth?",
    a: "You can call us on +61 493 252 766, message us on WhatsApp, or submit the online booking enquiry form 24/7.",
  },
  {
    q: "What details should I provide when booking?",
    a: "Tell us your wheelchair type and approximate size and weight, pickup and destination, date and time, number of passengers, and any special requirements.",
  },
  {
    q: "How do you quote prices for wheelchair taxi trips?",
    a: "When we confirm your booking, we'll talk you through the cost.",
  },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${SITE_URL}/guides/how-to-book-a-wheelchair-taxi-perth#article`,
      headline: "How to Book a Wheelchair Taxi in Perth WA",
      description:
        "Step-by-step guide to booking a wheelchair taxi in Perth, Western Australia.",
      image: `${SITE_URL}/images/og-image.jpg`,
      inLanguage: "en-AU",
      mainEntityOfPage: `${SITE_URL}/guides/how-to-book-a-wheelchair-taxi-perth`,
      publisher: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: SITE_URL,
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
        {
          "@type": "ListItem",
          position: 3,
          name: "How to Book a Wheelchair Taxi in Perth",
          item: `${SITE_URL}/guides/how-to-book-a-wheelchair-taxi-perth`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/guides/how-to-book-a-wheelchair-taxi-perth#faq`,
      mainEntity: bookingFAQs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
  ],
};

export default function HowToBookWheelchairTaxiPage() {
  return (
    <article className="flex flex-col w-full bg-black text-white min-h-screen">
      <JsonLd data={articleSchema} />

      <header className="relative pt-28 pb-12 sm:pt-36 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full border-b border-zinc-900">
        <SlideUp>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Guides", href: "/guides" },
              {
                label: "How to Book a Wheelchair Taxi in Perth",
                href: "/guides/how-to-book-a-wheelchair-taxi-perth",
              },
            ]}
            className="mb-4"
          />
          <span className="text-xs font-black text-amber-400 uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20 inline-block mb-3">
            Perth WA Booking Guide
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight leading-[1.05] text-white mb-6">
            How to Book a Wheelchair Taxi in Perth WA
          </h1>

          <p className="text-sm sm:text-base text-zinc-200 leading-relaxed font-normal">
            Booking a{" "}
            <Link href="/services/wheelchair-accessible-taxi" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
              wheelchair accessible taxi in Perth WA
            </Link>{" "}
            or{" "}
            <Link href="/services/medical-ndis-transport" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
              NDIS medical transport
            </Link>{" "}
            is straightforward. Perth Wheelchair Taxi Van operates 24/7 across Western Australia, including{" "}
            <Link href="/locations/joondalup" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
              Joondalup
            </Link>{" "}
            and{" "}
            <Link href="/locations/perth-cbd" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
              Perth CBD
            </Link>
            , by phone, WhatsApp, or online enquiry.
          </p>
        </SlideUp>
      </header>

      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full space-y-10 text-xs sm:text-sm text-zinc-300 leading-relaxed">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mb-4">
            Step-by-Step Booking Process
          </h2>
          <ol className="space-y-4">
            <li className="flex items-start gap-3 p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
              <span className="w-6 h-6 rounded-full bg-amber-400 text-black font-black text-xs flex items-center justify-center shrink-0 mt-0.5">1</span>
              <div>
                <strong className="text-white block mb-1">Call, WhatsApp, or use our online form</strong>
                <span>
                  Call{" "}
                  <a href={SITE_CONFIG.phoneTel} className="text-amber-400 underline underline-offset-4">
                    {SITE_CONFIG.phone}
                  </a>
                  , message us on WhatsApp, or submit your trip details on{" "}
                  <Link href="/enquire" className="text-amber-400 underline underline-offset-4">
                    our online booking form
                  </Link>
                  .
                </span>
              </div>
            </li>
            <li className="flex items-start gap-3 p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
              <span className="w-6 h-6 rounded-full bg-amber-400 text-black font-black text-xs flex items-center justify-center shrink-0 mt-0.5">2</span>
              <div>
                <strong className="text-white block mb-1">Tell us your chair and trip details</strong>
                <span>
                  Let us know your wheelchair type and approximate size and weight, pickup and destination, date and time, number of passengers, and any special requirements.
                </span>
              </div>
            </li>
            <li className="flex items-start gap-3 p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
              <span className="w-6 h-6 rounded-full bg-amber-400 text-black font-black text-xs flex items-center justify-center shrink-0 mt-0.5">3</span>
              <div>
                <strong className="text-white block mb-1">We confirm your booking</strong>
                <span>
                  We confirm vehicle availability for your pickup time, and we&apos;ll talk you through the cost. You can also review general{" "}
                  <Link href="/fares" className="text-amber-400 underline underline-offset-4">
                    wheelchair taxi fares in Perth
                  </Link>
                  .
                </span>
              </div>
            </li>
          </ol>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
            Booking Frequently Asked Questions
          </h2>
          {bookingFAQs.map((faq) => (
            <div key={faq.q} className="p-5 bg-zinc-950 border border-zinc-800 rounded-xl">
              <h3 className="text-sm font-bold text-white mb-1.5">{faq.q}</h3>
              <p className="text-xs text-zinc-300 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>

        <div className="p-6 bg-zinc-950 border border-amber-400/40 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white uppercase">
              Ready to Book in Perth WA?
            </h3>
            <p className="text-xs text-zinc-400 mt-1">
              Call {SITE_CONFIG.phone} or send an online booking request 24/7.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={SITE_CONFIG.phoneTel}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-900 border border-zinc-700 text-white font-bold text-xs uppercase tracking-wider"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
              <span>Call {SITE_CONFIG.phone}</span>
            </a>
            <Link
              href="/enquire"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-black font-black text-xs uppercase tracking-wider"
            >
              <span>Book Online</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}

