import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CareerLogSection } from '../components/home/CareerLogSection';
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
    <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
      <HeroSection />
      <PerspectiveSection />
      <StoriesSection />
      <CareerLogSection />
      <ToolboxSection />
    </main>
  );
}
