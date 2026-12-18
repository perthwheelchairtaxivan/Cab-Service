import { ArrowRight, Phone, Accessibility } from "lucide-react";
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
    absolute: "Wheelchair Taxi Perth | White Toyota Hiace Vans 24/7",
  },
  description:
    "24/7 wheelchair taxi vans across Metro Perth (up to ~30 km from Girrawheen). Pre-book or same-day White Toyota Hiace accessible cabs. Call +61 493 252 766.",
  keywords: null,
  alternates: {
    canonical: `${SITE_URL}/services/wheelchair-accessible-taxi`,
  },
  openGraph: {
    title: "Wheelchair Taxi Perth | White Toyota Hiace Vans 24/7",
    description:
      "24/7 wheelchair taxi vans across Metro Perth (up to ~30 km from Girrawheen). Pre-book or same-day White Toyota Hiace accessible cabs. Call +61 493 252 766.",
    url: `${SITE_URL}/services/wheelchair-accessible-taxi`,
    type: "website",
    siteName: SITE_CONFIG.name,
    locale: "en_AU",
    images: [
      {
        url: `${SITE_URL}/images/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Perth Wheelchair Accessible Taxi Service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wheelchair Taxi Perth | White Toyota Hiace Vans 24/7",
    description:
      "24/7 wheelchair taxi vans across Metro Perth (up to ~30 km from Girrawheen). Pre-book or same-day White Toyota Hiace accessible cabs. Call +61 493 252 766.",
    images: [`${SITE_URL}/images/og-image.jpg`],
  },
};

const wheelchairFAQs = [
  {
    q: "What should I confirm about my wheelchair before booking?",
    a: "Please confirm your wheelchair type when booking so we can plan a suitable pickup across Metro Perth.",
  },
  {
    q: "How many passengers fit in the van?",
    a: "Our maxi cab carries up to 10 passengers in total, so carers and family can travel together. Tell us your group size when booking.",
  },
  {
    q: "How do I pay or check PTSS and NDIS options?",
    a: "We accept cash and card. Please ask when booking about WA PTSS subsidy use or NDIS payment options.",
  },
  {
    q: "Can I pre-book or request a same-day wheelchair taxi?",
    a: "Yes. We operate 24/7 across Metro Perth (up to about 30 km from Girrawheen) for both pre-booked and same-day trips.",
  },
];

const bookingSteps = [
  {
    num: "01",
    text: "Call, WhatsApp, or submit the online enquiry form.",
  },
  {
    num: "02",
    text: "Confirm your wheelchair type when booking and tell us your group size.",
  },
  {
    num: "03",
    text: "Tell us if you want to ask about WA PTSS, NDIS, or child seats on request.",
  },
  {
    num: "04",
    text: "We confirm your pickup time for pre-booked or same-day travel 24/7.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${SITE_URL}/services/wheelchair-accessible-taxi#service`,
      name: "Wheelchair Accessible Taxi Service Perth",
      description:
        "24/7 wheelchair accessible taxi vans serving Metro Perth (up to about 30 km from Girrawheen) for up to 10 passengers.",
      provider: {
        "@type": "TaxiService",
        "@id": `${SITE_URL}/#business`,
      },
      areaServed: {
        "@type": "City",
        name: "Perth",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Accessible Passenger Services",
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
          name: "Wheelchair Accessible Taxi",
          item: `${SITE_URL}/services/wheelchair-accessible-taxi`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/services/wheelchair-accessible-taxi#faq`,
      mainEntity: wheelchairFAQs.map((faq) => ({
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

export default function WheelchairTaxiPage() {
  const specs = [
    { title: "Accessible Vehicle", detail: "White Toyota Hiace wheelchair accessible taxi van serving Metro Perth 24/7" },
    { title: "Wheelchair Booking", detail: "Confirm your wheelchair type when booking so we can plan a suitable pickup" },
    { title: "Passenger Capacity", detail: "Maximum 10 passengers in total, allowing carers and family to travel together" },
    { title: "Booking Notice", detail: "Pre-book in advance or request a same-day trip via phone, WhatsApp, or online" },
    { title: "Payment Methods", detail: "Cash and card accepted; ask when booking about WA PTSS or NDIS options" },
    { title: "Service Coverage", detail: "Metro Perth, up to about 30 km from Girrawheen" },
  ];

  return (
    <div className="flex flex-col w-full bg-black text-white min-h-screen">
      <JsonLd data={serviceSchema} />

      {/* ── Hero Section ── */}
      <section className="relative pt-28 pb-12 sm:pt-36 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-b border-zinc-900">
        <div className="max-w-4xl mx-auto text-center">
          <SlideUp>
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: "Wheelchair Accessible Taxi", href: "/services/wheelchair-accessible-taxi" },
              ]}
              align="center"
              className="mb-4"
            />
            <span className="text-xs font-black text-amber-400 uppercase tracking-[0.2em] mb-3 block">
              24/7 Wheelchair Accessible Transport
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[1.02] mb-4 text-white">
              Wheelchair Taxi <span className="text-amber-400">Service in Perth</span>
            </h1>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-3xl mx-auto font-normal">
              Perth Wheelchair Taxi Van operates wheelchair accessible White Toyota Hiace vans across Metro Perth, up to about 30 km from Girrawheen, 24/7. Pre-book or request a same-day pickup for up to 10 passengers, and confirm your wheelchair type when booking. Cash and card are accepted.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/enquire"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-black font-black text-xs uppercase tracking-wider px-6 py-3.5 rounded-full transition-transform hover:scale-105"
              >
                <span>Book Wheelchair Taxi</span>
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

      {/* ── Overview & Specifications ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6 text-xs sm:text-sm text-zinc-300 leading-relaxed">
            <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
              Who does a wheelchair taxi in Perth suit?
            </h2>
            <p>
              Our wheelchair accessible taxi vans suit passengers travelling to hospital and clinic appointments, family outings, Perth Airport trips, and community activities across Metro Perth. With space for up to 10 passengers in total, carers and family members can travel in the same vehicle.
            </p>
            <p>
              Please confirm your wheelchair type when booking so we can plan a suitable pickup. You can pre-book ahead of time or request a same-day trip 24/7.
            </p>

            <h3 className="text-lg font-black text-white uppercase tracking-tight pt-2">
              How do payment, PTSS and NDIS options work?
            </h3>
            <p>
              We accept cash and card. For Western Australia&apos;s Passenger Transport Subsidy Scheme (PTSS, which replaced paper TUSS vouchers on 1 October 2025), eligible participants receive 50% off up to $25 in conventional taxis or 75% off up to $35 in a wheelchair-accessible taxi per{" "}
              <a
                href="https://www.transport.wa.gov.au/taxis-on-demand-transport/passenger-transport-subsidy-scheme-ptss.asp"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-400 underline underline-offset-4 hover:text-amber-300"
              >
                WA Department of Transport guidelines
              </a>
              . Ask when booking about subsidy use, and read our{" "}
              <Link href="/guides/how-to-use-ptss-wheelchair-taxi-wa" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
                Read our WA PTSS (formerly TUSS) guide
              </Link>
              ,{" "}
              <Link href="/guides/ndis-transport-perth" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
                NDIS transport guide
              </Link>
              , or{" "}
              <Link href="/fares" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
                wheelchair taxi fares
              </Link>{" "}
              page.
            </p>

            <h3 className="text-lg font-black text-white uppercase tracking-tight pt-2">
              Where do our wheelchair taxis operate?
            </h3>
            <p>
              We cover Metro Perth, up to about 30 km from Girrawheen, including{" "}
              <Link href="/locations/joondalup" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
                Joondalup
              </Link>
              ,{" "}
              <Link href="/locations/nedlands" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
                Nedlands
              </Link>
              ,{" "}
              <Link href="/locations/fremantle" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
                Fremantle
              </Link>
              , and{" "}
              <Link href="/services/airport-transfers" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
                Perth Airport transfers
              </Link>{" "}
              across Terminals T1–T4.
            </p>
          </div>

          <div className="lg:col-span-5 bg-zinc-950 border-2 border-zinc-800 rounded-2xl p-6 sm:p-8">
            <h3 className="text-base font-black text-white uppercase tracking-wider mb-4 pb-3 border-b border-zinc-800 flex items-center gap-2">
              <Accessibility className="w-5 h-5 text-amber-400" aria-hidden="true" />
              <span>Service Summary</span>
            </h3>

            <div className="space-y-4">
              {specs.map((s, idx) => (
                <div key={idx} className="p-3 bg-zinc-900 rounded-xl border border-zinc-800">
                  <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider block mb-0.5">
                    {s.title}
                  </span>
                  <span className="text-xs text-zinc-200 leading-snug font-medium block">
                    {s.detail}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-800 text-center">
              <Link
                href="/enquire"
                className="inline-flex items-center justify-center gap-2 w-full bg-amber-400 hover:bg-amber-300 text-black font-black text-xs uppercase tracking-wider py-3 rounded-full transition-colors"
              >
                <span>Book Wheelchair Taxi</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── How booking works ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-zinc-900">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <span className="text-xs font-black text-amber-400 uppercase tracking-[0.2em] mb-2 block">
            Simple 4-Step Process
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
            How do I book a wheelchair taxi in Perth?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {bookingSteps.map((step) => (
            <div
              key={step.num}
              className="bg-zinc-950 border-2 border-zinc-800 rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-xs font-black text-black bg-amber-400 px-2.5 py-1 rounded-full mb-4">
                  Step {step.num}
                </span>
                <p className="text-sm sm:text-base font-bold text-white leading-snug">
                  {step.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FAQ Section ── */}
      <FAQAccordion
        items={wheelchairFAQs}
        title="Wheelchair Taxi FAQs"
        badge="Common Questions"
      />

      {/* ── Related Services ── */}
      <RelatedServices currentSlug="wheelchair-accessible-taxi" />
    </div>
  );
}
