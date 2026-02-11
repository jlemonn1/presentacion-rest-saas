import Section from '../components/Section';
import { motion } from 'framer-motion';
import { Calendar, Phone, Globe } from 'lucide-react';

const BookingSection = () => {
  return (
    <Section id="bookings">
      <div>
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="text-sm text-gray-400 uppercase tracking-widest mb-4 block"
        >
          Sección 06
        </motion.span>
        
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
          Sistema de Reservas
        </h2>
        
        <p className="text-gray-300 text-lg mb-12 max-w-3xl">
          Gestión completa de reservas con pases configurables, asignación inteligente 
          de mesas y múltiples canales de entrada.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="relative"
          >
            <div className="bg-white/[0.03] backdrop-blur-sm rounded-2xl p-6 border border-white/[0.15] hover:bg-white/[0.05] transition-colors h-full">
              <div className="absolute -top-3 -left-3 w-8 h-8 bg-white text-black rounded-full flex items-center justify-center font-bold text-sm border-2 border-black/20">
                1
              </div>
              <Calendar className="w-10 h-10 text-white mb-4 mt-2" strokeWidth={1.5} />
              <h3 className="text-xl font-semibold text-white mb-3">Pases y Franjas</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Define comidas, cenas y franjas horarias personalizables para cada 
                tipo de servicio y día de la semana.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white/[0.03] backdrop-blur-sm rounded-2xl p-6 border border-white/[0.15] hover:bg-white/[0.05] transition-colors h-full">
              <div className="absolute -top-3 -left-3 w-8 h-8 bg-white text-black rounded-full flex items-center justify-center font-bold text-sm border-2 border-black/20">
                2
              </div>
              <Phone className="w-10 h-10 text-white mb-4 mt-2" strokeWidth={1.5} />
              <h3 className="text-xl font-semibold text-white mb-3">Reservas Internas</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Introducción manual por teléfono o en persona con asignación directa 
                de mesa y disponibilidad en tiempo real.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="relative"
          >
            <div className="bg-white/[0.03] backdrop-blur-sm rounded-2xl p-6 border border-white/[0.15] hover:bg-white/[0.05] transition-colors h-full">
              <div className="absolute -top-3 -left-3 w-8 h-8 bg-white text-black rounded-full flex items-center justify-center font-bold text-sm border-2 border-black/20">
                3
              </div>
              <Globe className="w-10 h-10 text-white mb-4 mt-2" strokeWidth={1.5} />
              <h3 className="text-xl font-semibold text-white mb-3">Reservas Web</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Clientes reservan de forma autónoma con asignación automática de mesa 
                según disponibilidad y reglas configuradas.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
};

export default BookingSection;
