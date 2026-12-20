import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Accessibility,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  ExternalLink,
  FileText,
  HeartPulse,
  MapPin,
  Phone,
  Plane,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Users,
} from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import SlideUp from "@/components/animations/SlideUp";
import RelatedServices from "@/components/services/RelatedServices";
import VehicleGalleryLightbox from "@/components/services/VehicleGalleryLightbox";
import FAQAccordion from "@/components/services/FAQAccordion";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL, SITE_CONFIG } from "@/config/site";

// TODO: Verify vehicle specifications against confirmed operator records before publishing further technical claims:
// - 2020 Toyota HiAce model details
// - Passenger capacity (up to 10 total; confirm exact seat count remaining when a wheelchair is secured)
// - Rear ramp / hydraulic lift configuration and exact entry width, height, and safe working weight limit
// - Four-point wheelchair restraint system specifications
// - Mobility scooter compatibility (dimensions and weight limits)

export const metadata: Metadata = {
  title: {
    absolute: "Wheelchair Taxi Perth | Ramp & Lift Vans, PTSS & NDIS | 24/7",
  },
  description:
    "Wheelchair accessible taxi vans in Perth with rear ramp or hydraulic lift. Stay seated in your chair. Up to 10 passengers. PTSS and NDIS accepted. Book 24/7.",
  keywords: null,
  alternates: {
    canonical: `${SITE_URL}/services/wheelchair-accessible-taxi`,
  },
  openGraph: {
    title: "Wheelchair Taxi Perth | Ramp & Lift Vans, PTSS & NDIS | 24/7",
    description:
      "Wheelchair accessible taxi vans in Perth with rear ramp or hydraulic lift. Stay seated in your chair. Up to 10 passengers. PTSS and NDIS accepted. Book 24/7.",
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
    title: "Wheelchair Taxi Perth | Ramp & Lift Vans, PTSS & NDIS | 24/7",
    description:
      "Wheelchair accessible taxi vans in Perth with rear ramp or hydraulic lift. Stay seated in your chair. Up to 10 passengers. PTSS and NDIS accepted. Book 24/7.",
    images: [`${SITE_URL}/images/og-image.jpg`],
  },
};

const highlights = [
  {
    icon: Accessibility,
    title: "Wheelchair-Accessible Vehicle",
    desc: "2020 Toyota HiAce van set up for accessible passenger transport in Perth.",
  },
  {
    icon: CheckCircle2,
    title: "Rear Ramp or Hydraulic Lift",
    desc: "Convenient rear boarding without needing to transfer out of your chair.",
  },
  {
    icon: ShieldCheck,
    title: "Four-Point Restraints",
    desc: "Commercial four-point wheelchair tie-down system and passenger seatbelt.",
  },
  {
    icon: Users,
    title: "Up to 10 Passengers",
    desc: "Room for carers and family members, depending on wheelchair configuration.",
  },
  {
    icon: CreditCard,
    title: "PTSS Smartcard Accepted",
    desc: "WA PTSS smartcards accepted; contact us before booking to confirm trip use.",
  },
  {
    icon: FileText,
    title: "NDIS Transport Enquiries",
    desc: "We welcome NDIS-related transport enquiries and issue itemised invoices.",
  },
  {
    icon: Clock,
    title: "24/7 Booking Availability",
    desc: "Available 24/7, subject to vehicle availability and booking confirmation.",
  },
];

const vanGallery = [
  {
    src: "/images/fleet-hiace-front-wheelchair.webp",
    alt: "White 2020 Toyota HiAce wheelchair accessible maxi taxi van front three-quarter view with Perth Wheelchair Taxi Van branding",
    label: "Front Three-Quarter View",
  },
  {
    src: "/images/fleet-hiace-side-wheelchair.webp",
    alt: "White 2020 Toyota HiAce wheelchair taxi van side profile showing Perth Wheelchair Taxi Van signage",
    label: "Side Profile",
  },
  {
    src: "/images/fleet-hiace-rear-wheelchair.webp",
    alt: "White Toyota HiAce wheelchair accessible taxi van rear three-quarter view in Perth",
    label: "Rear Three-Quarter View",
  },
  {
    src: "/images/fleet-hiace-interior.webp",
    alt: "Interior passenger seating and rear wheelchair lift system inside Perth Wheelchair Taxi Van",
    label: "Interior Seating & Rear Lift",
  },
];

