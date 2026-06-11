import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Calendar, Navigation } from "lucide-react";
import heroPatriarch from "@/assets/hero-patriarch.jpg";
import heroVideo from "@/assets/hero-video.mp4.asset.json";
import heritageCraft from "@/assets/heritage-craft.jpg.asset.json";
import groomIvory from "@/assets/groom-ivory-v2.jpg.asset.json";
import blackTie from "@/assets/black-tie-v2.jpg.asset.json";
import cufflinks from "@/assets/cufflinks-v2.jpg.asset.json";
import atelier from "@/assets/atelier.jpg";
import { WelcomeIntro } from "@/components/WelcomeIntro";
import patronAnurag from "@/assets/patron-anurag.jpg.asset.json";
import patronOmBirla1 from "@/assets/patron-ombirla1.jpg.asset.json";
import patronOmBirla2 from "@/assets/patron-ombirla2.jpg.asset.json";
import patronAtelier from "@/assets/patron-atelier.jpg.asset.json";

const MEETING_URL = "https://calendly.com/bluthra88/30min?month=2026-06";
const PHONE = "+91 90799 12352";
const PHONE_TEL = "+919079912352";
const EMAIL = "bluthra88@gmail.com";
const ADDRESS_LINES = ["Spannick Designers", "Rajapark, Adarsh Nagar", "Jaipur, Rajasthan 302004"];
// Universal deep link — opens Google Maps natively on iOS/Android and on web.
// Any rideshare app (Uber, Ola, Rapido) can route from a Google Maps share.
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Spannick+Designers+Rajapark+Jaipur";
const UBER_URL =
  "https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff%5Bformatted_address%5D=Spannick%20Designers%2C%20Rajapark%2C%20Jaipur";
