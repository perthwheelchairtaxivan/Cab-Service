import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import {
  DollarSign,
  ShieldCheck,
  FileText,
  Clock,
  ArrowRight,
  HelpCircle,
  CheckCircle2,
  Phone,
  Plane,
  HeartPulse,
  ExternalLink,
} from "lucide-react";
import SlideUp from "@/components/animations/SlideUp";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL, SITE_CONFIG, CONFIG_FLAGS } from "@/config/site";

export const metadata: Metadata = {
  title: {
    absolute: "Wheelchair Taxi Cost Perth | Fares & Quotes",
  },
  description:
    "Understand wheelchair taxi cost in Perth, WA DoT tariffs, PTSS smartcard subsidies, NDIS invoicing, and upfront fixed quotes.",
  alternates: {
    canonical: `${SITE_URL}/fares`,
  },
  openGraph: {
    title: "Wheelchair Taxi Cost Perth | Fares & Quotes",
    description:
      "Understand wheelchair taxi cost in Perth, WA DoT tariffs, PTSS smartcard subsidies, NDIS invoicing, and upfront fixed quotes.",
    url: `${SITE_URL}/fares`,
    type: "website",
    siteName: SITE_CONFIG.name,
    locale: "en_AU",
    images: [
      {
        url: `${SITE_URL}/images/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Maxi Taxi Perth Prices and Fares",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wheelchair Taxi Cost Perth | Fares & Quotes",
    description:
      "Understand wheelchair taxi cost in Perth, WA DoT tariffs, PTSS smartcard subsidies, NDIS invoicing, and upfront fixed quotes.",
    images: [`${SITE_URL}/images/og-image.jpg`],
  },
};

const fareFAQs = [
  {
    q: "How are wheelchair taxi fares calculated in Perth?",
    a: "In Western Australia, taxi fares are regulated by the Department of Transport (DoT) based on distance, time, and standard tariff bands (Tariff 1 for standard daytime, Tariff 2 for peak/night/weekends, and Tariff 3 for high holidays). For wheelchair bookings, passengers may travel on meter or request a guaranteed upfront fixed quote so the fare is locked in before travel.",
  },
  {
    q: "How does the WA Passenger Transport Subsidy Scheme (PTSS, formerly TUSS) work with fares?",
    a: "PTSS is a WA Government subsidy for eligible people with disability travelling in taxis, and it replaced the paper Taxi User Subsidy Scheme (TUSS) vouchers. Standard subsidy (yellow card) covers 50% of the fare, up to a maximum subsidy of $25, in a conventional taxi. Wheelchair subsidy (purple card) covers 75% of the fare, up to a maximum subsidy of $35, when travelling in a wheelchair in a wheelchair-accessible taxi. PTSS participants use their PTSS card on the driver's approved PTSS equipment. Contact us before booking to confirm whether PTSS can be used for your trip. Cash and card accepted. Check transport.wa.gov.au/ptss for the current rules.",
  },
  {
    q: "Can I pay for transport using my NDIS plan?",
    a: "Yes. Self-managed and plan-managed NDIS participants who have 'Transport' funded under Core Supports (Category 02) can use our service. We provide a tax-compliant, itemised invoice detailing driver details, vehicle registration, pickup, destination, time, and ABN so your plan manager or the NDIA portal can process the reimbursement promptly.",
  },
  {
    q: "Does a 10-seater maxi taxi cost more than a standard taxi in Perth?",
    a: "Under WA taxi regulations, when 5 or more passengers travel together in a maxi cab, a regulated maxi tariff applies, or a group fixed charter rate is arranged. Travelling as one group of up to 10 passengers in a single maxi cab is almost always significantly cheaper and more convenient than paying for two separate 4-seater sedans or rideshares.",
  },
  {
    q: "Are there airport tolls or parking fees for Perth Airport transfers?",
    a: "Perth Airport applies a mandated ground transport access toll (curbside/terminal pickup fee) to all commercial taxis and rideshares collecting passengers at Terminals T1, T2, T3, and T4. When you request a fixed quote from us, this toll is clearly explained and integrated so there are never hidden surprises.",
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
              Transparent Perth Transport Pricing
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[1.02] mb-4 text-white">
              Wheelchair Taxi Cost <span className="text-amber-400">Perth &amp; Fares</span>
            </h1>
            {/* Answer-first 50-word opening paragraph */}
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl mx-auto font-normal">
              Perth wheelchair accessible taxi and maxi cab fares are set by Western Australia Department of Transport meter tariffs or upfront agreed fixed quotes. We explain WA PTSS (which replaced paper TUSS vouchers), NDIS transport invoicing, and upfront quoting before you travel.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/enquire"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-black font-black text-xs uppercase tracking-wider px-6 py-3.5 rounded-full transition-transform hover:scale-105"
              >
                <span>Request a Fixed Quote</span>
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
            How Pricing Works in Western Australia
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
                Regulated WA taxi tariffs distinguish between weekday daytime travel (Tariff 1: 6am–6pm Mon–Fri) and evening/weekend peak travel (Tariff 2: 6pm–6am Mon–Fri, all weekend, and public holidays). Fares scale with total road distance and transit time.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-zinc-800/80 text-[11px] text-zinc-400">
              Department of Transport regulated rates apply across metropolitan Perth.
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
                PTSS replaced the paper Taxi User Subsidy Scheme (TUSS) vouchers. Check transport.wa.gov.au/ptss for the current rules. Standard subsidy (yellow card): 50% of the fare, up to a maximum subsidy of $25, in a conventional taxi. Wheelchair subsidy (purple card): 75% of the fare, up to a maximum subsidy of $35, when travelling in a wheelchair in a wheelchair-accessible taxi. PTSS participants use their PTSS card on the driver&apos;s approved PTSS equipment. Contact us before booking to confirm whether PTSS can be used for your trip. Cash and card accepted.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-zinc-800/80 text-[11px] text-zinc-400 space-y-1">
              <div>Based on WA Department of Transport guidelines. Check transport.wa.gov.au/ptss for current rules.</div>
              <a
                href="https://www.transport.wa.gov.au/ptss"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-bold underline"
              >
                <span>Official DoT PTSS rules</span>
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
                3. NDIS Plan-Managed Billing
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                For participants funded under Core Supports — Transport, we provide itemised tax invoices showing date, origin, destination, vehicle plate, driver details, and registered ABN. These can be paid via card or remitted through your plan manager.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-zinc-800/80 text-[11px] text-zinc-400">
              Invoices are emailed or WhatsApped instantly after trip completion.
            </div>
          </div>
        </div>
      </section>

      {/* ── Fixed Quotes vs Meter Breakdown ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-zinc-900 bg-zinc-950/60">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-xs font-black text-amber-400 uppercase tracking-[0.2em] mb-2 block">
              Certainty Before You Board
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
              Why Ask for an Upfront Fixed Quote?
            </h2>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-zinc-300 leading-relaxed">
            <p>
              When travelling to scheduled medical appointments at Sir Charles Gairdner Hospital, Royal Perth Hospital, or Fiona Stanley, traffic delays can cause metered anxiety. By requesting an <strong>upfront fixed quote</strong> when reserving in advance, your travel cost is agreed beforehand regardless of red lights or motorway congestion.
            </p>
            <p>
              For <strong>Perth Airport transfers</strong> (T1, T2, T3, and T4), a fixed quote includes passenger pickups, ample luggage stowage for up to 10 travellers, and airport ground transport access charges, allowing families, mining FIFO workers, and international wheelchair travellers to budget seamlessly. See our{" "}
              <Link href="/guides/how-to-book-a-wheelchair-taxi-perth" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
                step-by-step wheelchair taxi booking guide
              </Link>{" "}
              before enquiring.
            </p>
          </div>

          <div className="mt-8 p-6 bg-zinc-900 border border-amber-400/30 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-white font-bold text-sm block">Ready for an immediate price check?</span>
              <span className="text-zinc-400 text-xs">Send your pickup address and destination for a guaranteed quote.</span>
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
            Common Fare &amp; Payment Questions
          </h2>
        </div>

        <div className="space-y-4">
          {fareFAQs.map((faq, i) => (
            <div key={i} className="p-5 bg-zinc-950 border border-zinc-800 rounded-xl">
              <h3 className="font-bold text-white text-sm sm:text-base mb-2 flex items-start gap-2">
                <HelpCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{faq.q}</span>
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal pl-6">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

