import { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Blob3D from './components/Blob3D';
import NavigationDots from './components/NavigationDots';
import useScrollColor from './hooks/useScrollColor';

import HeroSection from './sections/HeroSection';
import ArchitectureSection from './sections/ArchitectureSection';
import MenuSection from './sections/MenuSection';
import InventorySection from './sections/InventorySection';
import RoomSection from './sections/RoomSection';
import BookingSection from './sections/BookingSection';
import OperationsSection from './sections/OperationsSection';
import TPVSections from './sections/TPVSections';
import InterfacesSection from './sections/InterfacesSection';
import AppSection from './sections/AppSection';
import ControlSection from './sections/ControlSection';

gsap.registerPlugin(ScrollTrigger);

const sections = [
  'hero',
  'architecture',
  'menu',
  'inventory',
  'rooms',
  'bookings',
  'operations',
  'tpv',
  'interfaces',
  'app',
  'control'
];

function App() {
  const { scrollProgress, currentColor } = useScrollColor();
  const [activeSection, setActiveSection] = useState('hero');
  const mainRef = useRef(null);
  const scrollTriggersRef = useRef([]);

  useEffect(() => {
    // Configurar ScrollTrigger para cada sección
    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        const trigger = ScrollTrigger.create({
          trigger: element,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setActiveSection(sectionId),
          onEnterBack: () => setActiveSection(sectionId),
        });
        scrollTriggersRef.current.push(trigger);
      }
    });

    // Nota: El scroll snapping ahora se maneja con CSS nativo (scroll-snap-type)
    // para un rendimiento óptimo y evitar que se quede en medio de dos secciones

    return () => {
      scrollTriggersRef.current.forEach(trigger => trigger.kill());
      scrollTriggersRef.current = [];
    };
  }, []);

  return (
    <div ref={mainRef} className="relative">
      {/* Background Blob 3D */}
      <Blob3D scrollProgress={scrollProgress} color={currentColor} />
      
      {/* Navigation Dots */}
      <NavigationDots activeSection={activeSection} scrollProgress={scrollProgress} />
      
      {/* Main Content */}
      <main className="relative z-10">
        <HeroSection />
        <ArchitectureSection />
        <MenuSection />
        <InventorySection />
        <RoomSection />
        <BookingSection />
        <OperationsSection />
        <TPVSections />
        <InterfacesSection />
        <AppSection />
        <ControlSection />
      </main>
    </div>
  );
}

export default App;
