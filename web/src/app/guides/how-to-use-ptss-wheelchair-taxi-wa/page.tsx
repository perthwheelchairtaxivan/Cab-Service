import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, AlertCircle } from "lucide-react";
import SlideUp from "@/components/animations/SlideUp";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { SITE_URL, SITE_CONFIG } from "@/config/site";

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
};

const ptssFAQs = [
  {
    q: "What is PTSS in Western Australia?",
    a: "The Passenger Transport Subsidy Scheme (PTSS) is the WA Department of Transport scheme that replaced paper TUSS vouchers with an electronic smartcard for eligible residents.",
  },
  {
    q: "How much is the WA PTSS subsidy?",
    a: "Per WA Department of Transport guidelines, PTSS covers 50% of the metered fare up to $25 in a conventional taxi, and 75% up to $35 in a wheelchair-accessible taxi.",
  },
  {
    q: "Do old WA paper TUSS vouchers still work?",
    a: "No. Paper TUSS voucher booklets for WA participants ended on 1 October 2025, replaced by the electronic PTSS smartcard. However, WA taxi drivers must still accept valid paper taxi subsidy vouchers from eligible interstate visitors.",
  },
  {
    q: "How do I check PTSS use with Perth Wheelchair Taxi Van?",
    a: "Cash and card are accepted. Please ask when booking via +61 493 252 766 or our enquiry form about PTSS subsidy use for your trip.",
  },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${SITE_URL}/guides/how-to-use-ptss-wheelchair-taxi-wa#article`,
      headline: "How to Use PTSS in a Wheelchair Taxi in WA (Formerly TUSS)",
      description:
        "Guide to Western Australia's Passenger Transport Subsidy Scheme (PTSS) smartcard rules, 50% ($25 cap) and 75% ($35 cap) subsidies, and interstate paper voucher rules.",
      image: `${SITE_URL}/images/og-image.jpg`,
      inLanguage: "en-AU",
      mainEntityOfPage: `${SITE_URL}/guides/how-to-use-ptss-wheelchair-taxi-wa`,
      dateModified: "2026-12-18",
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
              Last verified: December 2026
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight leading-[1.05] text-white mb-6">
            How to Use PTSS in a Wheelchair Taxi in WA (Formerly TUSS)
          </h1>

          <div className="p-5 sm:p-6 bg-zinc-950 border-2 border-emerald-500/40 rounded-2xl mb-4">
            <p className="text-sm sm:text-base text-zinc-200 leading-relaxed font-normal">
              The Passenger Transport Subsidy Scheme (PTSS) is the Western Australian Department of Transport scheme that replaced paper TUSS vouchers on 1 October 2025. Eligible WA participants use a PTSS smartcard for a 50% subsidy (up to $25) in conventional taxis or 75% (up to $35) in wheelchair-accessible taxis. View official rules at{" "}
              <a
                href="https://www.transport.wa.gov.au/taxis-on-demand-transport/passenger-transport-subsidy-scheme-ptss.asp"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-400 underline underline-offset-4 hover:text-amber-300"
              >
                transport.wa.gov.au
              </a>{" "}
              and ask when booking about subsidy use.
            </p>
          </div>
        </SlideUp>
      </header>

      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full space-y-8 text-xs sm:text-sm text-zinc-300 leading-relaxed">
        <div className="p-5 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="text-sm font-black text-amber-300 uppercase tracking-wide">
              What changed from TUSS paper vouchers?
            </h2>
            <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
              Paper TUSS voucher booklets for WA residents ended on 1 October 2025 and were replaced by the electronic PTSS smartcard. However, WA taxi drivers must still accept valid paper taxi subsidy vouchers from eligible interstate visitors travelling in Western Australia.
            </p>
            <a
              href="https://www.transport.wa.gov.au/taxis-on-demand-transport/passenger-transport-subsidy-scheme-ptss.asp"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-bold mt-2 underline underline-offset-4"
            >
              <span>Read official WA DoT PTSS guidelines</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mb-3">
            What is PTSS?
          </h2>
          <p className="mb-3">
            The WA Department of Transport sets two subsidy tiers based on participant eligibility and vehicle type:
          </p>
          <p>
            Instead of carrying physical paper voucher booklets, members now use a secure PTSS chip/tap card that is processed through authorized point-of-sale payment terminals inside registered on-demand passenger transport vehicles. See our{" "}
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
            that you will be travelling with a PTSS card, and carry your card with you on the trip. At your destination, tap or insert your PTSS card into the driver&apos;s approved terminal and pay the remaining co-payment by card, EFTPOS, or cash.
          </p>
          {/* TODO: verify exact PTSS card terminal workflow with driver/operator */}
        </div>

        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mb-3">
            How to get a taxi subsidy voucher in WA
          </h2>
          <p className="mb-3">
            Paper TUSS voucher booklets were retired on 1 October 2025 and replaced by the electronic PTSS smartcard. To apply for PTSS, check eligibility, or activate a replacement card, visit the official WA Department of Transport page at{" "}
            <a
              href="https://transport.wa.gov.au/ptss"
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
                Standard Subsidy: 50% (Up to $25)
              </span>
              <p className="text-zinc-300 text-xs leading-relaxed">
                Covers 50% of the metered fare up to a maximum subsidy of <strong>$25.00 per trip</strong> in a conventional taxi.
              </p>
            </div>
            <div className="p-5 bg-zinc-950 border border-zinc-800 rounded-xl">
              <span className="text-amber-400 font-bold uppercase text-xs block mb-1">
                Wheelchair Subsidy: 75% (Up to $35)
              </span>
              <p className="text-zinc-300 text-xs leading-relaxed">
                Covers 75% of the metered fare up to a maximum subsidy of <strong>$35.00 per trip</strong> in an authorised wheelchair-accessible taxi.
              </p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mb-3">
            How does PTSS work in a wheelchair taxi?
          </h2>
          <ol className="space-y-3 pl-2">
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-amber-400 text-black font-black text-xs flex items-center justify-center shrink-0 mt-0.5">1</span>
              <span><strong>Ask When Booking:</strong> Let us know you plan to use PTSS when you pre-book or request a same-day trip via {SITE_CONFIG.phone} or WhatsApp.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-amber-400 text-black font-black text-xs flex items-center justify-center shrink-0 mt-0.5">2</span>
              <span><strong>Carry Your Smartcard:</strong> The eligible PTSS participant must be present for the trip with their personal PTSS smartcard.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-amber-400 text-black font-black text-xs flex items-center justify-center shrink-0 mt-0.5">3</span>
              <span><strong>Card Tap via PTSS Equipment:</strong> Per WA DoT rules, the driver scans/taps your PTSS smartcard using approved PTSS driver equipment/app to apply the 50% or 75% subsidy.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-amber-400 text-black font-black text-xs flex items-center justify-center shrink-0 mt-0.5">4</span>
              <span><strong>Pay the Remaining Balance:</strong> You pay the remaining co-payment by cash or card.</span>
            </li>
          </ol>
        </div>

        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mb-3">
            Do WA taxis still accept interstate paper vouchers?
          </h2>
          <p>
            Yes. Under WA Department of Transport guidelines, while WA-issued paper TUSS vouchers ended on 1 October 2025, WA taxi drivers must still accept valid interstate paper taxi subsidy vouchers presented alongside the passenger&apos;s home-state subsidy card.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
            Frequently Asked Questions About PTSS &amp; TUSS
          </h2>
          {ptssFAQs.map((faq) => (
            <div key={faq.q} className="p-5 bg-zinc-950 border border-zinc-800 rounded-xl">
              <h3 className="text-sm font-bold text-white mb-1.5">{faq.q}</h3>
              <p className="text-xs text-zinc-300 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>

        <div className="p-5 bg-zinc-950 border border-zinc-800 rounded-xl flex flex-wrap gap-4 text-xs font-bold">
          <Link href="/services/wheelchair-accessible-taxi" className="text-amber-400 hover:text-amber-300 underline underline-offset-4">
            Wheelchair Accessible Taxi Service Perth
          </Link>
          <Link href="/fares" className="text-amber-400 hover:text-amber-300 underline underline-offset-4">
            Wheelchair Taxi Cost &amp; Fares Guide
          </Link>
          <Link href="/enquire" className="text-amber-400 hover:text-amber-300 underline underline-offset-4">
            Book or Enquire Online
          </Link>
        </div>

        <div className="p-6 bg-zinc-950 border border-emerald-500/40 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white uppercase">
              Need a Wheelchair Taxi in Metro Perth?
            </h3>
            <p className="text-xs text-zinc-400 mt-1">
              Pre-book or request a same-day trip 24/7. Ask when booking about PTSS subsidy use.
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
