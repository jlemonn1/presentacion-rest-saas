import Section from '../components/Section';
import { motion } from 'framer-motion';
import { CreditCard, Banknote, Receipt } from 'lucide-react';

const TPVSections = () => {
  return (
    <Section id="tpv">
      <div>
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="text-sm text-gray-400 uppercase tracking-widest mb-4 block"
        >
          Sección 08
        </motion.span>
        
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
          TPV y Sistema de Cobros
        </h2>
        
        <p className="text-gray-300 text-lg mb-12 max-w-3xl">
          Gestión flexible de pagos desde TPV o PDA, con soporte para efectivo, 
          datáfono externo e integración de pagos móviles.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/[0.03] backdrop-blur-sm rounded-2xl p-6 border border-white/[0.15] hover:bg-white/[0.05] transition-colors"
          >
            <Banknote className="w-12 h-12 text-white mb-4" strokeWidth={1.5} />
            <h3 className="text-xl font-semibold text-white mb-3">Pagos en Efectivo</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Cálculo automático del cambio introduciendo el importe entregado, 
              o cierre rápido sin cálculo.
            </p>
            <div className="bg-black/20 rounded-lg p-3 text-xs text-gray-300">
              <div className="flex justify-between mb-1">
                <span>Total:</span>
                <span>47.50€</span>
              </div>
              <div className="flex justify-between mb-1">
                <span>Entregado:</span>
                <span>50.00€</span>
              </div>
              <div className="flex justify-between text-green-400 font-semibold">
                <span>Cambio:</span>
                <span>2.50€</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/[0.03] backdrop-blur-sm rounded-2xl p-6 border border-white/[0.15] hover:bg-white/[0.05] transition-colors"
          >
            <CreditCard className="w-12 h-12 text-white mb-4" strokeWidth={1.5} />
            <h3 className="text-xl font-semibold text-white mb-3">Datáfono Externo</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Compatible con cualquier datáfono tradicional. Introduce el cobro 
              de forma manual tras la transacción.
            </p>
            <div className="bg-black/20 rounded-lg p-3 text-xs text-gray-300">
              <div className="flex items-center gap-2 text-green-400">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span>Esperando confirmación...</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/[0.03] backdrop-blur-sm rounded-2xl p-6 border border-white/[0.15] hover:bg-white/[0.05] transition-colors"
          >
            <Receipt className="w-12 h-12 text-white mb-4" strokeWidth={1.5} />
            <h3 className="text-xl font-semibold text-white mb-3">Pago Integrado</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Sistema de pago integrado en la PDA con emisión automática de ticket 
              y registro de operaciones.
            </p>
            <div className="bg-black/20 rounded-lg p-3 text-xs text-gray-300">
              <div className="flex items-center gap-2 text-blue-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span>Tarjeta aceptada - Ticket impreso</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
};

export default TPVSections;