const OLA_URL = "https://book.olacabs.com/?landing_page=bookcab";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Spannick Designers — Bespoke Tailoring House, Jaipur · Est. 1994" },
      {
        name: "description",
        content:
          "Bespoke tailoring from Jaipur since 1994. Two-piece suits from ₹10,000. Trusted by ministers, industrialists and royal households. By appointment only.",
      },
      { property: "og:title", content: "Spannick Designers — Bespoke Tailoring House" },
      {
        property: "og:description",
        content:
          "Bespoke tailoring from Jaipur since 1994. Dressing India's most distinguished gentlemen.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Spannick Designers — Bespoke Tailoring House" },
      {
        name: "twitter:description",
        content: "Bespoke tailoring from Jaipur since 1994. By appointment only.",
      },
      { name: "theme-color", content: "#1a1d2a" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preload", as: "video", href: heroVideo.url },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ClothingStore",
          name: "Spannick Designers",
          alternateName: "Spannick by Luthras",
          description:
            "Bespoke tailoring house in Jaipur. Established 1994. By appointment only.",
          foundingDate: "1994",
          telephone: PHONE_TEL,
          email: EMAIL,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Rajapark, Adarsh Nagar",
            addressLocality: "Jaipur",
            postalCode: "302004",
            addressRegion: "Rajasthan",
            addressCountry: "IN",
          },
          priceRange: "₹₹₹",
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="bg-paper text-charcoal font-sans overflow-x-hidden">
      <WelcomeIntro />
      {/* Texture atmosphere */}
      <div className="fixed inset-0 texture-overlay z-50 pointer-events-none" />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 px-4 sm:px-8 py-3 sm:py-5 text-paper bg-midnight/40 backdrop-blur-xl border-b border-paper/10">
        <div className="flex justify-between items-center gap-3">
          <div className="text-[9px] sm:text-[10px] kerning-loose font-medium uppercase shrink-0">
            <span className="hidden sm:inline">Est. 1994 · </span>Jaipur
          </div>
          <div className="absolute left-1/2 -translate-x-1/2">
            <span className="font-serif text-lg sm:text-2xl tracking-tight">SPANNICK</span>
          </div>
          <div className="flex gap-3 sm:gap-6 items-center shrink-0">
            <a href="#house" className="hidden md:inline text-[10px] kerning-loose uppercase hover:text-gold transition-colors">
              The House
            </a>
            <a
              href={MEETING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 bg-gold text-midnight text-[9px] sm:text-[10px] kerning-loose uppercase font-medium hover:bg-paper transition-colors duration-500"
            >
              <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5" strokeWidth={1.5} />
              <span>Schedule Meeting</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-[100svh] flex flex-col justify-center items-center overflow-hidden bg-midnight">
        <div className="absolute inset-0 opacity-70 animate-reveal-fade">
          <video
            src={heroVideo.url}
            poster={heroPatriarch}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-midnight/50 via-midnight/20 to-midnight/85" />
        </div>

        <div className="relative z-10 text-center px-5 animate-reveal-up max-w-3xl">
          <h2 className="text-gold text-[9px] sm:text-[10px] kerning-loose uppercase mb-4 sm:mb-6">
            The Tailor to the Republic · Est. 1994
          </h2>
          <h1 className="font-serif text-[40px] leading-[1.02] sm:text-6xl md:text-8xl text-paper mb-5 sm:mb-7">
            Spannick <span className="italic font-normal">by</span> Luthras
          </h1>
          <p className="text-paper/80 text-sm sm:text-base max-w-xl mx-auto mb-8 sm:mb-10 leading-relaxed">
            Bespoke suits stitched in Jaipur for ministers, industrialists and royal households.
            Two-piece commissions from <span className="text-gold">₹10,000</span>.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center">
            <a
              href={MEETING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 bg-gold text-midnight px-6 sm:px-8 py-4 text-[10px] sm:text-[11px] kerning-loose uppercase font-medium hover:bg-paper transition-colors duration-500"
            >
              <Calendar className="w-4 h-4" strokeWidth={1.5} />
              Schedule Your Meeting
            </a>
            <a
              href="#journey"
              className="inline-flex items-center justify-center gap-2 border border-paper/30 text-paper px-6 sm:px-8 py-4 text-[10px] sm:text-[11px] kerning-loose uppercase backdrop-blur-md hover:bg-paper/10 transition-colors duration-500"
            >
              See How It Works
            </a>
          </div>
          <p className="text-paper/55 text-[10px] kerning-loose uppercase mt-6">
            Free consultation · Limited slots · Reply within the day
          </p>
        </div>

        <div className="absolute bottom-4 right-4 sm:bottom-12 sm:right-12 text-right z-10 hidden sm:block">
          <p className="text-[9px] sm:text-[10px] text-gold/70 uppercase kerning-loose mb-1">Chapter I</p>
          <p className="text-paper/80 font-serif italic text-xs sm:text-base">The Arrival</p>
        </div>
      </section>

      {/* Trust strip — right under the fold for high buyer intent */}
      <section className="bg-midnight border-t border-paper/10 py-5 sm:py-6">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-10 gap-y-2 text-paper/70 text-[10px] sm:text-[11px] kerning-loose uppercase">
          <span>30+ Years of Craft</span>
          <span className="text-gold">·</span>
          <span>3,400+ Bespoke Wardrobes</span>
          <span className="text-gold">·</span>
          <span>Trusted by Union Ministers</span>
          <span className="text-gold">·</span>
          <span>100% Made in Jaipur</span>
        </div>
      </section>

      {/* The House — Editorial Composition */}
      <section id="house" className="py-20 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-12 gap-6 sm:gap-8 items-end mb-20 sm:mb-32">
          <div className="col-span-12 lg:col-span-5">
            <h3 className="text-[10px] kerning-loose text-gold uppercase mb-6 sm:mb-8">
              The Anatomy of Influence
            </h3>
            <p className="font-serif text-[28px] leading-[1.15] sm:text-3xl md:text-5xl sm:leading-tight mb-8 sm:mb-12 text-balance">
              Where heritage meets{" "}
              <span className="italic underline decoration-gold/40 underline-offset-8">
                unrivalled authority
              </span>
              .
            </p>
            <p className="text-charcoal/70 leading-relaxed max-w-md mb-8 sm:mb-10 text-pretty text-sm sm:text-base">
              Our Jaipur-rooted craftsmanship is not about the stitch alone. It is about the
              presence required for the boardroom, the parliament, and the altar — earned, never
              announced.
            </p>
            <a
              href="#journey"
              className="inline-block text-[10px] kerning-loose uppercase border-b border-gold pb-2 hover:text-gold transition-colors"
            >
              How a Spannick Suit is Made
            </a>
          </div>

          <div className="col-span-12 lg:col-span-7 relative mt-10 lg:mt-0">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <img
                src={heritageCraft.url}
                alt="Master tailor hand-finishing a charcoal pinstripe lapel"
                loading="lazy"
                width={1280}
                height={1600}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 left-4 right-4 sm:-bottom-8 sm:-left-8 sm:right-auto bg-midnight p-5 sm:p-8 text-paper sm:max-w-xs shadow-2xl">
              <p className="text-[10px] kerning-loose text-gold uppercase mb-2">Signature</p>
              <p className="font-serif text-base sm:text-lg leading-snug">
                The 'Luthra' Hand-Roll Lapel
              </p>
            </div>
          </div>
        </div>

        {/* Three pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-16 pt-16 sm:py-24 border-t border-stone-line">
          {[
            {
              num: "01. Private Suite",
              title: "At Our Atelier, Always",
              body:
                "Every Spannick gentleman is received personally at our Rajapark flagship in Jaipur. Our Master Cutter does not travel — the craft, the cloth library, and the fittings remain here.",
            },
            {
              num: "02. Heritage Cloth",
              title: "The Exclusive Archive",
              body:
                "Access a private library of Vicuña, Holland & Sherry super 180s, rare silks, and hand-loomed textiles curated over decades.",
            },
            {
              num: "03. Distinction",
              title: "The Gentry Portfolio",
              body:
                "Three generations of industrial families, statesmen, and royal households have entrusted us with their wardrobe.",
            },
          ].map((p) => (
            <div key={p.num} className="space-y-4">
              <p className="text-[10px] kerning-loose text-gold uppercase">{p.num}</p>
              <h4 className="font-serif text-2xl">{p.title}</h4>
              <p className="text-sm text-charcoal/65 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works — clear 4-step process */}
      <section id="journey" className="bg-paper py-20 sm:py-32 px-5 sm:px-8 border-t border-stone-line">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-20">
            <p className="text-[10px] kerning-loose text-gold uppercase mb-4">How It Works</p>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl mb-5 leading-[1.05]">
              Your Spannick suit, <span className="italic">in four steps</span>.
            </h2>
            <p className="text-charcoal/65 text-sm sm:text-base max-w-xl mx-auto">
              From the first call to the suit hanging in your wardrobe — designed to be simple,
              even if you cannot visit us in person.
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-4 gap-px bg-stone-line border border-stone-line">
            {[
              {
                n: "01",
                t: "Schedule a Meeting Online",
                b: "Pick a time on our calendar. We confirm within the hour. No payment to talk.",
                cta: { label: "Book a Slot", href: MEETING_URL, external: true },
              },
              {
                n: "02",
                t: "Fabric & Style Consultation",
                b: "On the call (or in person), we discuss your occasion, choose the cloth from our archive, and lock the design.",
              },
              {
                n: "03",
                t: "Send Your Measurements",
                b: "Visit our Jaipur atelier, or follow our remote measurement guide. We confirm the fit before cutting.",
              },
              {
                n: "04",
                t: "Stitched & Delivered",
                b: "Hand-stitched by our master cutters and delivered to your address — anywhere in India or abroad.",
              },
            ].map((s) => (
              <li
                key={s.n}
                className="bg-paper p-7 sm:p-10 flex flex-col"
              >
                <div className="flex items-baseline gap-3 mb-5 sm:mb-8">
                  <span className="font-serif text-3xl sm:text-4xl text-gold">{s.n}</span>
                  <span className="h-px flex-1 bg-stone-line" />
                </div>
                <h3 className="font-serif text-xl sm:text-2xl mb-3 leading-tight">{s.t}</h3>
                <p className="text-sm text-charcoal/65 leading-relaxed flex-1">{s.b}</p>
                {s.cta && (
                  <a
                    href={s.cta.href}
                    target={s.cta.external ? "_blank" : undefined}
                    rel={s.cta.external ? "noopener noreferrer" : undefined}
                    className="mt-6 inline-flex items-center gap-2 text-[10px] kerning-loose uppercase text-midnight border-b border-gold pb-1 self-start hover:text-gold transition-colors"
                  >
                    <Calendar className="w-3 h-3" strokeWidth={1.5} />
                    {s.cta.label}
                  </a>
                )}
              </li>
            ))}
          </ol>

          <div className="mt-10 sm:mt-14 text-center">
            <a
              href={MEETING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-midnight text-paper px-8 py-4 text-[10px] sm:text-[11px] kerning-loose uppercase hover:bg-gold hover:text-midnight transition-colors duration-500"
            >
              <Calendar className="w-4 h-4" strokeWidth={1.5} />
              Begin Step 01 — Schedule Now
            </a>
          </div>
        </div>
      </section>

      {/* Clientele prestige strip */}
      <section className="py-12 border-y border-stone-line bg-paper">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-wrap justify-center gap-x-8 sm:gap-x-12 gap-y-3 sm:gap-y-4">
          {[
            "Industrial Houses",
            "State Dignitaries",
            "Royal Households of Rajasthan",
            "NRI Patrons",
            "Counsel & Bench",
          ].map((c) => (
            <span
              key={c}
              className="text-[10px] kerning-loose uppercase text-charcoal/45 font-medium"
            >
              {c}
            </span>
          ))}
        </div>
      </section>

      {/* Distinguished Patrons */}
      <section className="bg-paper py-20 sm:py-32 px-5 sm:px-8 border-b border-stone-line">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-20 gap-6">
            <div>
              <p className="text-[10px] kerning-loose text-gold uppercase mb-4">
                By Appointment to the Distinguished
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl leading-tight">
                Dressing the <span className="italic">Republic's</span>
                <br />
                most discerning gentlemen.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-charcoal/60 max-w-xs leading-relaxed">
              Out of respect for our patrons, names are referenced only as a matter of public
              record. Privacy is the foundation of our house.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">
            {[
              {
                img: patronAnurag.url,
                name: "Shri Anurag Thakur",
                role: "Union Minister · Government of India",
                note: "Fitted at the Jaipur atelier",
              },
              {
                img: patronOmBirla1.url,
                name: "Shri Om Birla",
                role: "Hon'ble Speaker · Lok Sabha",
                note: "Private consultation, New Delhi",
              },
              {
                img: patronOmBirla2.url,
                name: "A State Dignitary",
                role: "In conversation with the House",
                note: "Civil Lines residence",
              },
              {
                img: patronAtelier.url,
                name: "The Atelier",
                role: "Final fitting · Bandhgala in Midnight Wool",
                note: "Spannick House, Jaipur",
              },
            ].map((p, i) => (
              <figure key={p.name} className={i % 2 === 1 ? "md:translate-y-12" : ""}>
                <div className="relative w-full aspect-[4/5] overflow-hidden bg-midnight">
                  <img
                    src={p.img}
                    alt={`${p.name} — ${p.role}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[1500ms] hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight/30 via-transparent to-transparent pointer-events-none" />
                </div>
                <figcaption className="mt-5 flex items-start justify-between gap-4 sm:gap-6 border-t border-stone-line pt-4">
                  <div className="min-w-0">
                    <p className="font-serif text-base sm:text-xl">{p.name}</p>
                    <p className="text-[10px] sm:text-xs kerning-loose text-charcoal/60 uppercase mt-1">
                      {p.role}
                    </p>
                  </div>
                  <p className="text-[9px] sm:text-[10px] kerning-loose text-gold uppercase text-right shrink-0 mt-1">
                    {p.note}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-16 sm:mt-24 pt-10 border-t border-stone-line grid grid-cols-2 md:flex md:flex-wrap md:justify-center gap-x-6 sm:gap-x-16 gap-y-6 text-center">
            {[
              ["1994", "Founded · Jaipur"],
              ["07", "Master Cutters"],
              ["3,400+", "Wardrobes Composed"],
              ["30+", "Years of Craft"],
            ].map(([num, label]) => (
              <div key={label as string} className="md:min-w-[140px]">
                <p className="font-serif text-2xl sm:text-4xl text-midnight">{num}</p>
                <p className="text-[9px] sm:text-[10px] kerning-loose text-charcoal/55 uppercase mt-2">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Press strip */}
      <section className="bg-midnight py-14 sm:py-16 px-5 sm:px-8 border-y border-paper/10">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-[10px] kerning-loose text-gold uppercase mb-6 sm:mb-8">
            As Documented In
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-6 sm:gap-x-16 gap-y-4 font-serif text-paper/70 text-base sm:text-2xl italic">
            <span>Vogue India</span>
            <span className="text-paper/20">·</span>
            <span>GQ</span>
            <span className="text-paper/20">·</span>
            <span>The Voice of Fashion</span>
            <span className="text-paper/20 hidden sm:inline">·</span>
            <span>Architectural Digest</span>
            <span className="text-paper/20">·</span>
            <span>Harper's Bazaar</span>
          </div>
        </div>
      </section>

      {/* Groom's Registry */}
      <section className="bg-midnight py-20 sm:py-32 overflow-hidden">
        <div className="px-5 sm:px-8 mb-12 sm:mb-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 sm:gap-6 max-w-7xl mx-auto">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-6xl text-paper">
            The <span className="italic">Groom's</span> Registry
          </h2>
          <p className="text-[10px] kerning-loose text-gold uppercase max-w-xs md:text-right">
            The standard for high-society weddings and royal galas.
          </p>
        </div>

        <div className="flex gap-5 sm:gap-8 px-5 sm:px-8 overflow-x-auto pb-12 snap-x scroll-px-5 sm:scroll-px-8">
          {[
            { img: groomIvory, label: "Ivory Silk Sherwani", title: "The Raj Palace Wedding", offset: false },
            { img: blackTie, label: "Black Tie Authority", title: "Evening of the Industrialists", offset: true },
            { img: cufflinks, label: "Emerald & Antique Gold", title: "The Curator's Detail", offset: false },
          ].map((g) => (
            <figure
              key={g.title}
              className={`min-w-[260px] sm:min-w-[340px] md:min-w-[420px] snap-center ${g.offset ? "md:translate-y-12" : ""}`}
            >
              <div className="w-full aspect-[2/3] overflow-hidden">
                <img
                  src={g.img.url}
                  alt={g.title}
                  loading="lazy"
                  width={800}
                  height={1200}
                  className="w-full h-full object-cover transition-transform duration-[1200ms] hover:scale-105"
                />
              </div>
              <figcaption className="mt-4">
                <p className="text-[10px] kerning-loose text-gold uppercase mb-1">{g.label}</p>
                <p className="font-serif text-paper text-base sm:text-lg">{g.title}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 sm:py-32 px-5 sm:px-8 bg-paper">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gold font-serif text-5xl leading-none mb-6 sm:mb-8">&ldquo;</p>
          <blockquote className="font-serif italic text-xl sm:text-2xl md:text-4xl leading-snug text-charcoal text-balance mb-10 sm:mb-12">
            Three generations of my family have been dressed at Spannick. They do not sell suits.
            They confer presence.
          </blockquote>
          <p className="text-[10px] kerning-loose text-charcoal/50 uppercase">
            — A Patron, Industrial House of Mumbai
          </p>
        </div>
      </section>

      {/* Wedding & NRI dual panel */}
      <section className="grid grid-cols-1 md:grid-cols-2 border-t border-stone-line">
        <div className="relative flex flex-col justify-end p-6 sm:p-12 min-h-[55vh] sm:min-h-[60vh] overflow-hidden">
          <img
            src={groomIvory.url}
            alt=""
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover -z-10 opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-midnight/30 to-transparent -z-10" />
          <div className="bg-paper p-6 sm:p-8 max-w-sm">
            <p className="text-[10px] kerning-loose text-gold uppercase mb-3">For The Occasion</p>
            <h3 className="font-serif text-2xl sm:text-3xl mb-4">Wedding Atelier</h3>
            <p className="text-sm text-charcoal/70 mb-6 leading-relaxed">
              Heritage sherwanis, achkans, bandhgalas and dinner jackets — composed for the
              landmark moments of distinguished families.
            </p>
            <a
              href={MEETING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] kerning-loose uppercase border-b border-gold pb-1"
            >
              Begin Your Wedding Journey
            </a>
          </div>
        </div>

        <div className="relative flex flex-col justify-end p-6 sm:p-12 min-h-[55vh] sm:min-h-[60vh] overflow-hidden border-t md:border-t-0 md:border-l border-stone-line">
          <img
            src={atelier}
            alt=""
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover -z-10 opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-midnight/30 to-transparent -z-10" />
          <div className="bg-paper p-6 sm:p-8 max-w-sm">
            <p className="text-[10px] kerning-loose text-gold uppercase mb-3">Across Continents</p>
            <h3 className="font-serif text-2xl sm:text-3xl mb-4">NRI Concierge</h3>
            <p className="text-sm text-charcoal/70 mb-6 leading-relaxed">
              Virtual consultation, remote measurement guide, worldwide delivery — handled
              personally by our private office.
            </p>
            <a
              href={MEETING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] kerning-loose uppercase border-b border-gold pb-1"
            >
              Initiate Private Request
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-paper py-20 sm:py-32 px-5 sm:px-8 border-t border-stone-line">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-[10px] kerning-loose text-gold uppercase mb-4">
              Questions of the Considered Gentleman
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl">
              Before your <span className="italic">first</span> appointment.
            </h2>
          </div>
          <div className="divide-y divide-stone-line border-t border-b border-stone-line">
            {[
              {
                q: "How does the bespoke commission begin?",
                a: "Schedule a meeting online — we confirm within the hour. The first conversation discusses occasion, lifestyle, and intent. No payment is taken to talk.",
              },
              {
                q: "What is the investment for a Spannick commission?",
                a: "A bespoke two-piece suit begins at ₹10,000. Sherwanis, three-piece commissions, and ceremonial wear are quoted on consultation, scaled to cloth selection, embellishment, and complexity.",
              },
              {
                q: "How long is the typical commission?",
                a: "Six to ten weeks from first measurement to delivery, including two fittings. Wedding wardrobes are accepted with a minimum of twelve weeks' notice.",
              },
              {
                q: "Do I need to travel to Jaipur?",
                a: "Preferred, but not required. NRI and out-of-state patrons can complete fabric selection and styling on a video call, follow our guided remote measurement, and have the finished commission delivered to their address.",
              },
              {
                q: "Is my appointment confidential?",
                a: "Absolutely. Discretion is the founding principle of the house. No client is photographed, named, or referenced without express written consent.",
              },
              {
                q: "What is the payment & refund policy?",
                a: "Every commission is custom-cut for a single individual, so we collect 100% advance and do not offer refunds. Please see our Terms & Returns section below for the full policy.",
              },
            ].map((item) => (
              <details key={item.q} className="group py-5 sm:py-8 cursor-pointer">
                <summary className="flex justify-between items-start gap-4 sm:gap-6 list-none">
                  <span className="font-serif text-base sm:text-2xl text-midnight pr-2 sm:pr-4">
                    {item.q}
                  </span>
                  <span className="text-gold text-2xl font-serif leading-none transition-transform group-open:rotate-45 shrink-0">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm sm:text-base text-charcoal/70 leading-relaxed max-w-3xl">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Visit the Atelier */}
      <section className="bg-midnight text-paper py-20 sm:py-32 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-20 items-center">
          <div>
            <p className="text-[10px] kerning-loose text-gold uppercase mb-6">The Flagship</p>
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl mb-6 sm:mb-8 leading-tight">
              Visit us at the <span className="italic">Spannick</span> house, Rajapark.
            </h2>
            <p className="text-paper/70 leading-relaxed mb-8 sm:mb-10 max-w-md text-sm sm:text-base">
              Our flagship in Rajapark, Jaipur. Cloth libraries, private fitting suites, and a tea
              service from our patron's preferred estates. Visits are received strictly by prior
              appointment.
            </p>

            {/* Contact card */}
            <div className="border border-paper/15 p-6 sm:p-7 mb-6 space-y-5">
              <div className="flex items-start gap-4">
                <MapPin className="w-4 h-4 text-gold mt-1 shrink-0" strokeWidth={1.5} />
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] kerning-loose text-gold uppercase mb-1">Address</p>
                  <p className="font-serif text-sm sm:text-base leading-snug">
                    {ADDRESS_LINES.map((l) => (
                      <span key={l} className="block">{l}</span>
                    ))}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-4 h-4 text-gold mt-1 shrink-0" strokeWidth={1.5} />
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] kerning-loose text-gold uppercase mb-1">Call</p>
                  <a href={`tel:${PHONE_TEL}`} className="font-serif text-sm sm:text-base hover:text-gold transition-colors">
                    {PHONE}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-4 h-4 text-gold mt-1 shrink-0" strokeWidth={1.5} />
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] kerning-loose text-gold uppercase mb-1">Write</p>
                  <a href={`mailto:${EMAIL}`} className="font-serif text-sm sm:text-base break-all hover:text-gold transition-colors">
                    {EMAIL}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Calendar className="w-4 h-4 text-gold mt-1 shrink-0" strokeWidth={1.5} />
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] kerning-loose text-gold uppercase mb-1">Hours</p>
                  <p className="font-serif text-sm sm:text-base leading-snug">
                    Tue – Sat · 11:00 – 19:00 <span className="text-paper/50 italic">by appointment</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Directions buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 mb-6">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-gold text-midnight px-3 py-3 text-[10px] kerning-loose uppercase hover:bg-paper transition-colors col-span-2 sm:col-span-1"
              >
                <Navigation className="w-3.5 h-3.5" strokeWidth={1.5} />
                Open in Maps
              </a>
              <a
                href={UBER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center px-3 py-3 border border-paper/25 text-[10px] kerning-loose uppercase hover:bg-paper/10 transition-colors"
              >
                Book Uber
              </a>
              <a
                href={OLA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center px-3 py-3 border border-paper/25 text-[10px] kerning-loose uppercase hover:bg-paper/10 transition-colors"
              >
                Book Ola
              </a>
            </div>

            <a
              href={MEETING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-b border-gold pb-2 text-[10px] kerning-loose uppercase hover:text-gold transition-colors"
            >
              <Calendar className="w-3 h-3" strokeWidth={1.5} />
              Reserve a Private Visit
            </a>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden order-first md:order-last">
            <img
              src={patronAtelier.url}
              alt="Inside the Spannick atelier — Jaipur"
              loading="lazy"
              className="w-full h-full object-cover grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end text-paper">
              <p className="font-serif italic text-sm sm:text-base">
                "The room remembers every gentleman it has dressed."
              </p>
              <p className="text-[9px] kerning-loose uppercase text-gold whitespace-nowrap">
                Est. 1994
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA — Privé Invitation */}
      <section id="appointment" className="py-20 sm:py-40 bg-paper text-center relative">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="inline-block p-3 sm:p-4 mb-8 sm:mb-12 border border-gold/30 relative">
            <span className="absolute -top-1 -left-1 w-2 h-2 bg-gold" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-gold" />
            <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-gold" />
            <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-gold" />
            <p className="text-[10px] kerning-loose text-gold uppercase">Privé Access</p>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl mb-6 sm:mb-10 text-balance leading-[1.05]">
            Your Bespoke <br />
            Legacy Begins.
          </h2>
          <p className="text-charcoal/65 max-w-xl mx-auto mb-10 sm:mb-12 leading-relaxed text-sm sm:text-base">
            All appointments are conducted by invitation. Schedule online — our concierge confirms
            within the hour.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 justify-center">
            <a
              href={MEETING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-midnight text-paper px-8 sm:px-12 py-4 sm:py-5 text-[10px] kerning-loose uppercase hover:bg-gold hover:text-midnight transition-colors duration-500"
            >
              <Calendar className="w-4 h-4" strokeWidth={1.5} />
              Schedule Your Meeting
            </a>
            <a
              href={`tel:${PHONE_TEL}`}
              className="inline-flex items-center justify-center gap-2 border border-midnight/15 px-8 sm:px-12 py-4 sm:py-5 text-[10px] kerning-loose uppercase hover:bg-secondary transition-colors duration-500"
            >
              <Phone className="w-4 h-4" strokeWidth={1.5} />
              Call {PHONE}
            </a>
          </div>
        </div>
      </section>

      {/* Terms & Returns */}
      <section id="terms" className="bg-secondary py-16 sm:py-24 px-5 sm:px-8 border-t border-stone-line">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-[10px] kerning-loose text-gold uppercase mb-3">Terms & Returns</p>
            <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl leading-tight">
              The Conditions of <span className="italic">Bespoke</span>.
            </h2>
            <p className="text-charcoal/65 text-sm sm:text-base mt-4 max-w-2xl mx-auto">
              Every commission is custom-cut for a single individual. Please review before
              scheduling — we want every patron to commission with full clarity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-stone-line border border-stone-line">
            {[
              {
                t: "100% Advance Payment",
                b: "All commissions require full payment at the time of confirmation. Cutting begins only on cleared advance. We accept UPI, bank transfer, and credit card.",
              },
              {
                t: "No Refunds — Strictly",
                b: "Because each suit is custom-stitched to a single gentleman's measurements, body, and chosen cloth, the order cannot be resold or restocked. Once cutting begins, the commission is non-refundable in part or in full.",
              },
              {
                t: "Alterations — Complimentary",
                b: "Fit-related alterations within the first 30 days of delivery are complimentary at our Jaipur atelier. Shipping is arranged at patron's cost for remote alterations.",
              },
              {
                t: "Cancellation Window",
                b: "Cancellation is accepted only before cutting begins (typically within 24 hours of cloth confirmation). After cutting, the advance is non-refundable.",
              },
              {
                t: "Delivery & Shipping",
                b: "Delivery anywhere in India is included. International delivery is quoted at cost. Risk passes on dispatch from our atelier; insurance is recommended for international shipments.",
              },
              {
                t: "Confidentiality & Privacy",
                b: "Your measurements, preferences, and presence at the house are held in strict confidence. No client is photographed, named, or referenced without express written consent.",
              },
            ].map((item) => (
              <div key={item.t} className="bg-paper p-6 sm:p-8">
                <p className="text-[10px] kerning-loose text-gold uppercase mb-3">House Policy</p>
                <h3 className="font-serif text-lg sm:text-xl mb-3 leading-snug">{item.t}</h3>
                <p className="text-sm text-charcoal/65 leading-relaxed">{item.b}</p>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-charcoal/55 text-center mt-8 sm:mt-10 max-w-2xl mx-auto leading-relaxed">
            By scheduling a meeting and confirming a commission, you acknowledge and accept these
            terms. For clarifications, write to <a href={`mailto:${EMAIL}`} className="underline decoration-gold/40 underline-offset-4">{EMAIL}</a> or call <a href={`tel:${PHONE_TEL}`} className="underline decoration-gold/40 underline-offset-4">{PHONE}</a>.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-midnight text-paper py-14 sm:py-20 px-5 sm:px-8 border-t border-paper/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 sm:gap-12">
          <div className="md:col-span-1">
            <p className="font-serif text-2xl">SPANNICK</p>
            <p className="text-[10px] kerning-loose text-gold uppercase mt-2">
              Designers · By Luthras
            </p>
            <p className="text-xs text-paper/60 mt-6 max-w-xs leading-relaxed">
              By appointment only. Specialists in bespoke tailoring for India's most distinguished
              gentlemen since 1994.
            </p>
          </div>
          <div>
            <p className="text-[10px] kerning-loose text-gold uppercase mb-4">Flagship</p>
            <p className="text-xs text-paper/70 leading-relaxed">
              {ADDRESS_LINES.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-3 text-[10px] kerning-loose uppercase text-gold hover:text-paper transition-colors"
            >
              <Navigation className="w-3 h-3" strokeWidth={1.5} />
              Get Directions
            </a>
          </div>
          <div>
            <p className="text-[10px] kerning-loose text-gold uppercase mb-4">Concierge</p>
            <a href={`mailto:${EMAIL}`} className="block text-xs text-paper/70 hover:text-gold transition-colors break-all">{EMAIL}</a>
            <a href={`tel:${PHONE_TEL}`} className="block text-xs text-paper/70 hover:text-gold transition-colors mt-2">{PHONE}</a>
            <a
              href={`https://wa.me/${PHONE_TEL.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs text-paper/70 hover:text-gold transition-colors mt-2"
            >
              WhatsApp Concierge
            </a>
          </div>
          <div>
            <p className="text-[10px] kerning-loose text-gold uppercase mb-4">Schedule</p>
            <a
              href={MEETING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gold text-midnight px-4 py-3 text-[10px] kerning-loose uppercase hover:bg-paper transition-colors"
            >
              <Calendar className="w-3 h-3" strokeWidth={1.5} />
              Book a Meeting
            </a>
            <div className="flex flex-col gap-1.5 mt-4">
              <a href="#terms" className="text-[10px] kerning-loose text-paper/55 uppercase hover:text-gold transition-colors">Terms & Returns</a>
              <a href="#journey" className="text-[10px] kerning-loose text-paper/55 uppercase hover:text-gold transition-colors">How It Works</a>
              <a href="#house" className="text-[10px] kerning-loose text-paper/55 uppercase hover:text-gold transition-colors">The House</a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-paper/10 flex flex-col md:flex-row justify-between gap-3">
          <p className="text-[10px] kerning-loose text-paper/40 uppercase">
            © MMXXVI Spannick · Est. MCMXCIV · All Rights Reserved
          </p>
          <p className="text-[10px] kerning-loose text-paper/40 uppercase">
            Privacy — Terms — Aftercare
          </p>
        </div>
      </footer>
    </div>
  );
}
