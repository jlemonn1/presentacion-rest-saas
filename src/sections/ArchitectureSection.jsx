import Section from '../components/Section';
import { motion } from 'framer-motion';
import { Globe, Shield, Users } from 'lucide-react';

const ArchitectureSection = () => {
  const features = [
    {
      icon: Globe,
      title: 'Plataforma Única y Multiplataforma',
      description: 'Accesible desde web, app móvil y dispositivos PDA. Todas las interfaces conectadas al mismo núcleo con sincronización en tiempo real.'
    },
    {
      icon: Shield,
      title: 'Roles y Niveles de Acceso',
      description: 'Tres roles principales: camarero, gerente y dueño. Cada uno con permisos específicos adaptados a sus responsabilidades.'
    },
    {
      icon: Users,
      title: 'Flexibilidad Total',
      description: 'El dueño tiene acceso completo y puede cambiar al modo camarero en cualquier momento para operar en sala.'
    }
  ];

  return (
    <Section id="architecture">
      <div>
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="text-sm text-gray-400 uppercase tracking-widest mb-4 block"
        >
          Sección 02
        </motion.span>
        
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
          Arquitectura del Sistema
        </h2>
        
        <p className="text-gray-300 text-lg mb-12 max-w-3xl">
          Una infraestructura robusta diseñada para conectar todos los puntos del restaurante 
          en una única plataforma coherente y escalable.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white/[0.03] backdrop-blur-sm rounded-2xl p-6 border border-white/[0.15] hover:bg-white/[0.05] hover:border-white/20 transition-all"
            >
              <feature.icon className="w-10 h-10 text-white mb-4" strokeWidth={1.5} />
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default ArchitectureSection;
