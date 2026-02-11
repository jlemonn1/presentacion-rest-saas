import Section from '../components/Section';
import { motion } from 'framer-motion';
import { ClipboardList, Smartphone, XCircle } from 'lucide-react';

const OperationsSection = () => {
  return (
    <Section id="operations">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-sm text-gray-400 uppercase tracking-widest mb-4 block"
          >
            Sección 07
          </motion.span>
          
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Operativa de Sala y Comandas
          </h2>
          
          <p className="text-gray-300 text-lg mb-8">
            App de camareros diseñada para uso rápido y eficiente durante el servicio, 
            con control estricto de permisos y gestión de comandas en tiempo real.
          </p>

          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white/[0.03] rounded-xl p-5 border border-white/[0.15] hover:bg-white/[0.05] transition-colors"
            >
              <div className="flex items-start gap-4">
                <Smartphone className="w-8 h-8 text-white mt-1" />
                <div>
                  <h4 className="text-white font-semibold mb-2">App Optimizada para Servicio</h4>
                  <p className="text-gray-400 text-sm">
                    Desde PDA o móvil: abrir mesas, tomar comandas y enviar directamente 
                    a cocina con impresión o visualización en pantalla.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/[0.03] rounded-xl p-5 border border-white/[0.15] hover:bg-white/[0.05] transition-colors"
            >
              <div className="flex items-start gap-4">
                <ClipboardList className="w-8 h-8 text-white mt-1" />
                <div>
                  <h4 className="text-white font-semibold mb-2">Flujo de Comandas</h4>
                  <p className="text-gray-400 text-sm">
                    Envío instantáneo a cocina, seguimiento de estados y organización 
                    por prioridad y tiempo de preparación.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white/[0.03] rounded-xl p-5 border border-white/[0.15] hover:bg-white/[0.05] transition-colors"
            >
              <div className="flex items-start gap-4">
                <XCircle className="w-8 h-8 text-white mt-1" />
                <div>
                  <h4 className="text-white font-semibold mb-2">Control de Cancelaciones</h4>
                  <p className="text-gray-400 text-sm">
                    Los camareros solicitan cancelaciones y el gerente recibe notificación 
                    para aprobar o rechazar, manteniendo el control sin ralentizar.
                  </p>
                </div>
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
            <div className="bg-white/[0.03] rounded-lg p-4 border-l-4 border-green-500 hover:bg-white/[0.05] transition-colors">
              <div className="flex justify-between items-center">
                <span className="text-white font-medium">Mesa 12 - Comanda #45</span>
                <span className="text-green-400 text-sm">En preparación</span>
              </div>
              <div className="text-gray-400 text-sm mt-1">2x Paella Valenciana, 1x Ensalada</div>
            </div>
            
            <div className="bg-white/[0.03] rounded-lg p-4 border-l-4 border-yellow-500 hover:bg-white/[0.05] transition-colors">
              <div className="flex justify-between items-center">
                <span className="text-white font-medium">Mesa 8 - Comanda #46</span>
                <span className="text-yellow-400 text-sm">Pendiente</span>
              </div>
              <div className="text-gray-400 text-sm mt-1">3x Solomillo, 2x Vino Tinto</div>
            </div>
            
            <div className="bg-white/[0.03] rounded-lg p-4 border-l-4 border-blue-500 hover:bg-white/[0.05] transition-colors">
              <div className="flex justify-between items-center">
                <span className="text-white font-medium">Mesa 15 - Comanda #44</span>
                <span className="text-blue-400 text-sm">Lista</span>
              </div>
              <div className="text-gray-400 text-sm mt-1">1x Tarta de Queso, 2x Café</div>
            </div>
            
            <div className="bg-red-500/[0.08] rounded-lg p-4 border-l-4 border-red-500 hover:bg-red-500/[0.12] transition-colors">
              <div className="flex justify-between items-center">
                <span className="text-white font-medium">Mesa 3 - Solicitud Cancelación</span>
                <span className="text-red-400 text-sm">Pendiente Aprobación</span>
              </div>
              <div className="text-gray-400 text-sm mt-1">1x Paella - Cliente cambió de opinión</div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};

export default OperationsSection;