const boardingSteps = [
  {
    step: "1",
    text: "The driver positions the vehicle safely for boarding.",
  },
  {
    step: "2",
    text: "The rear ramp or hydraulic lift is deployed.",
  },
  {
    step: "3",
    text: "The passenger boards while remaining in their wheelchair, where the equipment and configuration permit.",
  },
  {
    step: "4",
    text: "The wheelchair is secured using the appropriate four-point restraint system.",
  },
  {
    step: "5",
    text: "The passenger's seatbelt is fastened.",
  },
  {
    step: "6",
    text: "The driver confirms everything is secure before departure.",
  },
];

const transportServices = [
  {
    icon: HeartPulse,
    title: "Medical and Hospital Transport",
    desc: "Door-to-door wheelchair transport for hospital visits, clinic appointments, specialist consultations, and ongoing treatment across Greater Perth.",
    href: "/services/medical-ndis-transport",
    cta: "Medical & NDIS Transport",
  },
  {
    icon: FileText,
    title: "NDIS-Related Transport",
    desc: "We welcome NDIS-related transport enquiries for self-managed and plan-managed participants and provide itemised tax invoices for your records.",
    href: "/services/medical-ndis-transport",
    cta: "NDIS Invoice Details",
  },
  {
    icon: Plane,
    title: "Wheelchair Airport Transfers",
    desc: "Accessible pickups and drop-offs for Perth Airport Terminals T1–T4. Tell us your luggage, passenger count, and chair details in advance.",
    href: "/services/airport-transfers",
    cta: "Airport Transfers",
  },
  {
    icon: ShoppingBag,
    title: "Shopping and Everyday Travel",
    desc: "Dependable accessible travel for shopping centres, personal errands, banking, and regular weekly outings around Perth.",
    href: "/enquire",
    cta: "Book Everyday Trip",
  },
  {
    icon: Users,
    title: "Family and Group Transport",
    desc: "Carers and family members can travel together in the same van, subject to the vehicle's actual seating configuration with a chair on board.",
    href: "/services/group-maxi-cab",
    cta: "Group Maxi Cab",
  },
  {
    icon: Sparkles,
    title: "Community Outings and Events",
    desc: "Planned wheelchair-accessible transport for social gatherings, community events, family celebrations, and group outings across Perth.",
    href: "/enquire",
    cta: "Plan Group Outing",
  },
];

const bookingSteps = [
  {
    num: "01",
    text: "Call, WhatsApp or use the booking form.",
  },
  {
    num: "02",
    text: "Tell us your wheelchair type and dimensions.",
  },
  {
    num: "03",
    text: "We confirm vehicle availability and pickup time.",
  },
  {
    num: "04",
    text: "Your driver arrives and assists with boarding and securing the wheelchair.",
  },
];

const serviceAreas = [
  { name: "Perth CBD", href: "/locations/perth-cbd" },
  { name: "Fremantle", href: "/locations/fremantle" },
  { name: "Joondalup", href: "/locations/joondalup" },
  { name: "Nedlands", href: "/locations/nedlands" },
  { name: "Scarborough", href: "/locations/scarborough" },
  { name: "Morley", href: "/locations/morley" },
  { name: "Midland", href: "/locations/midland" },
  { name: "Hillarys", href: "/locations/hillarys" },
  { name: "Stirling", href: "/locations/stirling" },
  { name: "Belmont", href: "/locations/belmont" },
  { name: "Applecross", href: "/locations/applecross" },
  { name: "Burswood", href: "/locations/burswood" },
];

