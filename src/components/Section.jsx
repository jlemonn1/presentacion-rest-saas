import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

const Section = ({ id, children, className = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { 
    once: false, 
    margin: '-20% 0px -20% 0px',
    amount: 0.3
  });

  return (
    <section
      id={id}
      ref={ref}
      className={`min-h-screen w-full flex items-center justify-center px-4 sm:px-6 md:px-12 lg:px-24 py-12 md:py-0 relative ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
        transition={{ 
          duration: 0.8, 
          ease: [0.25, 0.1, 0.25, 1],
          delay: 0.1
        }}
        className="max-w-4xl w-full"
      >
        {children}
      </motion.div>
    </section>
  );
};

export default Section;
