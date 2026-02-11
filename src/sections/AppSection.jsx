import Section from '../components/Section';
import { motion } from 'framer-motion';
import { Smartphone, UserCheck, UserCog } from 'lucide-react';

const AppSection = () => {
  return (
    <Section id="app">
      <div>
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="text-sm text-gray-400 uppercase tracking-widest mb-4 block"
        >
          Sección 10
        </motion.span>
        
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
          App Nativa y Experiencia Móvil
        </h2>
        
        <p className="text-gray-300 text-lg mb-12 max-w-3xl">
          Aplicación nativa que adapta su interfaz según el rol del usuario, 
          ofreciendo la experiencia óptima para cada necesidad operativa.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/[0.03] backdrop-blur-sm rounded-2xl p-6 border border-white/[0.15] hover:bg-white/[0.05] transition-colors"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-blue-500/20 p-3 rounded-lg">
                <UserCheck className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-white">Camarero</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Interfaz centrada en la operativa diaria de sala: apertura de mesas, 
              toma de comandas y seguimiento de servicio.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded">Mesas</span>
              <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded">Comandas</span>
              <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded">Cobros</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/[0.03] backdrop-blur-sm rounded-2xl p-6 border border-white/[0.15] hover:bg-white/[0.05] transition-colors"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-purple-500/20 p-3 rounded-lg">
                <UserCog className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-white">Gerente</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Control de operaciones con acceso a aprobaciones, reportes diarios 
              y gestión de incidencias en tiempo real.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded">Aprobaciones</span>
              <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded">Reportes</span>
              <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded">Configuración</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/[0.03] backdrop-blur-sm rounded-2xl p-6 border border-white/[0.15] hover:bg-white/[0.05] transition-colors"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-red-500/20 p-3 rounded-lg">
                <Smartphone className="w-8 h-8 text-red-400" />
              </div>
              <h3 className="text-xl font-semibold text-white">Dueño</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Acceso completo a todas las áreas del sistema con posibilidad de 
              cambiar al modo camarero cuando sea necesario.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-xs bg-red-500/20 text-red-300 px-2 py-1 rounded">Full Access</span>
              <span className="text-xs bg-red-500/20 text-red-300 px-2 py-1 rounded">Analytics</span>
              <span className="text-xs bg-red-500/20 text-red-300 px-2 py-1 rounded">Modo Sala</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-400 text-sm">
            Disponible para iOS y Android con sincronización en tiempo real
          </p>
        </motion.div>
      </div>
    </Section>
  );
};

export default AppSection;
