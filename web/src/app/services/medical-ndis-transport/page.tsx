import { HeartPulse, CheckCircle2, ShieldCheck, FileText, Phone, ArrowRight, Hospital } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import SlideUp from "@/components/animations/SlideUp";
import RelatedServices from "@/components/services/RelatedServices";
import FAQAccordion from "@/components/services/FAQAccordion";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL, SITE_CONFIG, CONFIG_FLAGS } from "@/config/site";

export const metadata: Metadata = {
  title: {
    absolute: "NDIS Taxi Service Perth | Medical & Wheelchair Van 24/7",
  },
  description:
    "NDIS taxi service and medical appointment transport across Perth WA. WA PTSS smartcards (formerly TUSS) and NDIS invoices with rear ramp vans.",
  alternates: {
    canonical: `${SITE_URL}/services/medical-ndis-transport`,
  },
  openGraph: {
    title: "NDIS Taxi Service Perth | Medical & Wheelchair Van 24/7",
    description:
      "NDIS taxi service and medical appointment transport across Perth WA. WA PTSS smartcards (formerly TUSS) and NDIS invoices with rear ramp vans.",
    url: `${SITE_URL}/services/medical-ndis-transport`,
    type: "website",
    siteName: SITE_CONFIG.name,
    locale: "en_AU",
    images: [
      {
        url: `${SITE_URL}/images/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Perth Medical and NDIS Wheelchair Transport",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NDIS Taxi Service Perth | Medical & Wheelchair Van 24/7",
    description:
      "NDIS taxi service and medical appointment transport across Perth WA. WA PTSS smartcards (formerly TUSS) and NDIS invoices with rear ramp vans.",
    images: [`${SITE_URL}/images/og-image.jpg`],
  },
};

// Reused from existing site copy on /services/medical-ndis-transport
const ndisFAQs = [
  {
    q: "Can I use my NDIS plan for transport?",
    a: "If your NDIS plan includes funding for Core Supports — Transport (Category 02), you can use our service.",
  },
  {
    q: "Do you provide NDIS tax invoices?",
    a: "For self-managed participants, we issue digital tax invoices with registered ABN and trip details for claiming on the myplace portal. For plan-managed participants, we email invoices directly to your plan manager.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${SITE_URL}/services/medical-ndis-transport#service`,
      name: "NDIS Taxi Service & Medical Appointment Transport Perth",
      description:
        "NDIS taxi service and medical appointment transport across Perth WA. WA PTSS (formerly TUSS) and itemised invoicing.",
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
          name: "NDIS & Medical Transport",
          item: `${SITE_URL}/services/medical-ndis-transport`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/services/medical-ndis-transport#faq`,
      mainEntity: ndisFAQs.map((faq) => ({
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

export default function MedicalNDISPage() {
  const hospitals = [
    { name: "Sir Charles Gairdner Hospital (SCGH)", loc: "Nedlands" },
    { name: "Royal Perth Hospital (RPH)", loc: "Perth CBD" },
    { name: "Fiona Stanley Hospital (FSH)", loc: "Murdoch" },
    { name: "Perth Children's Hospital (PCH)", loc: "Nedlands" },
    { name: "Hollywood Private Hospital", loc: "Nedlands" },
    { name: "Joondalup Health Campus", loc: "Joondalup" },
    { name: "St John of God Subiaco Hospital", loc: "Subiaco" },
    { name: "St John of God Midland Hospital", loc: "Midland" },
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
                { label: "NDIS & Medical Transport", href: "/services/medical-ndis-transport" },
              ]}
              align="center"
              className="mb-4"
            />
            <span className="text-xs font-black text-rose-400 uppercase tracking-[0.2em] mb-3 block">
              Compassionate Clinical Transport
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[1.02] mb-4 text-white">
              NDIS Taxi Service <span className="text-amber-400">&amp; Medical Transport Perth</span>
            </h1>
            {/* Answer-first 50-word opening paragraph */}
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-3xl mx-auto font-normal">
              Perth Wheelchair Taxi Van provides dedicated medical transport and NDIS travel across all Perth hospitals and therapy clinics. We support Western Australia PTSS smartcards (formerly TUSS), supply compliant itemised NDIS invoices, and ensure punctual curbside pickup with rear ramps and certified tie-downs.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/enquire"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-black font-black text-xs uppercase tracking-wider px-6 py-3.5 rounded-full transition-transform hover:scale-105"
              >
                <span>Book Medical Transfer</span>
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

      {/* ── Detailed Medical & NDIS Features ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6 text-xs sm:text-sm text-zinc-300 leading-relaxed">
            <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
              Punctual Hospital &amp; Therapy Appointments
            </h2>
            {/* TODO: Confirm exact medical appointment/trip types before listing specific clinical procedures. */}
            <p>
              Medical appointments require reliable, punctual transport. Our service is scheduled directly with van drivers who arrive promptly, assist you safely down your driveway, and take you to your appointment entrance in Perth WA.
            </p>
            <p>
              We wait for you or schedule an exact return pickup time, so you never spend hours waiting in public hospital discharge lounges after an exhausting treatment. Carers, family members, and support workers travel alongside free of charge in our spacious 10-seater cabin.
            </p>

            <h3 className="text-lg font-black text-white uppercase tracking-tight pt-2">
              NDIS Core Support (Category 02) Invoicing
            </h3>
            <p>
              If your NDIS plan includes funding for <strong>Core Supports — Transport (Category 02)</strong>, you can use our service. For self-managed participants, we issue digital tax invoices with registered ABN and trip details for claiming on the myplace portal. For plan-managed participants, we email invoices directly to your plan manager for automated payment.
            </p>

            <h3 className="text-lg font-black text-white uppercase tracking-tight pt-2">
              WA PTSS Smartcard Subsidy (Formerly TUSS)
            </h3>
            <p>
              Effective 1 October 2025, paper TUSS vouchers have been replaced by the WA Department of Transport&apos;s electronic Passenger Transport Subsidy Scheme (PTSS) smartcard. The standard subsidy covers 50% up to $25 per trip, and the wheelchair subsidy covers 75% up to $35 per trip in an authorized wheelchair-accessible taxi. Your driver processes your PTSS card through the vehicle terminal, leaving only the remaining co-payment to settle. Read our{" "}
              <Link href="/guides/how-to-use-ptss-wheelchair-taxi-wa" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
                WA PTSS &amp; TUSS wheelchair taxi guide
              </Link>{" "}
              for details.
            </p>
          </div>

          <div className="lg:col-span-5 bg-zinc-950 border-2 border-zinc-800 rounded-2xl p-6 sm:p-8">
            <h3 className="text-base font-black text-white uppercase tracking-wider mb-4 pb-3 border-b border-zinc-800 flex items-center gap-2">
              <Hospital className="w-5 h-5 text-rose-400" aria-hidden="true" />
              <span>Perth Hospitals Frequently Served</span>
            </h3>

            <div className="space-y-3">
              {hospitals.map((h, idx) => (
                <div key={idx} className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 flex items-center justify-between">
                  <span className="text-xs text-white font-semibold">{h.name}</span>
                  <span className="text-[10px] text-amber-400 font-bold uppercase">{h.loc}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-800 text-center">
              <Link
                href="/enquire"
                className="inline-flex items-center justify-center gap-2 w-full bg-amber-400 hover:bg-amber-300 text-black font-black text-xs uppercase tracking-wider py-3 rounded-full transition-colors"
              >
                <span>Schedule Medical Trip</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FAQAccordion
        items={ndisFAQs}
        title="NDIS Taxi Service FAQs"
        badge="NDIS & PTSS Perth WA"
      />

      <RelatedServices currentSlug="medical-ndis-transport" />
    </div>
  );
}
