import { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig, motion, useScroll, useTransform } from 'motion/react';
import { PROJECTS, PortfolioProject } from './data/portfolioData';
import { CustomCursor } from './components/CustomCursor';
import { PageLoader } from './components/PageLoader';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { PortfolioSection } from './components/PortfolioSection';
import { WhyChooseMeSection } from './components/WhyChooseMeSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { VideoModal } from './components/VideoModal';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loaderFinished, setLoaderFinished] = useState(false);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);

  const { scrollYProgress } = useScroll();
  const ambientBg = useTransform(
    scrollYProgress,
    [0, 0.25, 0.52, 0.78, 1],
    ['#06040C', '#0B0617', '#100720', '#0A0515', '#05030A']
  );
  const lightY = useTransform(scrollYProgress, [0, 1], ['0%', '65%']);
  const lightX = useTransform(scrollYProgress, [0, 0.5, 1], ['15%', '75%', '30%']);

  // Initialize Lenis smooth scroll synchronized with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    setLenisInstance(lenis);
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenisInstance(null);
    };
  }, []);

  // Pause Lenis background scroll while modal is open
  useEffect(() => {
    if (!lenisInstance) return;
    if (selectedProject) {
      lenisInstance.stop();
    } else {
      lenisInstance.start();
    }
  }, [selectedProject, lenisInstance]);

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const target = document.getElementById(sectionId);
      if (!target) return;
      if (lenisInstance) {
        lenisInstance.scrollTo(target, { offset: -72 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [lenisInstance]
  );

  const scrollToTop = useCallback(() => {
    if (lenisInstance) {
      lenisInstance.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [lenisInstance]);

  const openShowreel = useCallback(() => {
    setSelectedProject(PROJECTS[5]);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        style={{ backgroundColor: ambientBg }}
        className="relative min-h-screen text-[#F5F3FF]"
      >
        {/* Scroll-reactive ambient lighting field */}
        <motion.div
          style={{ top: lightY, left: lightX }}
          className="pointer-events-none fixed z-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(147,51,234,0.12)_0%,transparent_70%)] blur-3xl"
          aria-hidden="true"
        />

        <PageLoader onComplete={() => setLoaderFinished(true)} />
        <CustomCursor />
        <ScrollProgress onScrollTop={scrollToTop} />
        <Navbar onNavigate={scrollToSection} />

        <main className="relative z-10">
          <HeroSection
            onExploreWork={() => scrollToSection('portfolio')}
            onOpenShowreel={openShowreel}
            loaderFinished={loaderFinished}
          />
          <AboutSection onKnowMore={() => scrollToSection('why-me')} />
          <SkillsSection />
          <PortfolioSection onSelectProject={setSelectedProject} />
          <WhyChooseMeSection onOpenShowreel={openShowreel} />
          <TestimonialsSection />
          <ContactSection />
        </main>

        <Footer />

        <VideoModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </motion.div>
    </MotionConfig>
  );
}
