import Layout from "@/components/site/Layout";
import TileLink from "@/components/site/TileLink";
import { MODERN_DINING_PARAGRAPHS, MODERN_DINING_TITLE } from "@/components/site/modernDiningCopy";
import menuBrunch from "@/assets/menu-brunch.jpg";
import aboutHero from "@/assets/about-hero.jpg";
import culinaryTile from "@/assets/culinary-specialists-tile.jpg";

const ModernDining = () => (
  <Layout
    title="Modern Dining, Not Fine Dining — Glass House Whanganui"
    description="Glass House is modern dining at economical prices for everyone — no white tablecloths, great food and service, indoors or out in Whanganui."
  >
    <section className="pt-40 pb-12 text-center container-narrow">
      <p className="text-[11px] uppercase tracked text-brass mb-6">Dispelling the myth</p>
      <h1 className="font-serif text-4xl md:text-6xl text-cream">{MODERN_DINING_TITLE}</h1>
      <div className="w-12 h-px bg-brass mx-auto mt-8" />
    </section>

    <section className="container-narrow pb-20 max-w-3xl mx-auto space-y-6 text-center">
      {MODERN_DINING_PARAGRAPHS.map((p) => (
        <p key={p} className="font-serif text-xl md:text-2xl text-cream/85 leading-relaxed">{p}</p>
      ))}
      <p className="text-[11px] uppercase tracked text-brass pt-6">Everyone welcome</p>
    </section>

    <section className="container-narrow pb-32">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        <TileLink to="/menus" image={menuBrunch} label="Our Menus" />
        <TileLink to="/our-people" image={aboutHero} label="Our People" />
        <TileLink to="/culinary-specialists" image={culinaryTile} label="Culinary Team" />
      </div>
    </section>
  </Layout>
);

export default ModernDining;
