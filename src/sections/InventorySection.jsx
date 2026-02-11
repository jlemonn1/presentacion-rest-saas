import Section from '../components/Section';
import { motion } from 'framer-motion';
import { Package, Truck, Bell } from 'lucide-react';

const InventorySection = () => {
  return (
    <Section id="inventory">
      <div>
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="text-sm text-gray-400 uppercase tracking-widest mb-4 block"
        >
          Sección 04
        </motion.span>
        
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
          Inventario, Stock y Proveedores
        </h2>
        
        <p className="text-gray-300 text-lg mb-12 max-w-3xl">
          Control continuo del stock con descuentos automáticos por comandas y gestión 
          inteligente de proveedores para optimizar la cadena de suministro.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/[0.03] backdrop-blur-sm rounded-2xl p-6 border border-white/[0.15] hover:bg-white/[0.05] transition-colors"
          >
            <Package className="w-12 h-12 text-white mb-4" strokeWidth={1.5} />
            <h3 className="text-xl font-semibold text-white mb-3">Descuentos Automáticos</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Cada comanda descuenta automáticamente los ingredientes del inventario 
              según la receta definida para cada plato.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/[0.03] backdrop-blur-sm rounded-2xl p-6 border border-white/[0.15] hover:bg-white/[0.05] transition-colors"
          >
            <Truck className="w-12 h-12 text-white mb-4" strokeWidth={1.5} />
            <h3 className="text-xl font-semibold text-white mb-3">Gestión de Proveedores</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Ingredientes asociados a uno o varios proveedores con plantillas de 
              comunicación rápida y organizada.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/[0.03] backdrop-blur-sm rounded-2xl p-6 border border-white/[0.15] hover:bg-white/[0.05] transition-colors"
          >
            <Bell className="w-12 h-12 text-white mb-4" strokeWidth={1.5} />
            <h3 className="text-xl font-semibold text-white mb-3">Alertas Inteligentes</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Avisos cuando el stock baja de los niveles establecidos para evitar 
              roturas y mejorar la planificación.
            </p>
          </motion.div>
        </div>
      </div>
    </Section>
  );
};

export default InventorySection;
