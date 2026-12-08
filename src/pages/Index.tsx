import { useEffect, useState } from "react";
import Layout from "@/components/site/Layout";
import TileLink from "@/components/site/TileLink";
import { useHeroTheme } from "@/components/site/HeroThemeContext";
import { Link } from "react-router-dom";
import BookingDialog from "@/components/site/BookingDialog";
import ModernDiningDialog from "@/components/site/ModernDiningDialog";
import heroGlasshouse from "@/assets/hero-glasshouse-logo.png";
import menuBrunch from "@/assets/menu-brunch.jpg";
import aboutHero from "@/assets/about-hero.jpg";
import culinarySpecialistsTile from "@/assets/culinary-specialists-tile.jpg";

const Index = () => {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [modernOpen, setModernOpen] = useState(false);
  const { setLightImageActive } = useHeroTheme();

  useEffect(() => {
    setLightImageActive(false);
    return () => setLightImageActive(false);
  }, [setLightImageActive]);

  return (
    <Layout
      title="Glass House — Creative New Zealand Dining · Whanganui"
      description="Glass House is a modern restaurant in Whanganui, New Zealand. Creative New Zealand dining, refined seasonal menus, an intimate room."
    >
      {/* HERO */}
      <section className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0 bg-[#1a2e1f] md:hidden" />
        <img
          src={heroGlasshouse}
          alt=""
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-[88%] mx-auto max-h-[55vh] object-contain md:inset-0 md:translate-y-0 md:top-0 md:w-full md:h-full md:max-h-none md:object-cover md:object-top"
        />

        
        <div className="absolute top-24 md:top-28 left-0 right-0 z-20 container-narrow fade-up">
          <div className="max-w-md">
            <p className="text-cream text-[11px] md:text-sm uppercase tracked whitespace-pre-line">
              {"MONDAY 4PM TO 9PM\nTUES-THURS 3PM TO LATE\nFRI-SAT 2PM TO LATE\nSUNDAY CLOSED"}
            </p>
            <a
              href="tel:062424177"
              className="mt-2 inline-block text-cream text-[11px] md:text-sm uppercase tracked hover:text-brass transition-colors"
            >
              06 242 4177
            </a>
          </div>
          <div className="mt-5">
            <button
              onClick={() => setBookingOpen(true)}
              className="inline-block text-[11px] uppercase tracked px-7 py-4 bg-brass text-charcoal hover:bg-brass/90 transition-colors"
            >
              Book Now
            </button>
          </div>
          <button
            onClick={() => setModernOpen(true)}
            className="group mt-6 inline-flex flex-col items-start text-left border border-brass bg-charcoal/60 backdrop-blur-sm px-6 py-4 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-brass hover:shadow-2xl"
          >
            <span className="font-serif text-xl md:text-2xl text-cream group-hover:text-charcoal">Modern, not fine dining</span>
            <span className="mt-1 text-[11px] uppercase tracked text-brass group-hover:text-charcoal">Tap to find out more →</span>
          </button>
        </div>

        <div className="relative z-10 h-full container-narrow flex flex-col justify-end pb-10 md:pb-14">
          <h1 className="font-serif text-cream md:text-5xl lg:text-6xl tracked-tight uppercase fade-up text-lg">
            WHERE THE GARDEN COMES INSIDE&nbsp;
          </h1>
          <div className="mt-10 flex flex-wrap gap-4 fade-up" style={{ animationDelay: "200ms" }}>
            <Link
              to="/menus"
              className="text-[11px] uppercase tracked px-7 py-4 border border-cream text-cream hover:bg-cream hover:text-charcoal transition-colors"
            >
              Menus
            </Link>
            <button
              onClick={() => setBookingOpen(true)}
              className="text-[11px] uppercase tracked px-7 py-4 bg-brass text-charcoal hover:bg-brass/90 transition-colors"
            >
              Book
            </button>
          </div>
        </div>
      </section>

      {/* MYTH BUSTER */}
      <section className="bg-brass text-charcoal">
        <div className="container-narrow py-14 md:py-20 max-w-4xl text-center">
          <p className="text-[11px] uppercase tracked mb-5">Dispelling the myth</p>
          <p className="font-serif text-2xl md:text-4xl leading-snug">
            We are not fine dining. We are modern dining at economical prices for everyone.
          </p>
        </div>
      </section>

      {/* INTRO */}
      <section className="bg-cream text-charcoal">
        <div className="container-narrow py-28 md:py-36 max-w-3xl text-center">
          <p className="text-[11px] uppercase tracked text-brass mb-8">​ · Whanganui</p>
          <p className="font-serif text-2xl md:text-3xl leading-snug">
            A refined dining destination in the heart of Whanganui — a light filled room & vibrant outside areas, a single team with and a quiet devotion to the produce of Aotearoa.
          </p>
        </div>
      </section>

      {/* FEATURE TILES */}
      <section className="bg-background py-24 md:py-32">
        <div className="container-narrow">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <TileLink to="/menus" image={menuBrunch} label="Menus" />
            <TileLink to="/our-people" image={aboutHero} label="Our People" />
            <TileLink to="/culinary-specialists" image={culinarySpecialistsTile} label="Culinary Team" />
          </div>
        </div>
      </section>

      {/* FIND US */}
      <section className="bg-cream text-charcoal">
        <div className="container-narrow py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[11px] uppercase tracked text-brass mb-6">Find Us</p>
            <h2 className="font-serif text-4xl md:text-5xl mb-8">Whanganui</h2>
            <div className="space-y-2 text-base">
              <p className="text-[11px] uppercase tracking-wider text-brass">Address</p>
              <p>379 Victoria Avenue</p>
              <p>The Avenue Hotel</p>
              <p>Whanganui, New Zealand</p>
              <p className="pt-4"><a href="tel:062424177" className="hover:text-brass font-bold">06 242 4177</a></p>
              <div className="pt-6 space-y-1 text-charcoal/80">
                <p className="text-[11px] uppercase tracking-wider text-brass mb-2">Opening Hours</p>
                <p className="whitespace-pre-line">
                  {"MONDAY 4PM TO 9PM\nTUES-THURS 3PM TO LATE\nFRI-SAT 2PM TO LATE\nSUNDAY CLOSED"}
                </p>
              </div>
            </div>
          </div>
          <div className="aspect-[4/3] w-full overflow-hidden">
            <iframe
              title="Map of Whanganui"
              src="https://www.google.com/maps?q=Whanganui,New+Zealand&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(0.4) contrast(0.95)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <BookingDialog open={bookingOpen} onOpenChange={setBookingOpen} />
      <ModernDiningDialog open={modernOpen} onOpenChange={setModernOpen} />
    </Layout>
  );
};

export default Index;
