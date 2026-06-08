import { createFileRoute } from "@tanstack/react-router";
import heroPatriarch from "@/assets/hero-patriarch.jpg";
import heroVideo from "@/assets/hero-video.mp4.asset.json";
import lapelStitch from "@/assets/lapel-stitch.jpg";
import groomIvory from "@/assets/groom-ivory-v2.jpg.asset.json";
import blackTie from "@/assets/black-tie-v2.jpg.asset.json";
import cufflinks from "@/assets/cufflinks-v2.jpg.asset.json";
import atelier from "@/assets/atelier.jpg";
import { WelcomeIntro } from "@/components/WelcomeIntro";
import patronAnurag from "@/assets/patron-anurag.jpg.asset.json";
import patronOmBirla1 from "@/assets/patron-ombirla1.jpg.asset.json";
import patronOmBirla2 from "@/assets/patron-ombirla2.jpg.asset.json";
import patronAtelier from "@/assets/patron-atelier.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Spannick by Luthras — Bespoke Tailoring House, Jaipur" },
      {
        name: "description",
        content:
          "Bespoke tailoring from Jaipur since 1994. Two-piece suits from ₹10,000. Dressing India's most distinguished gentlemen — by appointment only.",
      },
      { property: "og:title", content: "Spannick by Luthras — Bespoke Tailoring House" },
      {
        property: "og:description",
        content:
          "Bespoke tailoring from Jaipur since 1994. Dressing India's most distinguished gentlemen.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Spannick by Luthras — Bespoke Tailoring House" },
      {
        name: "twitter:description",
        content:
          "Bespoke tailoring from Jaipur since 1994. By appointment only.",
      },
    ],
    links: [
      { rel: "canonical", href: "/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ClothingStore",
          name: "Spannick by Luthras",
          description:
            "Bespoke tailoring house in Jaipur. Established 1994. By appointment only.",
          foundingDate: "1994",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Civil Lines",
            addressLocality: "Jaipur",
            postalCode: "302006",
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
    <div className="bg-paper text-charcoal font-sans">
      <WelcomeIntro />
      {/* Texture atmosphere */}
      <div className="fixed inset-0 texture-overlay z-50 pointer-events-none" />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 flex justify-between items-center px-5 sm:px-8 py-4 sm:py-6 text-paper bg-midnight/30 backdrop-blur-md border-b border-paper/10">
        <div className="text-[9px] sm:text-[10px] kerning-loose font-medium uppercase">
          Est. 1994
        </div>
        <div className="absolute left-1/2 -translate-x-1/2">
          <span className="font-serif text-xl sm:text-2xl tracking-tight">SPANNICK</span>
        </div>
        <div className="flex gap-8 items-center">
          <a href="#house" className="hidden md:inline text-[10px] kerning-loose uppercase">
            The House
          </a>
          <a
            href="#appointment"
            className="px-3 sm:px-5 py-1.5 sm:py-2 border border-paper/25 text-[9px] sm:text-[10px] kerning-loose uppercase backdrop-blur-md hover:bg-paper hover:text-midnight transition-colors duration-500"
          >
            Reserve
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative h-screen flex flex-col justify-center items-center overflow-hidden bg-midnight">
        <div className="absolute inset-0 opacity-70 animate-reveal-fade">
          <video
            src={heroVideo.url}
            poster={heroPatriarch}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-midnight/40 via-transparent to-midnight/70" />
        </div>

        <div className="relative z-10 text-center px-5 animate-reveal-up">
          <h2 className="text-gold text-[9px] sm:text-[10px] kerning-loose uppercase mb-4 sm:mb-6">
            The Tailor to the Republic
          </h2>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-8xl text-paper leading-[1.05] mb-8">
            Spannick <span className="italic font-normal">by</span> Luthras
          </h1>
          <div className="flex justify-center">
            <div className="w-px h-12 sm:h-16 bg-gold/40" />
          </div>
        </div>

        <div className="absolute bottom-6 right-5 sm:bottom-12 sm:right-12 text-right z-10">
          <p className="text-[9px] sm:text-[10px] text-gold/70 uppercase kerning-loose mb-1">Chapter I</p>
          <p className="text-paper/80 font-serif italic text-xs sm:text-base">The Arrival</p>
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
                src={lapelStitch}
                alt="Hand-pick-stitched lapel with antique gold pin"
                loading="lazy"
                width={1000}
                height={1248}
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
                "Every Spannick gentleman is received personally at our Civil Lines flagship in Jaipur. Our Master Cutter does not travel — the craft, the cloth library, and the fittings remain here, where they have always been.",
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

      {/* How Your Suit Is Made */}
      <section id="journey" className="bg-paper py-20 sm:py-32 px-5 sm:px-8 border-t border-stone-line">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
            <h2 className="font-serif text-4xl md:text-6xl">
              How Your <span className="italic">Suit</span> Is Made
            </h2>
            <p className="text-[10px] kerning-loose text-gold uppercase max-w-xs">
              Five simple steps — from first visit to final delivery.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 border-t border-stone-line">
            {[
              ["01", "You Visit Us", "Step into our Jaipur atelier. We talk about the occasion, your style, and how you want to feel in the suit."],
              ["02", "Choose Your Cloth", "Run your hand across our private fabric library — wools, silks, and rare weaves from the world's finest mills."],
              ["03", "Measured & Cut", "We take 30+ measurements and draw a paper pattern made only for you. No two patterns are the same."],
              ["04", "Two Fittings", "Come back twice as we shape the suit to your body — sleeves, shoulders, drape — adjusted to the millimetre."],
              ["05", "You Take It Home", "Pressed, finished by hand, and recorded in our house archive. Aftercare is for life."],
            ].map(([n, t, b]) => (
              <div
                key={n}
                className="p-7 sm:p-10 border-b md:border-b-0 md:border-r border-stone-line last:border-r-0 hover:bg-stone-line/30 transition-colors duration-500"
              >
                <div className="text-[10px] kerning-loose mb-6 sm:mb-12 text-gold">{n}</div>
                <h3 className="font-serif text-xl sm:text-2xl mb-3 sm:mb-4">{t}</h3>
                <p className="text-sm text-charcoal/65 leading-relaxed">{b}</p>
              </div>
            ))}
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

      {/* Distinguished Patrons — editorial portrait grid */}
      <section className="bg-paper py-24 sm:py-32 px-5 sm:px-8 border-b border-stone-line">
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
              Out of respect for our patrons, names are referenced only as a
              matter of public record. Privacy is the foundation of our house.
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
                <figcaption className="mt-5 flex items-start justify-between gap-6 border-t border-stone-line pt-4">
                  <div>
                    <p className="font-serif text-lg sm:text-xl">{p.name}</p>
                    <p className="text-[10px] sm:text-xs kerning-loose text-charcoal/60 uppercase mt-1">
                      {p.role}
                    </p>
                  </div>
                  <p className="text-[9px] sm:text-[10px] kerning-loose text-gold uppercase text-right whitespace-nowrap mt-1">
                    {p.note}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-16 sm:mt-24 pt-10 border-t border-stone-line flex flex-wrap justify-center gap-x-10 sm:gap-x-16 gap-y-4 text-center">
            {[
              ["1994", "Founded · Civil Lines, Jaipur"],
              ["07", "Master Cutters in Residence"],
              ["3,400+", "Bespoke Wardrobes Composed"],
              ["30+", "Years of Craft"],
            ].map(([num, label]) => (
              <div key={label as string} className="min-w-[140px]">
                <p className="font-serif text-2xl sm:text-4xl text-midnight">{num}</p>
                <p className="text-[9px] sm:text-[10px] kerning-loose text-charcoal/55 uppercase mt-2">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* As Featured In — press strip */}
      <section className="bg-midnight py-16 px-5 sm:px-8 border-y border-paper/10">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-[10px] kerning-loose text-gold uppercase mb-8">
            As Documented In
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-10 sm:gap-x-16 gap-y-6 font-serif text-paper/70 text-lg sm:text-2xl italic">
            <span>Vogue India</span>
            <span className="text-paper/20">·</span>
            <span>GQ</span>
            <span className="text-paper/20">·</span>
            <span>The Voice of Fashion</span>
            <span className="text-paper/20">·</span>
            <span>Architectural Digest</span>
            <span className="text-paper/20">·</span>
            <span>Harper's Bazaar</span>
          </div>
        </div>
      </section>

      {/* Editorial Gallery: Groom's Registry */}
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

      {/* Testimonial — editorial pull-quote */}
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
              href="#appointment"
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
              Virtual consultation, global fittings in London, Dubai, Singapore and New York —
              logistics handled by our private office.
            </p>
            <a
              href="#appointment"
              className="text-[10px] kerning-loose uppercase border-b border-gold pb-1"
            >
              Initiate Private Request
            </a>
          </div>
        </div>
      </section>

      {/* FAQ — addressing patron concerns */}
      <section className="bg-paper py-24 sm:py-32 px-5 sm:px-8 border-t border-stone-line">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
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
                a: "An initial dialogue — in person at our Jaipur atelier, at your residence, or virtually for international patrons. We discuss occasion, lifestyle, and intent before a single measurement is taken.",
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
                a: "Yes — every commission is composed at our Civil Lines atelier in Jaipur. Our Master Cutter does not travel; the craft remains in one room, with one team, where it has always been. NRI patrons typically plan a single visit for measurement and a second for final fitting.",
              },
              {
                q: "Is my appointment confidential?",
                a: "Absolutely. Discretion is the founding principle of the house. No client is photographed, named, or referenced without express written consent.",
              },
            ].map((item) => (
              <details key={item.q} className="group py-6 sm:py-8 cursor-pointer">
                <summary className="flex justify-between items-start gap-6 list-none">
                  <span className="font-serif text-lg sm:text-2xl text-midnight pr-4">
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
      <section className="bg-midnight text-paper py-24 sm:py-32 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-20 items-center">
          <div>
            <p className="text-[10px] kerning-loose text-gold uppercase mb-6">
              The Flagship
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl mb-8 leading-tight">
              An afternoon at the <span className="italic">Spannick</span> house.
            </h2>
            <p className="text-paper/70 leading-relaxed mb-10 max-w-md">
              A restored haveli on Civil Lines. Cloth libraries, private fitting
              suites, and a tea service from our patron's preferred estates.
              Visits are received strictly by prior appointment.
            </p>
            <div className="grid grid-cols-2 gap-8 mb-10 border-t border-paper/15 pt-8">
              <div>
                <p className="text-[10px] kerning-loose text-gold uppercase mb-2">
                  Address
                </p>
                <p className="font-serif text-base sm:text-lg leading-snug">
                  Civil Lines<br />Jaipur 302006<br />Rajasthan
                </p>
              </div>
              <div>
                <p className="text-[10px] kerning-loose text-gold uppercase mb-2">
                  Hours
                </p>
                <p className="font-serif text-base sm:text-lg leading-snug">
                  Tue – Sat<br />11:00 – 19:00<br />
                  <span className="text-paper/50 text-sm italic">By appointment</span>
                </p>
              </div>
            </div>
            <a
              href="#appointment"
              className="inline-block border-b border-gold pb-2 text-[10px] kerning-loose uppercase hover:text-gold transition-colors"
            >
              Reserve a Private Visit
            </a>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden">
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
      <section id="appointment" className="py-24 sm:py-40 bg-paper text-center relative">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="inline-block p-3 sm:p-4 mb-8 sm:mb-12 border border-gold/30 relative">
            <span className="absolute -top-1 -left-1 w-2 h-2 bg-gold" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-gold" />
            <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-gold" />
            <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-gold" />
            <p className="text-[10px] kerning-loose text-gold uppercase">Privé Access</p>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl mb-8 sm:mb-12 text-balance leading-[1.05]">
            Your Bespoke <br />
            Legacy Begins.
          </h2>
          <p className="text-charcoal/65 max-w-xl mx-auto mb-10 sm:mb-12 leading-relaxed text-sm sm:text-base">
            All appointments are conducted by invitation. Kindly indicate your preference and our
            concierge will respond within the day.
          </p>
          <div className="flex flex-col md:flex-row gap-4 sm:gap-6 justify-center">
            <a
              href="#"
              className="bg-midnight text-paper px-8 sm:px-12 py-4 sm:py-5 text-[10px] kerning-loose uppercase hover:bg-gold hover:text-midnight transition-colors duration-500"
            >
              Request Private Appointment
            </a>
            <a
              href="#"
              className="border border-midnight/15 px-8 sm:px-12 py-4 sm:py-5 text-[10px] kerning-loose uppercase hover:bg-secondary transition-colors duration-500"
            >
              Speak With A Style Advisor
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary py-16 sm:py-20 px-5 sm:px-8 border-t border-stone-line">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-10 md:gap-12">
          <div>
            <p className="font-serif text-2xl">SPANNICK</p>
            <p className="text-[10px] kerning-loose text-charcoal/45 uppercase mt-2">
              By Luthras Tailoring House
            </p>
            <p className="text-xs text-charcoal/55 mt-6 max-w-xs leading-relaxed">
              By appointment only. Specialists in bespoke tailoring for India's most
              distinguished gentlemen since 1994.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-10 sm:gap-16">
            <div>
              <p className="text-[10px] kerning-loose text-gold uppercase mb-4">Flagship</p>
              <p className="text-xs text-charcoal/65 leading-relaxed">
                Civil Lines, Jaipur
                <br />
                Rajasthan, India
              </p>
            </div>
            <div>
              <p className="text-[10px] kerning-loose text-gold uppercase mb-4">Concierge</p>
              <p className="text-xs text-charcoal/65 leading-relaxed">
                concierge@spannick.in
                <br />
                +91 141 289 0000
              </p>
            </div>
            <div>
              <p className="text-[10px] kerning-loose text-gold uppercase mb-4">Direct</p>
              <p className="text-xs text-charcoal/65 leading-relaxed">
                WhatsApp Concierge
                <br />
                By appointment
              </p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-stone-line flex flex-col md:flex-row justify-between gap-4">
          <p className="text-[10px] kerning-loose text-charcoal/35 uppercase">
            © MMXXIV Spannick · Est. MCMXCIV. All Rights Reserved.
          </p>
          <p className="text-[10px] kerning-loose text-charcoal/35 uppercase">
            Privacy — Terms — Aftercare
          </p>
        </div>
      </footer>
    </div>
  );
}
