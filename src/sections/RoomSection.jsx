import Section from '../components/Section';
import { motion } from 'framer-motion';
import { LayoutGrid, Settings, MapPin } from 'lucide-react';

const RoomSection = () => {
  return (
    <Section id="rooms">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="order-2 md:order-1"
        >
          <div className="bg-gradient-to-br from-white/10 to-white/5 rounded-3xl p-4 sm:p-8 border border-white/20 shadow-lg shadow-black/20">
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              {[...Array(16)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.02 }}
                  className={`aspect-square rounded-lg flex items-center justify-center text-xs font-bold ${
                    i % 5 === 0 
                      ? 'bg-red-500/20 border-2 border-red-500 text-red-300' 
                      : i % 3 === 0 
                        ? 'bg-green-500/20 border-2 border-green-500 text-green-300'
                        : 'bg-white/5 border border-white/10 text-gray-400'
                  }`}
                >
                  {i % 5 === 0 ? 'O' : i % 3 === 0 ? 'L' : i + 1}
                </motion.div>
              ))}
            </div>
            <div className="mt-4 flex justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500/50 rounded"></div>
                <span className="text-gray-300">Libre</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500/50 rounded"></div>
                <span className="text-gray-300">Ocupada</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-500/50 rounded"></div>
                <span className="text-gray-300">Reservada</span>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="order-1 md:order-2">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-sm text-gray-400 uppercase tracking-widest mb-4 block"
          >
            Sección 05
          </motion.span>
          
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
            Gestión de Salas, Mesas y Configuraciones
          </h2>
          
          <p className="text-gray-300 text-base sm:text-lg mb-6 sm:mb-8">
            Visualización gráfica completa del restaurante con múltiples salas, 
            layouts personalizables y estados en tiempo real.
          </p>

          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="flex items-start gap-4"
            >
              <LayoutGrid className="w-6 h-6 text-white mt-1" />
              <div>
                <h4 className="text-white font-semibold mb-1">Múltiples Salas y Layouts</h4>
                <p className="text-gray-400 text-sm">Comedor, terraza y zonas diferenciadas con representación gráfica de mesas</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-start gap-4"
            >
              <MapPin className="w-6 h-6 text-white mt-1" />
              <div>
                <h4 className="text-white font-semibold mb-1">Estados en Tiempo Real</h4>
                <p className="text-gray-400 text-sm">Libre, ocupada, reservada o bloqueada con actualización instantánea</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-start gap-4"
            >
              <Settings className="w-6 h-6 text-white mt-1" />
              <div>
                <h4 className="text-white font-semibold mb-1">Configuraciones Alternativas</h4>
                <p className="text-gray-400 text-sm">Adapta la disposición según el momento del día o necesidades puntuales</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default RoomSection;
