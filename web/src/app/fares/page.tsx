import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import {
  ShieldCheck,
  FileText,
  Clock,
  ArrowRight,
  HelpCircle,
  Phone,
  ExternalLink,
} from "lucide-react";
import SlideUp from "@/components/animations/SlideUp";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: {
    absolute: "Wheelchair Taxi Cost Perth | Fares & Quotes",
  },
  description:
    "Learn how wheelchair taxi fares work in Perth, cash and card payment, WA DoT PTSS subsidy guidelines, and general NDIS transport information.",
  alternates: {
    canonical: `${SITE_URL}/fares`,
  },
  openGraph: {
    title: "Wheelchair Taxi Cost Perth | Fares & Quotes",
    description:
      "Learn how wheelchair taxi fares work in Perth, cash and card payment, WA DoT PTSS subsidy guidelines, and general NDIS transport information.",
    url: `${SITE_URL}/fares`,
    type: "website",
    siteName: SITE_CONFIG.name,
    locale: "en_AU",
    images: [
      {
        url: `${SITE_URL}/images/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Wheelchair Taxi Cost Perth and Fares",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wheelchair Taxi Cost Perth | Fares & Quotes",
    description:
      "Learn how wheelchair taxi fares work in Perth, cash and card payment, WA DoT PTSS subsidy guidelines, and general NDIS transport information.",
    images: [`${SITE_URL}/images/og-image.jpg`],
  },
};

const fareFAQs = [
  {
    q: "How are wheelchair taxi fares calculated in Perth?",
    a: "In Western Australia, taxi fares are regulated by the WA Department of Transport based on distance, time, and tariff bands. You can ask for a quote or fare guidance when booking.",
  },
  {
    q: "How does the WA Passenger Transport Subsidy Scheme (PTSS, formerly TUSS) work?",
    a: "From 1 October 2025, WA paper TUSS vouchers were replaced by the electronic PTSS smartcard (50% up to $25 in conventional taxis; 75% up to $35 in wheelchair-accessible taxis, with interstate paper vouchers still accepted). Ask when booking about subsidy use.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept cash and card. If you have questions about NDIS or WA PTSS subsidy use, ask when booking and check the official ndis.gov.au or transport.wa.gov.au pages.",
  },
  {
    q: "How do I get a fare estimate before my trip?",
    a: "Call or WhatsApp +61 493 252 766 or use our online enquiry form with your pickup suburb, destination, group size, and wheelchair type.",
  },
];

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: SITE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Fares & Pricing",
      item: `${SITE_URL}/fares`,
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: fareFAQs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
};

export default function FaresPage() {
  return (
    <div className="flex flex-col w-full bg-black text-white min-h-screen">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      {/* ── Hero Section ── */}
      <section className="relative pt-28 pb-12 sm:pt-36 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-b border-zinc-900">
        <div className="max-w-4xl mx-auto text-center">
          <SlideUp>
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Fares & Pricing", href: "/fares" },
              ]}
              align="center"
              className="mb-4"
            />
            <span className="text-xs font-black text-amber-400 uppercase tracking-[0.2em] mb-3 block">
              Perth Transport Pricing Information
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[1.02] mb-4 text-white">
              Wheelchair Taxi Cost <span className="text-amber-400">Perth &amp; Fares</span>
            </h1>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl mx-auto font-normal">
              Perth taxi fares follow Western Australia Department of Transport tariff rules. We accept cash and card for pre-booked and same-day trips across Metro Perth, up to about 30 km from Girrawheen. Ask when booking about WA PTSS subsidy use or NDIS options.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/enquire"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-black font-black text-xs uppercase tracking-wider px-6 py-3.5 rounded-full transition-transform hover:scale-105"
              >
                <span>Request a Quote</span>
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

      {/* ── Key Pricing Factors Grid ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-black text-amber-400 uppercase tracking-[0.2em] mb-2 block">
            What Determines Your Trip Cost
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
            How do wheelchair taxi fares work in Perth?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-zinc-950 border-2 border-zinc-800 rounded-2xl flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400 mb-4">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-black text-white uppercase tracking-tight mb-2">
                1. Tariff Bands &amp; Distance
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                Western Australia taxi tariffs reflect distance, time of day, and day of the week (such as daytime vs evening/weekend travel). Cash and card are accepted.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-zinc-800/80 text-[11px] text-zinc-400">
              Ask for fare guidance when you book your pickup.
            </div>
          </div>

          <div className="p-6 bg-zinc-950 border-2 border-zinc-800 rounded-2xl flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-black text-white uppercase tracking-tight mb-2">
                2. WA PTSS Subsidies (Formerly TUSS)
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                Per the WA Department of Transport, paper TUSS vouchers ended on 1 October 2025 and were replaced by the electronic PTSS smartcard (50% up to $25 standard; 75% up to $35 in a wheelchair-accessible taxi; interstate paper vouchers still accepted). Ask when booking about subsidy use.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-zinc-800/80 text-[11px] text-zinc-400 space-y-1">
              <div>Last verified: December 2026 (WA DoT)</div>
              <a
                href="https://www.transport.wa.gov.au/taxis-on-demand-transport/passenger-transport-subsidy-scheme-ptss.asp"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-bold underline"
              >
                <span>Official WA DoT PTSS guidelines</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="p-6 bg-zinc-950 border-2 border-zinc-800 rounded-2xl flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 mb-4">
                <FileText className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-black text-white uppercase tracking-tight mb-2">
                3. NDIS Transport Information
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                How NDIS transport funding can be used depends on your individual NDIS plan and management type. Please check official NDIS rules and ask when booking if you have questions.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-zinc-800/80 text-[11px] text-zinc-400 space-y-1">
              <div>Last verified: December 2026 (NDIS)</div>
              <a
                href="https://www.ndis.gov.au/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-bold underline"
              >
                <span>Official NDIS website</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Booking Guidance & Links ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-zinc-900 bg-zinc-950/60">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-xs font-black text-amber-400 uppercase tracking-[0.2em] mb-2 block">
              Before You Travel
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
              How can I request a quote before booking?
            </h2>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-zinc-300 leading-relaxed">
            <p>
              Send your pickup address, destination, passenger count (up to 10 passengers), and wheelchair type when enquiring so we can confirm availability for your pre-booked or same-day trip across Metro Perth.
            </p>
            <p>
              You can also read our{" "}
              <Link href="/guides/how-to-use-ptss-wheelchair-taxi-wa" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
                Read our WA PTSS (formerly TUSS) guide
              </Link>{" "}
              or{" "}
              <Link href="/guides/how-to-book-a-wheelchair-taxi-perth" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
                step-by-step wheelchair taxi booking guide
              </Link>{" "}
              before enquiring.
            </p>
          </div>

          <div className="mt-8 p-6 bg-zinc-900 border border-amber-400/30 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-white font-bold text-sm block">Ready for an immediate price check?</span>
              <span className="text-zinc-400 text-xs">Send your pickup address and destination to enquire.</span>
            </div>
            <Link
              href="/enquire"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-black font-black text-xs uppercase tracking-wider transition-colors shrink-0"
            >
              <span>Get Your Quote</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── How Our Fares Work & Popular Trips We Quote For ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-zinc-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 p-6 sm:p-8 bg-zinc-950 border-2 border-zinc-800 rounded-2xl space-y-5">
            <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
              How our fares work
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              We don&apos;t use a fixed fare table. Every trip is quoted upfront when you book, so you know the price before you travel. To get your quote, tell us your pickup and drop-off locations, date and time, number of passengers, and your wheelchair type. Call or WhatsApp +61 493 252 766, or use our online enquiry form.
            </p>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              <Link href="/guides/how-to-use-ptss-wheelchair-taxi-wa" className="text-amber-400 underline underline-offset-4 hover:text-amber-300 font-semibold">
                Read our guide to using PTSS in a wheelchair taxi
              </Link>
              .
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/enquire"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-black font-black text-xs uppercase tracking-wider transition-colors"
              >
                <span>Get an Upfront Quote</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <a
                href={SITE_CONFIG.whatsappUrl("Hi, I would like to request an upfront quote for a wheelchair taxi / maxi cab in Perth.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-black text-xs uppercase tracking-wider transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp a Quote Request</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 bg-zinc-950 border-2 border-zinc-800 rounded-2xl">
            <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mb-4">
              Popular trips we quote for
            </h2>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li>
                <Link href="/locations/perth-airport" className="text-amber-400 underline underline-offset-4 hover:text-amber-300 font-semibold">
                  Girrawheen to Perth Airport
                </Link>
              </li>
              <li>
                <Link href="/locations/joondalup" className="text-amber-400 underline underline-offset-4 hover:text-amber-300 font-semibold">
                  Girrawheen to Joondalup Health Campus
                </Link>
              </li>
              <li>
                <Link href="/locations/fremantle" className="text-amber-400 underline underline-offset-4 hover:text-amber-300 font-semibold">
                  Girrawheen to Fremantle
                </Link>
              </li>
              <li>
                <Link href="/locations/perth-cbd" className="text-amber-400 underline underline-offset-4 hover:text-amber-300 font-semibold">
                  Girrawheen to Royal Perth Hospital area
                </Link>
              </li>
              <li>
                <Link href="/locations/nedlands" className="text-amber-400 underline underline-offset-4 hover:text-amber-300 font-semibold">
                  Girrawheen to Sir Charles Gairdner Hospital area
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── Frequently Asked Fare Questions (Crawlable & Schema Verified) ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full border-t border-zinc-900">
        <div className="text-center mb-8">
          <span className="text-xs font-black text-amber-400 uppercase tracking-[0.2em] mb-2 block">
            Clear Answers
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
            Fares &amp; Billing FAQs
          </h2>
        </div>

        <div className="space-y-4">
          {fareFAQs.map((faq, idx) => (
            <div key={idx} className="p-6 bg-zinc-950 border border-zinc-800 rounded-2xl">
              <h3 className="text-sm sm:text-base font-bold text-white mb-2 flex items-start gap-2.5">
                <HelpCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{faq.q}</span>
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal pl-7">
                {faq.a}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center gap-4">
          <a
            href={SITE_CONFIG.whatsappUrl("Hi, can I please get a fare quote for a wheelchair/maxi taxi trip in Perth?")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-black text-xs uppercase tracking-wider px-6 py-3.5 rounded-full transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" aria-hidden="true" />
            <span>Ask Quote on WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
}
