import Section from '../components/Section';
import { motion } from 'framer-motion';
import { Utensils, TrendingUp, AlertCircle } from 'lucide-react';

const MenuSection = () => {
  return (
    <Section id="menu">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-sm text-gray-400 uppercase tracking-widest mb-4 block"
          >
            Sección 03
          </motion.span>
          
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Gestión de Carta y Control de Costes
          </h2>
          
          <p className="text-gray-300 text-lg mb-8">
            La carta es el núcleo del sistema. Cada producto se organiza por categorías 
            con ingredientes y cantidades definidas, permitiendo un control total de costes 
            y rentabilidad en tiempo real.
          </p>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="flex items-start gap-4"
            >
              <div className="bg-white/10 p-3 rounded-lg">
                <Utensils className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Recetas Detalladas</h4>
                <p className="text-gray-400 text-sm">Ingredientes por unidades, peso o volumen con cálculo automático de costes</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-start gap-4"
            >
              <div className="bg-white/10 p-3 rounded-lg">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Análisis de Rentabilidad</h4>
                <p className="text-gray-400 text-sm">Información clara sobre márgenes y rentabilidad de cada plato</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-start gap-4"
            >
              <div className="bg-white/10 p-3 rounded-lg">
                <AlertCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Sincronización Total</h4>
                <p className="text-gray-400 text-sm">Alérgenos, precios y descripciones sincronizados en TPV, app y web</p>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-white/10 to-white/5 rounded-3xl p-8 border border-white/20 shadow-lg shadow-black/20"
        >
          <div className="space-y-3">
            <div className="bg-white/[0.03] rounded-xl p-4 border border-white/[0.15] hover:bg-white/[0.06] transition-colors">
              <div className="flex justify-between items-center mb-2">
                <span className="text-white font-medium">Paella Valenciana</span>
                <span className="text-green-400 font-bold">18.50€</span>
              </div>
              <div className="text-gray-400 text-sm">
                Coste: 6.20€ | Margen: 66%
              </div>
            </div>
            
            <div className="bg-white/[0.03] rounded-xl p-4 border border-white/[0.15] hover:bg-white/[0.06] transition-colors">
              <div className="flex justify-between items-center mb-2">
                <span className="text-white font-medium">Solomillo Wellington</span>
                <span className="text-green-400 font-bold">24.90€</span>
              </div>
              <div className="text-gray-400 text-sm">
                Coste: 9.80€ | Margen: 61%
              </div>
            </div>
            
            <div className="bg-white/[0.03] rounded-xl p-4 border border-white/[0.15] hover:bg-white/[0.06] transition-colors">
              <div className="flex justify-between items-center mb-2">
                <span className="text-white font-medium">Tarta de Queso</span>
                <span className="text-green-400 font-bold">7.50€</span>
              </div>
              <div className="text-gray-400 text-sm">
                Coste: 2.10€ | Margen: 72%
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};

export default MenuSection;