const wheelchairFAQs = [
  {
    q: "Can I stay in my wheelchair during the trip?",
    a: "Yes, where the vehicle equipment and your wheelchair configuration permit, you remain seated in your own wheelchair, secured with a four-point restraint system and an occupant seatbelt.",
  },
  {
    q: "What types of wheelchairs can your taxi carry?",
    a: "Our accessible van can carry manual wheelchairs, transit wheelchairs, and suitable electric wheelchairs, depending on the chair's dimensions and total weight. Please tell us your chair details when booking so we can confirm suitability.",
  },
  {
    q: "Can you transport electric wheelchairs?",
    a: "Yes, electric wheelchairs and powerchairs can be accommodated where their length, width, height, and total weight fit the van's rear ramp or hydraulic lift configuration. Contact us with your chair dimensions before travel to confirm.",
  },
  {
    q: "Can I travel with a carer or family member?",
    a: "Yes. Carers and family members can travel alongside you in the same vehicle, subject to the seating configuration required for your wheelchair.",
  },
  {
    q: "How many passengers can travel?",
    a: "Our Toyota HiAce maxi van carries up to 10 passengers in total. Because a secured wheelchair takes up cabin space, fewer seats are available when a wheelchair is on board—tell us your group size and we will confirm what fits.",
  },
  {
    q: "Do you accept WA PTSS smartcards?",
    a: "Yes. PTSS participants use their PTSS card on the driver's approved PTSS equipment. Please contact us before booking to confirm whether PTSS can be used for your trip.",
  },
  {
    q: "Do you provide NDIS-related transport?",
    a: "We welcome NDIS-related transport enquiries for self-managed and plan-managed participants and issue itemised tax invoices with trip details. We are an independent accessible transport operator rather than an NDIS registered provider.",
  },
  {
    q: "Do you provide wheelchair-accessible airport transfers?",
    a: "Yes, we provide pre-booked wheelchair-accessible pickups and drop-offs for Perth Airport Terminals T1–T4, subject to vehicle availability and booking confirmation. Let us know your luggage and passenger numbers when enquiring.",
  },
  {
    q: "Are wheelchair taxi bookings available at night and on weekends?",
    a: "Yes, bookings are available 24/7 including evenings, early mornings, and weekends, subject to vehicle availability and booking confirmation.",
  },
  {
    q: "How do I request a fare estimate?",
    a: "Every trip is quoted upfront when you book. Call or WhatsApp +61 493 252 766 or use our online enquiry form with your pickup, destination, date, time, passenger count, and wheelchair details.",
  },
  {
    q: "How far in advance should I book?",
    a: "We recommend booking in advance—especially for medical appointments, airport transfers, and peak times—because all bookings are subject to vehicle availability and confirmation.",
  },
  {
    q: "Can you transport mobility scooters?",
    a: "Four-wheel mobility scooters may be accommodated only if their size and total weight fit within the van and rear ramp/lift configuration. Please share your scooter's length, width, height, and weight before booking so we can check compatibility.",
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
        "Wheelchair accessible Toyota HiAce taxi van in Perth WA with rear ramp or hydraulic lift, four-point restraints, WA PTSS smartcard acceptance, and NDIS-related transport enquiries.",
      provider: {
        "@type": "TaxiService",
        "@id": `${SITE_URL}/#business`,
      },
      areaServed: {
        "@type": "City",
        name: "Perth, Western Australia",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Wheelchair Accessible Taxi Services",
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
  const whatsappBookingHref = SITE_CONFIG.whatsappUrl(
    "Hi, I would like to book or check availability for a wheelchair accessible taxi in Perth."
  );

  return (
    <div className="flex flex-col w-full bg-black text-white min-h-screen overflow-x-hidden">
      <JsonLd data={serviceSchema} />

      {/* ── SECTION 1: HERO ── */}
      <section className="relative pt-28 pb-12 sm:pt-36 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-b border-zinc-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <SlideUp>
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Services", href: "/services" },
                  { label: "Wheelchair Accessible Taxi", href: "/services/wheelchair-accessible-taxi" },
                ]}
                className="mb-4"
              />
              <span className="text-xs font-black text-amber-400 uppercase tracking-[0.2em] mb-3 block">
                Perth Wheelchair Taxi Van • 24/7 Service
              </span>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[1.02] mb-5 text-white">
                Wheelchair Accessible <span className="text-amber-400">Taxi in Perth</span>
              </h1>
              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed mb-6">
                Need a reliable wheelchair taxi in Perth? Perth Wheelchair Taxi Van provides accessible transport for wheelchair users, seniors and passengers with mobility needs. Our wheelchair-accessible Toyota HiAce offers convenient rear ramp or hydraulic lift access, secure wheelchair restraints and comfortable passenger travel. Book for medical appointments, airport transfers, NDIS-related transport, shopping and everyday journeys across Perth.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-4">
                <a
                  href={SITE_CONFIG.phoneTel}
                  className="inline-flex items-center justify-center gap-2.5 bg-amber-400 hover:bg-amber-300 text-black font-black text-sm px-6 py-4 min-h-[48px] rounded-full shadow-lg transition-transform hover:scale-105"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call Now: {SITE_CONFIG.phone}</span>
                </a>
                <a
                  href={whatsappBookingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-black text-xs sm:text-sm uppercase tracking-wider px-5 py-3.5 min-h-[44px] rounded-full transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <Link
                  href="/enquire"
                  className="inline-flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-700 font-black text-xs sm:text-sm uppercase tracking-wider px-5 py-3.5 min-h-[44px] rounded-full transition-colors"
                >
                  <span>Book Online</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <p className="text-xs sm:text-sm text-zinc-400 font-medium">
                Available 24/7, subject to vehicle availability and booking confirmation.
              </p>
            </SlideUp>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[3/2] w-full rounded-2xl overflow-hidden border-2 border-zinc-800 bg-zinc-950 shadow-xl">
              <Image
                src="/images/fleet-hiace-front-wheelchair.webp"
                alt="Perth Wheelchair Taxi Van 2020 Toyota HiAce wheelchair accessible taxi van in Perth WA"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: QUICK SERVICE HIGHLIGHTS ── */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-b border-zinc-900">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="p-5 bg-zinc-950 border border-zinc-800 rounded-2xl flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400 shrink-0">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-black text-white uppercase tracking-wider mb-1">
                    {item.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── SECTION 3: OUR WHEELCHAIR-ACCESSIBLE TOYOTA HIACE ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-b border-zinc-900">
        <div className="max-w-3xl mb-8">
          <span className="text-xs font-black text-amber-400 uppercase tracking-[0.2em] mb-2 block">
            Genuine Fleet Vehicle
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight mb-4">
            Meet Our Wheelchair-Accessible Taxi Van
          </h2>
          <div className="space-y-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
            <p>
              Our operating vehicle is a <strong>2020 Toyota HiAce</strong> high-roof van configured for wheelchair-accessible passenger transport across Perth WA. Depending on your needs, rear boarding is supported by a rear ramp or hydraulic lift and a four-point wheelchair restraint system with an occupant seatbelt.
            </p>
            <p>
              With room for up to 10 passengers in total, carers, companions, and family members can travel together in the same vehicle. Fewer passenger seats are available when a wheelchair is secured on board, so let us know your group size when booking for medical visits, airport transfers, shopping, or community outings.
            </p>
          </div>
        </div>

        <VehicleGalleryLightbox photos={vanGallery} />
      </section>

      {/* ── SECTION 4: WILL YOUR WHEELCHAIR FIT? ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-b border-zinc-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
            <span className="text-xs font-black text-amber-400 uppercase tracking-[0.2em] block">
              Wheelchair Compatibility
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
              Will Your Wheelchair Fit in Our Accessible Taxi?
            </h2>
            <p>
              Every wheelchair and mobility device has a different footprint, turning radius, and combined weight. Telling us your chair details before travel helps us confirm whether the rear ramp or hydraulic lift and floor anchor layout suit your setup:
            </p>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong>Manual wheelchairs:</strong> Standard folding and rigid manual chairs are commonly accommodated when secured at four points.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong>Electric wheelchairs and powerchairs:</strong> Larger frames, headrests, elevated leg rests, and battery weight affect ramp/lift suitability, so dimensions and total weight matter.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong>Transit wheelchairs:</strong> Lightweight transit chairs can travel securely once tied down with four-point floor restraints.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong>Four-wheel mobility scooters:</strong> Can only be carried if your specific scooter&apos;s length, width, height, and weight fit our vehicle and lift/ramp configuration.</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 bg-zinc-950 border-2 border-amber-400/40 rounded-2xl space-y-4">
            <h3 className="text-lg font-black text-white uppercase tracking-tight">
              Confirm Compatibility Before You Book
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Not sure whether your wheelchair will fit? Contact us with your wheelchair&apos;s length, width and height so we can help confirm vehicle suitability before your journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={SITE_CONFIG.phoneTel}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-black font-black text-xs uppercase tracking-wider"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Call {SITE_CONFIG.phone}</span>
              </a>
              <a
                href={whatsappBookingHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-black text-xs uppercase tracking-wider"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Send Dimensions</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 5: HOW WHEELCHAIR BOARDING AND TRAVEL WORKS ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-b border-zinc-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-black text-amber-400 uppercase tracking-[0.2em] mb-2 block">
                Safe Boarding Process
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
                How Our Wheelchair-Accessible Taxi Works
              </h2>
            </div>

            <ol className="space-y-3 text-sm sm:text-base text-zinc-300">
              {boardingSteps.map((item) => (
                <li key={item.step} className="flex items-start gap-3 p-3.5 bg-zinc-950 border border-zinc-800 rounded-xl">
                  <span className="w-6 h-6 rounded-full bg-amber-400 text-black font-black text-xs flex items-center justify-center shrink-0">
                    {item.step}
                  </span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950">
              <Image
                src="/images/fleet-hiace-interior.webp"
                alt="Interior passenger seating and rear wheelchair lift inside Perth Wheelchair Taxi Van"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 5B: WHEELCHAIR TAXI VS STANDARD MAXI TAXI ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-b border-zinc-900">
        <div className="max-w-4xl">
          <span className="text-xs font-black text-amber-400 uppercase tracking-[0.2em] mb-2 block">
            Accessible Vehicle Setup
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight mb-4">
            What Makes a Wheelchair Taxi Different from a Standard Maxi Taxi?
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6">
            While both vehicles can carry groups, a wheelchair-accessible taxi is specifically configured for passengers who travel seated in their wheelchair rather than transferring into a standard seat:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 bg-zinc-950 border border-zinc-800 rounded-2xl">
              <h3 className="text-sm sm:text-base font-black text-white uppercase tracking-tight mb-1.5">
                Accessible Boarding
              </h3>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                Uses a rear ramp or hydraulic lift so eligible passengers can board while seated in their wheelchair, rather than stepping up through a standard side door.
              </p>
            </div>
            <div className="p-5 bg-zinc-950 border border-zinc-800 rounded-2xl">
              <h3 className="text-sm sm:text-base font-black text-white uppercase tracking-tight mb-1.5">
                Wheelchair Restraints
              </h3>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                Equipped with a four-point floor restraint system to secure the wheelchair inside the cabin, instead of stowing a folded chair in the boot.
              </p>
            </div>
            <div className="p-5 bg-zinc-950 border border-zinc-800 rounded-2xl">
              <h3 className="text-sm sm:text-base font-black text-white uppercase tracking-tight mb-1.5">
                Passenger Seatbelts
              </h3>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                Includes an occupant seatbelt positioned for the wheelchair user, alongside standard seatbelts for seated passengers.
              </p>
            </div>
            <div className="p-5 bg-zinc-950 border border-zinc-800 rounded-2xl">
              <h3 className="text-sm sm:text-base font-black text-white uppercase tracking-tight mb-1.5">
                Space Considerations
              </h3>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                A secured wheelchair requires dedicated floor space in the cabin, so fewer standard passenger seats are available than on a non-wheelchair 10-seater trip.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 6: OUR WHEELCHAIR TRANSPORT SERVICES ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-b border-zinc-900">
        <div className="max-w-3xl mb-8">
          <span className="text-xs font-black text-amber-400 uppercase tracking-[0.2em] mb-2 block">
            Accessible Trips Across Perth
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
            Wheelchair Transport Services Across Perth
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {transportServices.map((svc) => {
            const Icon = svc.icon;
            return (
              <div key={svc.title} className="p-6 bg-zinc-950 border border-zinc-800 rounded-2xl flex flex-col justify-between gap-4">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400 mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-black text-white uppercase tracking-tight mb-2">
                    {svc.title}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">{svc.desc}</p>
                </div>
                <Link
                  href={svc.href}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-black text-amber-400 hover:text-amber-300 uppercase tracking-wider"
                >
                  <span>{svc.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── SECTION 7: NDIS AND PTSS TRANSPORT IN PERTH ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-b border-zinc-900">
        <div className="max-w-4xl space-y-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
          <span className="text-xs font-black text-amber-400 uppercase tracking-[0.2em] block">
            Subsidies &amp; Invoicing
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
            NDIS and PTSS Wheelchair Transport in Perth
          </h2>
          <p>
            We accept WA Passenger Transport Subsidy Scheme (PTSS) smartcards. PTSS participants use their PTSS card on the driver&apos;s approved PTSS equipment—please contact us before booking to confirm whether PTSS can be used for your trip. You can read official WA Department of Transport guidelines at{" "}
            <a
              href="https://www.transport.wa.gov.au/ptss"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 underline underline-offset-4 hover:text-amber-300 inline-flex items-center gap-1"
            >
              <span>transport.wa.gov.au/ptss</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>{" "}
            or review our{" "}
            <Link href="/guides/how-to-use-ptss-wheelchair-taxi-wa" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
              step-by-step PTSS wheelchair taxi guide
            </Link>
            .
          </p>
          <p>
            We also welcome{" "}
            <Link href="/services/medical-ndis-transport" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">
              NDIS-related transport enquiries
            </Link>{" "}
            for self-managed and plan-managed participants, and supply itemised tax invoices showing trip details. Perth Wheelchair Taxi Van is an independent accessible taxi operator and is not a registered NDIS provider. When booking, please let us know your payment arrangement (cash, card, PTSS card, or NDIS invoice) so we can confirm trip details upfront.
          </p>
        </div>
      </section>

      {/* ── SECTION 8: WHEELCHAIR TAXI FARES AND BOOKING INFORMATION ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-b border-zinc-900">
        <div className="max-w-4xl space-y-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
          <span className="text-xs font-black text-amber-400 uppercase tracking-[0.2em] block">
            Upfront Trip Quotes
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
            Wheelchair Taxi Fares in Perth
          </h2>
          <p>
            To request a fare estimate before you travel, share your pickup location, destination, travel date and time, number of passengers, wheelchair or mobility equipment requirements, and any PTSS or other payment arrangements.
          </p>
          <p>
            Visit our{" "}
            <Link href="/fares" className="text-amber-400 underline underline-offset-4 hover:text-amber-300 font-semibold">
              Perth wheelchair taxi fares page
            </Link>{" "}
            for full details on how quotes work, or read our{" "}
            <Link href="/faq" className="text-amber-400 underline underline-offset-4 hover:text-amber-300 font-semibold">
              frequently asked questions
            </Link>
            .
          </p>
        </div>
      </section>

      {/* ── SECTION 9: HOW TO BOOK YOUR WHEELCHAIR TAXI ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-b border-zinc-900">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="text-xs font-black text-amber-400 uppercase tracking-[0.2em] mb-2 block">
            4 Simple Steps
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
            How to Book Your Wheelchair Taxi
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {bookingSteps.map((step) => (
            <div key={step.num} className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6">
              <span className="inline-block text-xs font-black text-black bg-amber-400 px-2.5 py-1 rounded-full mb-4">
                Step {step.num}
              </span>
              <p className="text-sm sm:text-base font-bold text-white leading-snug">{step.text}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={SITE_CONFIG.phoneTel}
            className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[44px] rounded-full bg-amber-400 hover:bg-amber-300 text-black font-black text-xs sm:text-sm uppercase tracking-wider"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <a
            href={whatsappBookingHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[44px] rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-black text-xs sm:text-sm uppercase tracking-wider"
          >
            <WhatsAppIcon className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp Us</span>
          </a>
          <Link
            href="/enquire"
            className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[44px] rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-black text-xs sm:text-sm uppercase tracking-wider"
          >
            <Calendar className="w-4 h-4 text-amber-400" aria-hidden="true" />
            <span>Book Online</span>
          </Link>
        </div>
      </section>

      {/* ── SECTION 10: PERTH SERVICE AREAS ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-b border-zinc-900">
        <div className="max-w-4xl space-y-4">
          <span className="text-xs font-black text-amber-400 uppercase tracking-[0.2em] block">
            Greater Perth Coverage
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
            Wheelchair Taxi Services Across Perth
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Perth Wheelchair Taxi Van provides pre-booked and on-request wheelchair-accessible transport across Greater Perth, subject to vehicle availability and booking confirmation. Popular hubs include{" "}
            <Link href="/locations/perth-cbd" className="text-amber-400 underline underline-offset-4">Perth CBD</Link>,{" "}
            <Link href="/locations/fremantle" className="text-amber-400 underline underline-offset-4">Fremantle</Link>,{" "}
            <Link href="/locations/joondalup" className="text-amber-400 underline underline-offset-4">Joondalup</Link>,{" "}
            <Link href="/locations/nedlands" className="text-amber-400 underline underline-offset-4">Nedlands</Link>,{" "}
            <Link href="/locations/scarborough" className="text-amber-400 underline underline-offset-4">Scarborough</Link>, and{" "}
            <Link href="/locations/morley" className="text-amber-400 underline underline-offset-4">Morley</Link>, as well as{" "}
            <Link href="/services/airport-transfers" className="text-amber-400 underline underline-offset-4">Perth Airport</Link>.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 pt-2">
            {serviceAreas.map((area) => (
              <Link
                key={area.href}
                href={area.href}
                className="p-3.5 bg-zinc-950 border border-zinc-800 hover:border-amber-400 rounded-xl text-xs sm:text-sm font-bold text-zinc-200 hover:text-amber-400 flex items-center gap-2 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                <span>{area.name}</span>
              </Link>
            ))}
          </div>

          <div className="pt-2">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-black text-amber-400 hover:text-amber-300 uppercase tracking-wider"
            >
              <span>View all Perth wheelchair &amp; maxi taxi services</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── SECTION 11: WHY CHOOSE PERTH WHEELCHAIR TAXI VAN ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-b border-zinc-900">
        <div className="max-w-4xl">
          <span className="text-xs font-black text-amber-400 uppercase tracking-[0.2em] mb-2 block">
            Dedicated Accessible Transport
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight mb-6">
            Why Choose Perth Wheelchair Taxi Van?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base text-zinc-300">
            {[
              "Dedicated wheelchair-accessible Toyota HiAce transport",
              "Direct phone and WhatsApp booking with +61 493 252 766",
              "Rear ramp or hydraulic lift with four-point wheelchair restraints",
              "WA PTSS smartcard acceptance (confirm trip eligibility when booking)",
              "NDIS-related transport enquiries and itemised tax invoices",
              "Medical, hospital, Perth Airport, and everyday journeys 24/7",
            ].map((strength) => (
              <div key={strength} className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{strength}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 12: FREQUENTLY ASKED QUESTIONS ── */}
      <FAQAccordion
        items={wheelchairFAQs}
        title="Frequently Asked Questions About Wheelchair Taxis in Perth"
        badge="Wheelchair Taxi FAQs"
      />

      {/* ── SECTION 13: FINAL BOOKING CTA ── */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
        <div className="p-6 sm:p-10 bg-zinc-950 border-2 border-amber-400/50 rounded-3xl text-center space-y-5">
          <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
            Book Your Wheelchair Taxi in Perth
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl mx-auto">
            Need accessible transport in Perth? Contact Perth Wheelchair Taxi Van to discuss your journey, wheelchair requirements and pickup arrangements. Call or WhatsApp us to check availability and arrange your booking.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href={SITE_CONFIG.phoneTel}
              className="inline-flex items-center justify-center gap-2.5 bg-amber-400 hover:bg-amber-300 text-black font-black text-sm px-7 py-4 min-h-[48px] rounded-full transition-transform hover:scale-105"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call {SITE_CONFIG.phone}</span>
            </a>
            <a
              href={whatsappBookingHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-black text-xs sm:text-sm uppercase tracking-wider px-6 py-3.5 min-h-[44px] rounded-full"
            >
              <WhatsAppIcon className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Booking</span>
            </a>
            <Link
              href="/enquire"
              className="inline-flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-black text-xs sm:text-sm uppercase tracking-wider px-6 py-3.5 min-h-[44px] rounded-full"
            >
              <span>Online Booking Form</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400">
            Available 24/7, subject to vehicle availability and booking confirmation.
          </p>
        </div>
      </section>

      {/* ── Related Services ── */}
      <RelatedServices currentSlug="wheelchair-accessible-taxi" theme="dark" />
    </div>
  );
}
