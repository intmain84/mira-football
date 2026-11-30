import type { Locale } from "@/i18n/routing";
import EventJsonLd from "@/components/common/EventJsonLd";
import Hero from "@/components/sections/Hero/Hero";
import AboutSection from "@/components/sections/AboutSection";
import DatesLocationSection from "@/components/sections/DatesLocationSection";
import RoadToFinalSection from "@/components/sections/RoadToFinalSection";
import JoinCtaSection from "@/components/sections/JoinCtaSection";
import TournamentFormatSection from "@/components/sections/TournamentFormatSection";
import WinnerSection from "@/components/sections/WinnerSection";
import AgencyPartnersSection from "@/components/sections/AgencyPartnersSection";
import ResultsSection from "@/components/sections/ResultsSection";
import CountryGallerySection from "@/components/sections/CountryGallerySection";
import BrandedPropertySection from "@/components/sections/BrandedPropertySection";
import FaqSection from "@/components/sections/FaqSection";

export default async function HomeScreen({ locale }: { locale: Locale }) {
  return (
    <>
      <EventJsonLd locale={locale} />
      <Hero />
      <AboutSection />
      <JoinCtaSection locale={locale} />
      <TournamentFormatSection locale={locale} />
      <DatesLocationSection locale={locale} />
      <RoadToFinalSection locale={locale} />
      <WinnerSection locale={locale} />
      <AgencyPartnersSection locale={locale} />
      <BrandedPropertySection />
      <ResultsSection />
      <CountryGallerySection />
      <FaqSection />
    </>
  );
}
