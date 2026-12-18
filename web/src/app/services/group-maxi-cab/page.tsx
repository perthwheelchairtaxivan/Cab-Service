import { Users, Phone, ArrowRight } from "lucide-react";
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
    absolute: "Maxi Taxi Perth | 10-Seater Group Maxi Cab 24/7",
  },
  description:
    "Book a 10-seater maxi cab across Metro Perth (up to ~30 km from Girrawheen) 24/7. Pre-book or same-day group travel. Call +61 493 252 766.",
  alternates: {
    canonical: `${SITE_URL}/services/group-maxi-cab`,
  },
  openGraph: {
    title: "Maxi Taxi Perth | 10-Seater Group Maxi Cab 24/7",
    description:
      "Book a 10-seater maxi cab across Metro Perth (up to ~30 km from Girrawheen) 24/7. Pre-book or same-day group travel. Call +61 493 252 766.",
    url: `${SITE_URL}/services/group-maxi-cab`,
    type: "website",
    siteName: SITE_CONFIG.name,
    locale: "en_AU",
    images: [
      {
        url: `${SITE_URL}/images/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Perth 10-Seater Maxi Cab Group Transport",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maxi Taxi Perth | 10-Seater Group Maxi Cab 24/7",
    description:
      "Book a 10-seater maxi cab across Metro Perth (up to ~30 km from Girrawheen) 24/7. Pre-book or same-day group travel. Call +61 493 252 766.",
    images: [`${SITE_URL}/images/og-image.jpg`],
  },
};

const maxiFAQs = [
  {
    q: "How many passengers fit in a 10-seater maxi cab?",
    a: "Our maxi cab carries up to 10 passengers in total. Tell us your group size and any wheelchair requirements when booking and we will confirm what works.",
  },
  {
    q: "Can I pre-book or request a same-day maxi taxi?",
    a: "Yes. You can pre-book in advance or request a same-day trip 24/7 across Metro Perth, up to about 30 km from Girrawheen.",
  },
  {
    q: "How much luggage fits in the van?",
    a: "Luggage space depends on how many passengers and wheelchairs are on board. Tell us what you are bringing when booking and we will confirm what fits.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${SITE_URL}/services/group-maxi-cab#service`,
      name: "10-Seater Group Maxi Cab Perth",
      description:
        "10-seater maxi taxi vans across Metro Perth (up to about 30 km from Girrawheen) for group travel, events, and airport transfers.",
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
          name: "Group Maxi Cab",
          item: `${SITE_URL}/services/group-maxi-cab`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/services/group-maxi-cab#faq`,
      mainEntity: maxiFAQs.map((faq) => ({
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

export default function GroupMaxiCabPage() {
  const perks = [
    { title: "10 Passenger Capacity", desc: "Maximum 10 passengers in one vehicle without splitting into two separate cars" },
    { title: "Luggage by Arrangement", desc: "Tell us what suitcases, prams, or mobility aids you are bringing when booking" },
    { title: "Pre-Book or Same-Day", desc: "Available 24/7 across Metro Perth, up to about 30 km from Girrawheen" },
    { title: "Cash & Card Accepted", desc: "Pay by cash or card; ask when booking about WA PTSS or NDIS options" },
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
                { label: "Group Maxi Cab", href: "/services/group-maxi-cab" },
              ]}
              align="center"
              className="mb-4"
            />
            <span className="text-xs font-black text-emerald-400 uppercase tracking-[0.2em] mb-3 block">
              Group Transport Across Metro Perth
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[1.02] mb-4 text-white">
              10-Seater Maxi Taxi <span className="text-amber-400">in Perth</span>
            </h1>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-3xl mx-auto font-normal">
              Need a 10-seater maxi cab in Perth? Perth Wheelchair Taxi Van provides group transport for up to 10 passengers across Metro Perth (up to about 30 km from Girrawheen) 24/7. Pre-book or request a same-day ride, with cash and card accepted.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/enquire"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-black font-black text-xs uppercase tracking-wider px-6 py-3.5 rounded-full transition-transform hover:scale-105"
              >
                <span>Book 10-Seater Maxi Cab</span>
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
              How many passengers fit in a 10-seater maxi cab?
            </h2>
            <p>
              Our maxi taxi carries up to <strong>10 passengers in total</strong>, keeping families, friends, and event groups together in one vehicle instead of splitting into two separate 4-seater cars.
            </p>
            <p>
              If anyone in your group travels in a wheelchair or needs child seats on request, confirm your wheelchair type and group size when booking so we can plan your trip.
            </p>

            <h3 className="text-lg font-black text-white uppercase tracking-tight pt-2">
              Where and when can I book a 10-seater maxi taxi?
            </h3>
            <p>
              We operate 24/7 across Metro Perth, up to about 30 km from Girrawheen, for airport transfers, Swan Valley outings, family events, and local trips. Pre-book ahead or request same-day pickup.
            </p>
            <p>
              <Link href="/guides/maxi-taxi-vs-two-taxis-perth" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
                Compare maxi taxi capacity vs two taxis
              </Link>{" "}
              or{" "}
              <Link href="/guides/how-to-use-ptss-wheelchair-taxi-wa" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
                Read our WA PTSS (formerly TUSS) guide
              </Link>
              .
            </p>
          </div>

          <div className="lg:col-span-5 bg-zinc-950 border-2 border-zinc-800 rounded-2xl p-6 sm:p-8">
            <h3 className="text-base font-black text-white uppercase tracking-wider mb-4 pb-3 border-b border-zinc-800 flex items-center gap-2">
              <Users className="w-5 h-5 text-emerald-400" aria-hidden="true" />
              <span>Group Transport Summary</span>
            </h3>

            <div className="space-y-4">
              {perks.map((p, idx) => (
                <div key={idx} className="p-3 bg-zinc-900 rounded-xl border border-zinc-800">
                  <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider block mb-0.5">
                    {p.title}
                  </span>
                  <span className="text-xs text-zinc-200 leading-snug font-medium block">
                    {p.desc}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-800 text-center">
              <Link
                href="/enquire"
                className="inline-flex items-center justify-center gap-2 w-full bg-amber-400 hover:bg-amber-300 text-black font-black text-xs uppercase tracking-wider py-3 rounded-full transition-colors"
              >
                <span>Request Group Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FAQAccordion
        items={maxiFAQs}
        title="Maxi Taxi Capacity FAQs"
        badge="Group & Luggage"
      />

      <RelatedServices currentSlug="group-maxi-cab" />
    </div>
  );
}
