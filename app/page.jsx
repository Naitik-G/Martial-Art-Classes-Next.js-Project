import EventsTeamSection from "@/components/EventsTeamSection";
import MartivoHomepage from "@/components/Home";
import PricingSection from "@/components/PricingSection";
import ProgramsCardsSection from "@/components/ProgramsCardsSection";
import ProgramsSection from "@/components/ProgramsSection";
import StatsBlogSection from "@/components/StatsBlogSection";

export default function Home() {
  return (
    <>
      <MartivoHomepage />
      <ProgramsSection />
      <ProgramsCardsSection />
      <PricingSection />
      <EventsTeamSection />
      <StatsBlogSection />
    </>
  );
}
