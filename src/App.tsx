import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScroll, useSpring, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { UnifiedCinemaStage } from './components/UnifiedCinemaStage';
import { CulinaryStorySection } from './components/CulinaryStorySection';
import { Culinary3DExperience } from './components/Culinary3DExperience';
import { MenuSection } from './components/MenuSection';
import { DiningExperienceSection } from './components/DiningExperienceSection';
import { GallerySection } from './components/GallerySection';
import { ReservationSection } from './components/ReservationSection';
import { LocationContactSection } from './components/LocationContactSection';
import { ScrollChapterNav } from './components/ScrollChapterNav';
import { FooterSection } from './components/FooterSection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);

    return () => {
      window.clearTimeout(refreshTimer);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#090807] text-[#F3ECE0] selection:bg-[#C9A461]/30">
      {/* Subtle Top Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[70] h-[2px] origin-left bg-[#C9A461]"
      />

      <Navbar />
      <ScrollChapterNav />

      <main id="main-content">
        <UnifiedCinemaStage />
        <CulinaryStorySection />
        <Culinary3DExperience />
        <MenuSection />
        <DiningExperienceSection />
        <GallerySection />
        <ReservationSection />
        <LocationContactSection />
      </main>

      <FooterSection />
    </div>
  );
}
