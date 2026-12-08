import { useState } from "react";
import Layout from "@/components/site/Layout";
import TileLink from "@/components/site/TileLink";
import DinnerMenuDialog from "@/components/site/DinnerMenuDialog";
import RoomServiceMenuDialog from "@/components/site/RoomServiceMenuDialog";
import BeverageMenuDialog from "@/components/site/BeverageMenuDialog";
import menuDinner from "@/assets/menu-dinner.jpg";
import menuRoom from "@/assets/menu-room-service.jpg";
import menuBeverages from "@/assets/menu-beverages.jpg";

const Menus = () => {
  const [dinnerOpen, setDinnerOpen] = useState(false);
  const [roomOpen, setRoomOpen] = useState(false);
  const [beverageOpen, setBeverageOpen] = useState(false);

  return (
    <Layout title="Menus — Glass House Whanganui" description="Dinner, Room Service and Beverages menus at Glass House, Whanganui.">
      <section className="pt-40 pb-16 text-center container-narrow">
        <p className="text-[11px] uppercase tracked text-brass mb-6">​</p>
        <h1 className="font-serif text-5xl md:text-6xl text-cream">Menus</h1>
        <div className="w-12 h-px bg-brass mx-auto mt-8" />
      </section>
      <section className="container-narrow pb-12">
        <div className="max-w-2xl mx-auto border border-brass/30 bg-charcoal/60 px-6 py-8 text-center">
          <p className="text-[11px] uppercase tracked text-brass mb-4">A quick note</p>
          <p className="font-serif italic text-lg md:text-xl text-cream/85 leading-relaxed">
            We apologise, but we are now closed for brunch and lunch. Please check our opening
            times for our afternoon dinner menu.
          </p>
          <a
            href="/"
            className="inline-block mt-5 text-[11px] uppercase tracked text-brass hover:text-cream transition-colors"
          >
            See our opening times
          </a>
        </div>
      </section>
      <section className="container-narrow pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <TileLink to="/menus" image={menuDinner} label="Dinner" onClick={(e) => { e.preventDefault(); setDinnerOpen(true); }} />
          <TileLink to="/menus" image={menuRoom} label="Room Service" cornerText="Hotels King Room" onClick={(e) => { e.preventDefault(); setRoomOpen(true); }} />
          <TileLink to="/menus" image={menuBeverages} label="Beverages" onClick={(e) => { e.preventDefault(); setBeverageOpen(true); }} />
        </div>
      </section>
      <section className="container-narrow pb-32 text-center">
        <p className="font-serif italic text-lg md:text-xl text-cream/80 leading-relaxed">
          Have a special event, function or birthday? Please email us at{" "}
          <a href="mailto:info@glass-house.co.nz" className="text-brass hover:underline">
            info@glass-house.co.nz
          </a>{" "}
          to see if we can help.
        </p>
      </section>
      <DinnerMenuDialog open={dinnerOpen} onOpenChange={setDinnerOpen} />
      <RoomServiceMenuDialog open={roomOpen} onOpenChange={setRoomOpen} />
      <BeverageMenuDialog open={beverageOpen} onOpenChange={setBeverageOpen} />
    </Layout>
  );
};

export default Menus;
