import { motion } from 'framer-motion';

const sections = [
  { id: 'hero', label: 'Inicio' },
  { id: 'architecture', label: 'Arquitectura' },
  { id: 'menu', label: 'Carta' },
  { id: 'inventory', label: 'Inventario' },
  { id: 'rooms', label: 'Salas' },
  { id: 'bookings', label: 'Reservas' },
  { id: 'operations', label: 'Operativa' },
  { id: 'tpv', label: 'TPV' },
  { id: 'interfaces', label: 'Interfaces' },
  { id: 'app', label: 'App' },
  { id: 'control', label: 'Control' }
];

const NavigationDots = ({ activeSection, scrollProgress }) => {
  const scrollToSection = (index) => {
    const section = document.getElementById(sections[index].id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed right-3 sm:right-4 md:right-6 top-1/2 transform -translate-y-1/2 z-50 flex flex-col gap-2 sm:gap-3">
      {sections.map((section, index) => {
        const isActive = activeSection === section.id;
        const progress = scrollProgress;
        
        // Calculate color based on scroll progress
        let dotColor = 'bg-white';
        if (progress > 0.25) dotColor = 'bg-[#4a0e0e]';
        if (progress > 0.5) dotColor = 'bg-[#6b1a1a]';
        if (progress > 0.75) dotColor = 'bg-[#8b2635]';
        
        return (
          <motion.button
            key={section.id}
            onClick={() => scrollToSection(index)}
            className="group relative flex items-center justify-end"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          >
            {/* Label on hover - hidden on mobile */}
            <span className="hidden md:block absolute right-8 text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-black/50 px-2 py-1 rounded">
              {section.label}
            </span>
            
            {/* Dot - smaller on mobile */}
            <motion.div
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full border-2 border-white/50 transition-all duration-300 ${
                isActive ? `${dotColor} scale-125 border-white` : 'bg-white/20 hover:bg-white/40'
              }`}
              animate={{
                scale: isActive ? 1.3 : 1,
                backgroundColor: isActive ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0.2)'
              }}
            />
            
            {/* Active indicator line */}
            {isActive && (
              <motion.div
                className="absolute -right-6 w-1 h-full bg-white/50 rounded-full"
                layoutId="activeIndicator"
              />
            )}
          </motion.button>
        );
      })}
    </div>
  );
};

export default NavigationDots;
