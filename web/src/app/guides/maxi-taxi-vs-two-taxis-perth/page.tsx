import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SlideUp from "@/components/animations/SlideUp";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { SITE_URL, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: {
    absolute: "Maxi Taxi Capacity vs Two Taxis Perth | Guide",
  },
  description:
    "How many people fit in a maxi taxi in Perth? Compare 10-seater maxi taxi capacity, booking options, and group travel vs two standard taxis.",
  alternates: {
    canonical: `${SITE_URL}/guides/maxi-taxi-vs-two-taxis-perth`,
  },
  openGraph: {
    title: "Maxi Taxi Capacity vs Two Taxis Perth | Guide",
    description:
      "How many people fit in a maxi taxi in Perth? Compare 10-seater maxi taxi capacity, booking options, and group travel vs two standard taxis.",
    url: `${SITE_URL}/guides/maxi-taxi-vs-two-taxis-perth`,
    type: "article",
    siteName: SITE_CONFIG.name,
    locale: "en_AU",
    images: [
      {
        url: `${SITE_URL}/images/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Perth Maxi Taxi Capacity vs Two Taxis",
      },
    ],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${SITE_URL}/guides/maxi-taxi-vs-two-taxis-perth#article`,
      headline: "Maxi Taxi Capacity vs. Two Taxis in Perth: How Many Fit?",
      description:
        "Guide comparing 10-seater maxi taxi capacity and group travel convenience versus booking two separate standard taxis in Metro Perth.",
      image: `${SITE_URL}/images/og-image.jpg`,
      inLanguage: "en_AU",
      mainEntityOfPage: `${SITE_URL}/guides/maxi-taxi-vs-two-taxis-perth`,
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
          name: "Maxi Taxi vs Two Taxis in Perth",
          item: `${SITE_URL}/guides/maxi-taxi-vs-two-taxis-perth`,
        },
      ],
    },
  ],
};

export default function MaxiTaxiVsTwoTaxisPage() {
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
                label: "Maxi Taxi vs Two Taxis in Perth",
                href: "/guides/maxi-taxi-vs-two-taxis-perth",
              },
            ]}
            className="mb-4"
          />
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-black text-amber-400 uppercase tracking-widest bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
              Group Transport Guide
            </span>
            <span className="text-xs text-zinc-500">• 3 min read</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight leading-[1.05] text-white mb-6">
            Maxi Taxi Capacity vs. Two Taxis in Perth
          </h1>

          <div className="p-5 sm:p-6 bg-zinc-950 border-2 border-amber-400/40 rounded-2xl mb-4">
            <p className="text-sm sm:text-base text-zinc-200 leading-relaxed font-normal">
              <strong>A 10-seater maxi taxi carries up to 10 passengers in one vehicle across Metro Perth, avoiding the hassle of splitting a group across two standard 4-passenger sedans.</strong> Pre-book or request a same-day pickup 24/7.
            </p>
          </div>
        </SlideUp>
      </header>

      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full space-y-8 text-xs sm:text-sm text-zinc-300 leading-relaxed">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mb-3">
            How many people fit in a maxi taxi?
          </h2>
          <p className="mb-4">
            Our maxi taxi vans seat up to <strong>10 passengers in total</strong>. If you are travelling with a wheelchair or large luggage, please confirm your wheelchair type and group size when booking so we can confirm the best setup.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-950">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-zinc-900 text-amber-400 uppercase text-[11px] font-black tracking-wider">
                <tr>
                  <th className="px-4 py-3">Vehicle Option</th>
                  <th className="px-4 py-3">Maximum Passengers</th>
                  <th className="px-4 py-3">Best For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800 text-zinc-200">
                <tr>
                  <td className="px-4 py-3 font-bold text-white">10-Seater Maxi Taxi Van</td>
                  <td className="px-4 py-3">Up to 10 passengers</td>
                  <td className="px-4 py-3">Groups of 5–10 travelling together in one van</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-white">Wheelchair + Companions</td>
                  <td className="px-4 py-3">Confirm when booking</td>
                  <td className="px-4 py-3">Confirm your wheelchair type and group size when booking</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-white">Two Standard Sedans</td>
                  <td className="px-4 py-3">Up to 4 per sedan (8 total)</td>
                  <td className="px-4 py-3">Requires two separate bookings and split arrival times</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mb-3">
            Why book one 10-seater maxi cab instead of two taxis?
          </h2>
          <p className="mb-3">
            For groups of 5 to 10 passengers travelling across Metro Perth, one maxi taxi keeps everyone together:
          </p>
          <ul className="space-y-2.5 my-4 pl-2">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span><strong>One Pickup &amp; Arrival:</strong> Your family or group travels in one van instead of coordinating two separate cars.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span><strong>Pre-Book or Same-Day:</strong> Available 24/7 across Metro Perth, up to about 30 km from Girrawheen.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span><strong>Luggage &amp; Child Seats:</strong> Tell us your luggage needs or request child seats when booking.</span>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mb-3">
            Luggage Space: The Hidden Trap of Standard Sedans
          </h2>
          <p className="mb-3">
            Standard 4-door sedans have limited trunk capacities (typically 400 to 500 litres). When four adults travel to Perth Airport with four full-size 23 kg suitcases, two carry-on bags, and personal backpacks, standard car boots simply cannot close.
          </p>
          <p>
            By contrast, a long-wheelbase <strong>10-seater maxi cab</strong> features a high roof and expansive rear cargo volume. It easily swallows large luggage, sports bags, prams, and folding mobility aids without forcing passengers to hold heavy bags on their laps.
          </p>
        </div>

        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mb-3">
            Group Coordination &amp; Event Transport
          </h2>
          <p className="mb-3">
            Whether attending a wedding in the Swan Valley, catching a concert at Optus Stadium, or celebrating a family reunion, keeping your party together is invaluable:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4">
            <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
              <strong className="text-white block mb-1">Swan Valley Wine Charters</strong>
              <span className="text-zinc-400 text-xs">
                Arrive together at{" "}
                <Link href="/locations/swan-valley" className="text-amber-400 underline underline-offset-4">Swan Valley wineries</Link>{" "}
                without waiting for stragglers or coordinating designated drivers.
              </span>
            </div>
            <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
              <strong className="text-white block mb-1">Perth Airport Family Departures</strong>
              <span className="text-zinc-400 text-xs">
                Book{" "}
                <Link href="/services/airport-transfers" className="text-amber-400 underline underline-offset-4">Perth Airport group transfers</Link>{" "}
                to{" "}
                <Link href="/locations/perth-airport" className="text-amber-400 underline underline-offset-4">Perth Airport (T1–T4)</Link>{" "}
                so parents, grandparents, and children travel in one cabin.
              </span>
            </div>
          </div>
        </div>

        <div className="p-6 bg-zinc-950 border border-amber-400/40 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white uppercase">Need a 10-Seater Maxi Cab in Perth?</h3>
            <p className="text-xs text-zinc-400 mt-1">
              Cash and card accepted; ask when booking about PTSS or NDIS options.{" "}
              <Link href="/guides/how-to-use-ptss-wheelchair-taxi-wa" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
                Read our WA PTSS (formerly TUSS) guide
              </Link>
              .
            </p>
          </div>
          <Link
            href="/services/group-maxi-cab"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-black font-black text-xs uppercase tracking-wider shrink-0"
          >
            <span>Explore our 10-seater group maxi cab service</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </article>
  );
}
