import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, ShieldCheck, CreditCard, AlertCircle } from "lucide-react";
import SlideUp from "@/components/animations/SlideUp";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { SITE_URL, SITE_CONFIG, CONFIG_FLAGS } from "@/config/site";

export const metadata: Metadata = {
  title: {
    absolute: "How to Use PTSS in a Wheelchair Taxi in WA | Step-by-Step Guide",
  },
  description:
    "Step-by-step guide to using your PTSS card for wheelchair taxi trips in Perth and WA: who can use it, how to pay, and how to book an accessible van.",
  alternates: {
    canonical: `${SITE_URL}/guides/how-to-use-ptss-wheelchair-taxi-wa`,
  },
  openGraph: {
    title: "How to Use PTSS in a Wheelchair Taxi in WA | Step-by-Step Guide",
    description:
      "Step-by-step guide to using your PTSS card for wheelchair taxi trips in Perth and WA: who can use it, how to pay, and how to book an accessible van.",
    url: `${SITE_URL}/guides/how-to-use-ptss-wheelchair-taxi-wa`,
    type: "article",
    siteName: SITE_CONFIG.name,
    locale: "en_AU",
    images: [
      {
        url: `${SITE_URL}/images/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "WA PTSS Wheelchair Taxi Guide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Use PTSS in a Wheelchair Taxi in WA | Step-by-Step Guide",
    description:
      "Step-by-step guide to using your PTSS card for wheelchair taxi trips in Perth and WA: who can use it, how to pay, and how to book an accessible van.",
    images: [`${SITE_URL}/images/og-image.jpg`],
  },
};

// TODO: Confirm and document exact PTSS card payment/terminal process and whether any legacy TUSS transition rules still apply.
const ptssFAQs = [
  {
    q: "What is PTSS in Western Australia?",
    a: "The Passenger Transport Subsidy Scheme (PTSS) is the Western Australian scheme that replaced paper TUSS vouchers for eligible passengers.",
  },
  {
    q: "How do I use PTSS with Perth Wheelchair Taxi Van?",
    a: "Call or WhatsApp us to confirm how your trip will be booked.",
  },
  {
    q: "Do old paper TUSS vouchers still work?",
    a: "No. Paper TUSS vouchers have been replaced by the WA PTSS smartcard.",
  },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${SITE_URL}/guides/how-to-use-ptss-wheelchair-taxi-wa#article`,
      headline: "How to Use the Passenger Transport Subsidy Scheme (PTSS, Formerly TUSS) for Wheelchair Trips in WA",
      description:
        "Guide to Western Australia's Passenger Transport Subsidy Scheme (PTSS) smartcard rules and accessible taxi bookings in Perth WA.",
      image: `${SITE_URL}/images/og-image.jpg`,
      inLanguage: "en-AU",
      mainEntityOfPage: `${SITE_URL}/guides/how-to-use-ptss-wheelchair-taxi-wa`,
      publisher: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: SITE_URL,
      },
      author: {
        "@type": "Organization",
        name: "Perth Wheelchair Taxi Van Editorial Team",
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
          name: "How to Use PTSS (Formerly TUSS) in WA",
          item: `${SITE_URL}/guides/how-to-use-ptss-wheelchair-taxi-wa`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/guides/how-to-use-ptss-wheelchair-taxi-wa#faq`,
      mainEntity: ptssFAQs.map((faq) => ({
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

export default function HowToUsePTSSPage() {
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
                label: "How to Use PTSS (Formerly TUSS) in WA",
                href: "/guides/how-to-use-ptss-wheelchair-taxi-wa",
              },
            ]}
            className="mb-4"
          />
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-black text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              WA Government Subsidy Guide
            </span>
            <span className="text-xs text-zinc-500">• 5 min read</span>
            <span className="text-xs text-zinc-400 bg-zinc-900 px-2.5 py-0.5 rounded-full border border-zinc-800">
              Based on WA Department of Transport guidelines. Check transport.wa.gov.au/ptss for current rules.
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight leading-[1.05] text-white mb-6">
            How to Use PTSS for Wheelchair Taxi Trips in Western Australia (Formerly TUSS)
          </h1>

          <div className="p-5 sm:p-6 bg-zinc-950 border-2 border-emerald-500/40 rounded-2xl mb-4">
            <p className="text-sm sm:text-base text-zinc-200 leading-relaxed font-normal">
              The Passenger Transport Subsidy Scheme (PTSS) is the Western Australian scheme that provides subsidised taxi travel for eligible residents. It replaced paper Taxi User Subsidy Scheme (TUSS) vouchers with an electronic smartcard. You can view official scheme details at{" "}
              <a
                href="https://www.transport.wa.gov.au/ptss"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-400 underline underline-offset-4 hover:text-amber-300"
              >
                transport.wa.gov.au/ptss
              </a>
              .
            </p>
          </div>
        </SlideUp>
      </header>

      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full space-y-8 text-xs sm:text-sm text-zinc-300 leading-relaxed">
        {/* Critical Transition Alert */}
        <div className="p-5 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="text-sm font-black text-amber-300 uppercase tracking-wide">
              Notice: TUSS Paper Vouchers Phased Out
            </h2>
            <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
              PTSS replaced the paper Taxi User Subsidy Scheme (TUSS) vouchers. Check transport.wa.gov.au/ptss for the current rules.
            </p>
            <a
              href="https://www.transport.wa.gov.au/ptss"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-bold mt-2 underline underline-offset-4"
            >
              <span>View official WA DoT PTSS transition details</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mb-3">
            What is PTSS?
          </h2>
          <p className="mb-3">
            PTSS is a WA Government subsidy for eligible people with disability travelling in taxis, administered by the <strong>Western Australia Department of Transport (DoT)</strong>. PTSS replaced the paper Taxi User Subsidy Scheme (TUSS) vouchers. Check{" "}
            <a
              href="https://www.transport.wa.gov.au/ptss"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 underline underline-offset-4 hover:text-amber-300"
            >
              transport.wa.gov.au/ptss
            </a>{" "}
            for the current rules.
          </p>
          <p>
            See our{" "}
            <Link href="/fares" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
              wheelchair taxi fares and PTSS pricing page
            </Link>{" "}
            for fare details.
          </p>
        </div>

        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mb-3">
            How to use a PTSS card in a wheelchair taxi
          </h2>
          <p className="mb-3">
            Let us know when booking a{" "}
            <Link href="/services/wheelchair-accessible-taxi" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
              wheelchair accessible taxi
            </Link>{" "}
            for trips to{" "}
            <Link href="/locations/nedlands" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
              Nedlands hospitals
            </Link>{" "}
            or{" "}
            <Link href="/locations/perth-cbd" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
              Perth CBD
            </Link>{" "}
            that you will be travelling with a PTSS card, and carry your card with you on the trip. PTSS participants use their PTSS card on the driver&apos;s approved PTSS equipment. Contact us before booking to confirm whether PTSS can be used for your trip. Cash and card accepted.
          </p>
          {/* TODO: verify exact PTSS card terminal workflow with driver/operator */}
        </div>

        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mb-3">
            How to get a taxi subsidy voucher in WA
          </h2>
          <p className="mb-3">
            PTSS replaced the paper Taxi User Subsidy Scheme (TUSS) vouchers. Check transport.wa.gov.au/ptss for the current rules. To apply for PTSS, check eligibility, or activate a replacement card, visit the official WA Department of Transport page at{" "}
            <a
              href="https://www.transport.wa.gov.au/ptss"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 underline underline-offset-4 hover:text-amber-300"
            >
              transport.wa.gov.au/ptss
            </a>
            .
          </p>
          {/* TODO: verify any updated WA DoT application steps or links */}
        </div>

        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mb-3">
            Subsidy Tiers &amp; Regulated Caps
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
            <div className="p-5 bg-zinc-950 border border-zinc-800 rounded-xl">
              <span className="text-emerald-400 font-bold uppercase text-xs block mb-1">
                Standard Subsidy (Yellow Card): 50% (Up to $25)
              </span>
              <p className="text-zinc-300 text-xs leading-relaxed">
                50% of the fare, up to a maximum subsidy of <strong>$25</strong>, in a conventional taxi.
              </p>
            </div>
            <div className="p-5 bg-zinc-950 border border-zinc-800 rounded-xl">
              <span className="text-amber-400 font-bold uppercase text-xs block mb-1">
                Wheelchair Subsidy (Purple Card): 75% (Up to $35)
              </span>
              <p className="text-zinc-300 text-xs leading-relaxed">
                75% of the fare, up to a maximum subsidy of <strong>$35</strong>, when travelling in a wheelchair in a wheelchair-accessible taxi. The wheelchair subsidy is for participants who have shown they need a wheelchair.
              </p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mb-3">
            Step-by-Step: Using Your PTSS Card on a Journey
          </h2>
          <ol className="space-y-3 pl-2">
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-amber-400 text-black font-black text-xs flex items-center justify-center shrink-0 mt-0.5">1</span>
              <span><strong>Contact Us Before Booking:</strong> When reserving via phone or WhatsApp, contact us before booking to confirm whether PTSS can be used for your trip.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-amber-400 text-black font-black text-xs flex items-center justify-center shrink-0 mt-0.5">2</span>
              <span><strong>Carry Your Card:</strong> The approved PTSS cardholder must be present in the vehicle for the duration of the journey. Cards cannot be transferred or loaned to others.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-amber-400 text-black font-black text-xs flex items-center justify-center shrink-0 mt-0.5">3</span>
              <span><strong>Use PTSS Equipment:</strong> PTSS participants use their PTSS card on the driver&apos;s approved PTSS equipment. Contact us before booking to confirm whether PTSS can be used for your trip.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-amber-400 text-black font-black text-xs flex items-center justify-center shrink-0 mt-0.5">4</span>
              <span><strong>Pay Remaining Co-Payment:</strong> Cash and card accepted for the remaining co-payment.</span>
            </li>
          </ol>
        </div>

        {/* Verification & Official Link */}
        <div className="p-5 bg-zinc-950 border border-zinc-800 rounded-xl space-y-2">
          <h3 className="text-sm font-bold text-white uppercase">Official WA Government References</h3>
          <p className="text-xs text-zinc-400">
            For questions regarding scheme eligibility, card issuance, or lost cards, visit the official Department of Transport resource:
          </p>
          <a
            href="https://www.transport.wa.gov.au/ptss"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 font-bold underline underline-offset-4"
          >
            <span>transport.wa.gov.au/ptss — Passenger Transport Subsidy Scheme (PTSS)</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* PTSS FAQs */}
        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
            PTSS &amp; TUSS Frequently Asked Questions
          </h2>
          {ptssFAQs.map((faq) => (
            <div key={faq.q} className="p-5 bg-zinc-950 border border-zinc-800 rounded-xl">
              <h3 className="text-sm font-bold text-white mb-1.5">{faq.q}</h3>
              <p className="text-xs text-zinc-300 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>

        {/* Related Services Links */}
        <div className="p-5 bg-zinc-950 border border-zinc-800 rounded-xl flex flex-wrap gap-4 text-xs font-bold">
          <Link href="/services/medical-ndis-transport" className="text-amber-400 hover:text-amber-300 underline underline-offset-4">
            NDIS &amp; Medical Transport in Perth
          </Link>
          <Link href="/services/wheelchair-accessible-taxi" className="text-amber-400 hover:text-amber-300 underline underline-offset-4">
            Wheelchair Accessible Taxi Service
          </Link>
          <Link href="/enquire" className="text-amber-400 hover:text-amber-300 underline underline-offset-4">
            Book or Enquire Online
          </Link>
        </div>

        {/* Booking CTA with Configurable Toggle */}
        <div className="p-6 bg-zinc-950 border border-emerald-500/40 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white uppercase">
              {CONFIG_FLAGS.ptssSubsidyAccepted
                ? "Book an Accessible Ride with PTSS"
                : "Book an Accessible Taxi"}
            </h3>
            <p className="text-xs text-zinc-400 mt-1">
              {CONFIG_FLAGS.ptssSubsidyAccepted
                ? "We accept WA PTSS smartcards across Greater Perth 24 hours a day."
                : "Accessible taxi vans available 24/7 across Perth metropolitan areas."}
            </p>
          </div>
          <Link
            href="/enquire"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs uppercase tracking-wider shrink-0"
          >
            <span>Book / Enquire</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </article>
  );
}
