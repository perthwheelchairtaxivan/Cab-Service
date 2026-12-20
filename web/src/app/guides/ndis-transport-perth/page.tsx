import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, FileText, Phone, HelpCircle } from "lucide-react";
import SlideUp from "@/components/animations/SlideUp";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { SITE_URL, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: {
    absolute: "NDIS Transport in Perth | Participant Guide",
  },
  description:
    "General NDIS transport funding guide for Perth participants. Learn how self-managed and plan-managed transport works before booking.",
  alternates: {
    canonical: `${SITE_URL}/guides/ndis-transport-perth`,
  },
  openGraph: {
    title: "NDIS Transport in Perth: What to Ask Providers | Guide",
    description:
      "A complete guide for self-managed and plan-managed NDIS participants booking accessible wheelchair transport in Perth.",
    url: `${SITE_URL}/guides/ndis-transport-perth`,
    type: "article",
    siteName: SITE_CONFIG.name,
    locale: "en_AU",
    images: [
      {
        url: `${SITE_URL}/images/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "NDIS Transport Perth Guide",
      },
    ],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${SITE_URL}/guides/ndis-transport-perth#article`,
      headline: "NDIS Transport in Perth: Essential Questions to Ask Providers",
      description:
        "General guide for self-managed and plan-managed NDIS participants booking accessible wheelchair transport in Perth.",
      image: `${SITE_URL}/images/og-image.jpg`,
      inLanguage: "en-AU",
      mainEntityOfPage: `${SITE_URL}/guides/ndis-transport-perth`,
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
          name: "NDIS Transport in Perth",
          item: `${SITE_URL}/guides/ndis-transport-perth`,
        },
      ],
    },
  ],
};

export default function NDISTransportGuidePage() {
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
                label: "NDIS Transport in Perth",
                href: "/guides/ndis-transport-perth",
              },
            ]}
            className="mb-4"
          />
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-black text-sky-400 uppercase tracking-widest bg-sky-500/10 px-3 py-1 rounded-full border border-sky-500/20">
              NDIS Participant Guide
            </span>
            <span className="text-xs text-zinc-500">• 5 min read</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight leading-[1.05] text-white mb-6">
            NDIS Transport in Perth: What to Ask Your Provider
          </h1>

          <div className="p-5 sm:p-6 bg-zinc-950 border-2 border-sky-500/40 rounded-2xl mb-4">
            <p className="text-sm sm:text-base text-zinc-200 leading-relaxed font-normal">
              <strong>NDIS participants with transport funding in their plan may use commercial wheelchair taxi travel in Perth depending on their plan rules.</strong> See the official{" "}
              <a
                href="https://www.ndis.gov.au/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-400 underline underline-offset-4 hover:text-amber-300"
              >
                NDIS website (ndis.gov.au)
              </a>{" "}
              and ask us when booking if you have NDIS questions.
            </p>
          </div>
        </SlideUp>
      </header>

      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full space-y-8 text-xs sm:text-sm text-zinc-300 leading-relaxed">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mb-3">
            How NDIS Transport Funding Operates in WA
          </h2>
          <p className="mb-3">
            Under the National Disability Insurance Scheme (NDIS), transport funding assists participants who cannot use public transport without substantial difficulty due to their disability. Transport is treated as a stated support under NDIS plan rules.
          </p>
          <p>
            Self-managed participants typically manage their own transport payments and keep receipts, while plan-managed participants work with their plan manager in line with their plan. Check{" "}
            <a
              href="https://www.ndis.gov.au/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 underline underline-offset-4 hover:text-amber-300"
            >
              ndis.gov.au
            </a>{" "}
            for current rules.
          </p>
        </div>

        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mb-3">
            4 Critical Questions to Ask a Wheelchair Taxi Provider
          </h2>
          <div className="space-y-4 my-4">
            <div className="p-5 bg-zinc-950 border border-zinc-800 rounded-xl">
              <strong className="text-amber-400 font-bold block mb-1">
                1. &ldquo;What payment methods do you accept?&rdquo;
              </strong>
              <p className="text-zinc-300 text-xs">
                Ask when booking about cash, card, and any NDIS or PTSS payment questions before your trip.
              </p>
            </div>

            <div className="p-5 bg-zinc-950 border border-zinc-800 rounded-xl">
              <strong className="text-amber-400 font-bold block mb-1">
                2. &ldquo;Will the van suit my wheelchair type?&rdquo;
              </strong>
              <p className="text-zinc-300 text-xs">
                Confirm your wheelchair type when booking so we can plan a suitable vehicle for your trip.
              </p>
            </div>

            <div className="p-5 bg-zinc-950 border border-zinc-800 rounded-xl">
              <strong className="text-amber-400 font-bold block mb-1">
                3. &ldquo;How many people can travel with me?&rdquo;
              </strong>
              <p className="text-zinc-300 text-xs">
                Our maxi vans carry up to 10 passengers in total; tell us your group size when booking.
              </p>
            </div>

            <div className="p-5 bg-zinc-950 border border-zinc-800 rounded-xl">
              <strong className="text-amber-400 font-bold block mb-1">
                4. &ldquo;Can I pre-book or request a same-day trip?&rdquo;
              </strong>
              <p className="text-zinc-300 text-xs">
                Yes. You can pre-book in advance or request a same-day pickup 24/7 across Metro Perth.
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 bg-zinc-950 border border-sky-500/40 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white uppercase">Need NDIS Transport in Perth?</h3>
            <p className="text-xs text-zinc-400 mt-1">
              We supply itemised tax receipts for self-managed and plan-managed participants travelling in a{" "}
              <Link href="/services/wheelchair-accessible-taxi" className="text-amber-400 underline underline-offset-4">wheelchair accessible taxi</Link>{" "}
              to{" "}
              <Link href="/locations/nedlands" className="text-amber-400 underline underline-offset-4">Nedlands</Link>{" "}
              or{" "}
              <Link href="/locations/joondalup" className="text-amber-400 underline underline-offset-4">Joondalup</Link>.
            </p>
          </div>
          <Link
            href="/services/medical-ndis-transport"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sky-400 hover:bg-sky-300 text-black font-black text-xs uppercase tracking-wider shrink-0"
          >
            <span>Learn About NDIS Trips</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </article>
  );
}

