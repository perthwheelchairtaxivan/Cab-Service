import { Baby, Phone, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import SlideUp from "@/components/animations/SlideUp";
import RelatedServices from "@/components/services/RelatedServices";
import FAQAccordion from "@/components/services/FAQAccordion";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: {
    absolute: "Perth Taxi with Baby Seat | Child Seats on Request",
  },
  description:
    "Pre-book or request a same-day 10-seater maxi taxi in Metro Perth with child seats on request; confirm when booking. Call +61 493 252 766.",
  alternates: {
    canonical: `${SITE_URL}/services/baby-seat-taxi`,
  },
  openGraph: {
    title: "Perth Taxi with Baby Seat | Child Seats on Request",
    description:
      "Pre-book or request a same-day 10-seater maxi taxi in Metro Perth with child seats on request; confirm when booking. Call +61 493 252 766.",
    url: `${SITE_URL}/services/baby-seat-taxi`,
    type: "website",
    siteName: SITE_CONFIG.name,
    locale: "en_AU",
    images: [
      {
        url: `${SITE_URL}/images/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Perth Taxi with Child Seats on Request",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Perth Taxi with Baby Seat | Child Seats on Request",
    description:
      "Pre-book or request a same-day 10-seater maxi taxi in Metro Perth with child seats on request; confirm when booking. Call +61 493 252 766.",
    images: [`${SITE_URL}/images/og-image.jpg`],
  },
};

const babySeatFAQs = [
  {
    q: "Can I book a Perth taxi with a child seat?",
    a: "Yes. Child seats are available on request; confirm when booking so we can check availability for your trip.",
  },
  {
    q: "What should I tell you when requesting a child seat?",
    a: "Tell us your child's age and weight, your group size (up to 10 passengers), and your pickup time when booking.",
  },
  {
    q: "How far in advance should I book?",
    a: "You can pre-book in advance or request a same-day trip 24/7. Child seats are provided on request, so confirm early when booking.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${SITE_URL}/services/baby-seat-taxi#service`,
      name: "Perth Taxi with Child Seats on Request",
      description:
        "10-seater maxi taxi vans across Metro Perth with child seats on request; confirm when booking.",
      provider: {
        "@type": "TaxiService",
        "@id": `${SITE_URL}/#business`,
      },
      areaServed: {
        "@type": "City",
        name: "Perth",
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
        {
          "@type": "ListItem",
          position: 3,
          name: "Baby Seat Taxi",
          item: `${SITE_URL}/services/baby-seat-taxi`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/services/baby-seat-taxi#faq`,
      mainEntity: babySeatFAQs.map((faq) => ({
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

export default function BabySeatTaxiPage() {
  const bookingChecklist = [
    { title: "Child Seats", value: "Child seats on request; confirm when booking" },
    { title: "Child Details", value: "Share your child's age and approximate weight when enquiring" },
    { title: "Group Capacity", value: "Maximum 10 passengers in total, with room for families and carers" },
    { title: "Booking Notice", value: "Pre-book or request same-day travel 24/7 across Metro Perth" },
  ];

  return (
    <div className="flex flex-col w-full bg-black text-white min-h-screen">
      <JsonLd data={serviceSchema} />

      {/* ── Hero ── */}
      <section className="relative pt-28 pb-12 sm:pt-36 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-b border-zinc-900">
        <div className="max-w-4xl mx-auto text-center">
          <SlideUp>
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: "Baby Seat Taxi", href: "/services/baby-seat-taxi" },
              ]}
              align="center"
              className="mb-4"
            />
            <span className="text-xs font-black text-amber-400 uppercase tracking-[0.2em] mb-3 block">
              Family Transport Across Metro Perth
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[1.02] mb-4 text-white">
              Perth Taxi <span className="text-amber-400">with Baby Seat</span>
            </h1>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-3xl mx-auto font-normal">
              Looking for a Perth taxi with a car seat? Perth Wheelchair Taxi Van provides 10-seater maxi vans across Metro Perth (up to about 30 km from Girrawheen) with child seats on request; confirm when booking. Pre-book or request a same-day ride 24/7.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/enquire"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-black font-black text-xs uppercase tracking-wider px-6 py-3.5 rounded-full transition-transform hover:scale-105"
              >
                <span>Book Family Taxi</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={SITE_CONFIG.phoneTel}
                className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-wider px-5 py-3.5 rounded-full border border-zinc-700 transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-400" aria-hidden="true" />
                <span>Call {SITE_CONFIG.phone}</span>
              </a>
            </div>
          </SlideUp>
        </div>
      </section>

      {/* ── Content ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6 text-xs sm:text-sm text-zinc-300 leading-relaxed">
            <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
              How do I request a child seat in a Perth taxi?
            </h2>
            <p>
              Child seats are available on request; please confirm when booking so we can check what is available for your trip. Share your child&apos;s age, pickup suburb, destination, and total passenger count (up to 10 passengers).
            </p>

            <h3 className="text-lg font-black text-white uppercase tracking-tight pt-2">
              How much booking notice is needed?
            </h3>
            <p>
              You can pre-book ahead of your trip or ask for same-day service 24/7 across Metro Perth, up to about 30 km from Girrawheen. Because child seats are provided on request, confirming early helps us plan your vehicle.
            </p>

            <h3 className="text-lg font-black text-white uppercase tracking-tight pt-2">
              Payment &amp; Related Guides
            </h3>
            <p>
              We accept cash and card. If you are travelling with a wheelchair passenger or planning an airport trip, see our{" "}
              <Link href="/services/wheelchair-accessible-taxi" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
                wheelchair accessible taxi service
              </Link>
              ,{" "}
              <Link href="/services/airport-transfers" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
                Perth Airport transfers
              </Link>
              , or{" "}
              <Link href="/guides/how-to-use-ptss-wheelchair-taxi-wa" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
                Read our WA PTSS (formerly TUSS) guide
              </Link>
              .
            </p>
          </div>

          <div className="lg:col-span-5 bg-zinc-950 border-2 border-zinc-800 rounded-2xl p-6 sm:p-8">
            <h3 className="text-base font-black text-white uppercase tracking-wider mb-4 pb-3 border-b border-zinc-800 flex items-center gap-2">
              <Baby className="w-5 h-5 text-amber-400" aria-hidden="true" />
              <span>Child Seat Booking Checklist</span>
            </h3>

            <div className="space-y-4">
              {bookingChecklist.map((item, idx) => (
                <div key={idx} className="p-3.5 bg-zinc-900 rounded-xl border border-zinc-800">
                  <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider block mb-1">
                    {item.title}
                  </span>
                  <span className="text-xs text-zinc-200 leading-snug block">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-800 text-center">
              <Link
                href="/enquire"
                className="inline-flex items-center justify-center gap-2 w-full bg-amber-400 hover:bg-amber-300 text-black font-black text-xs uppercase tracking-wider py-3 rounded-full transition-colors"
              >
                <span>Request Family Taxi</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FAQAccordion
        items={babySeatFAQs}
        title="Baby &amp; Child Seat FAQs"
        badge="Family Travel Perth WA"
      />

      <RelatedServices currentSlug="baby-seat-taxi" />
    </div>
  );
}
