import Section from '../components/Section';
import { motion } from 'framer-motion';
import { BarChart3, Shield, Zap } from 'lucide-react';

const ControlSection = () => {
  return (
    <Section id="control">
      <div className="text-center">
        <motion.span
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-sm text-gray-400 uppercase tracking-widest mb-4 block"
        >
          Sección 11
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6"
        >
          Control del Negocio y Visión del Propietario
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-gray-300 text-base sm:text-lg md:text-xl max-w-3xl mx-auto mb-8 sm:mb-16 px-4 sm:px-0"
        >
          Una visión completa y centralizada del negocio. Todas las áreas del restaurante 
          conectadas y bajo control para tomar decisiones informadas y mejorar la eficiencia.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-5xl mx-auto px-4 sm:px-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/[0.03] backdrop-blur-sm rounded-2xl p-8 border border-white/[0.15] hover:bg-white/[0.05] transition-all group"
          >
            <div className="bg-gradient-to-br from-green-500/20 to-green-600/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <BarChart3 className="w-8 h-8 text-green-400" strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Datos en Tiempo Real</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Métricas actualizadas constantemente sobre ventas, ocupación, 
              costes y rentabilidad del negocio.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all group"
          >
            <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Shield className="w-8 h-8 text-blue-400" strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Control Total</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Gestión centralizada de todos los procesos operativos sin depender 
              de múltiples herramientas desconectadas.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all group"
          >
            <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Zap className="w-8 h-8 text-purple-400" strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Eficiencia Operativa</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Optimización de recursos, reducción de errores y mejora continua 
              basada en datos reales del negocio.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-20 pt-10 border-t border-white/10"
        >
          <p className="text-gray-500 text-sm">
            Sistema Integral de Gestión para Bares y Restaurantes
          </p>
          <p className="text-gray-600 text-xs mt-2">
            © 2025 - Todos los derechos reservados
          </p>
        </motion.div>
      </div>
    </Section>
  );
};

export default ControlSection;
