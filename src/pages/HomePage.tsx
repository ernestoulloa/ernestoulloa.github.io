import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CareerLogSection } from '../components/home/CareerLogSection';
import { ContactBand } from '../components/home/ContactBand';
import { HeroSection } from '../components/home/HeroSection';
import { PerspectiveSection } from '../components/home/PerspectiveSection';
import { StoriesSection } from '../components/home/StoriesSection';
import { ToolboxSection } from '../components/home/ToolboxSection';

export function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const targetId = hash.replace('#', '');
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <>
      <HeroSection />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 max-w-[1180px] w-full mx-auto px-4 md:px-8 py-14 md:py-20 flex flex-col gap-20 md:gap-24 focus:outline-none"
      >
        <PerspectiveSection />
        <StoriesSection />
        <CareerLogSection />
        <ToolboxSection />
        <ContactBand />
      </main>
    </>
  );
}
