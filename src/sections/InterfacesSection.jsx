import Section from '../components/Section';
import { motion } from 'framer-motion';
import { Monitor, QrCode, MapPin } from 'lucide-react';

const InterfacesSection = () => {
  return (
    <Section id="interfaces">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="order-2 md:order-1"
        >
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-white/10 to-white/5 rounded-2xl p-6 border border-white/[0.15] hover:border-white/20 transition-colors">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-white/10 p-3 rounded-lg">
                  <Monitor className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-white font-semibold">Web Pública</h4>
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  Información general e imágenes del restaurante
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  Carta online actualizada en tiempo real
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  Sistema de reservas integrado
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  Ubicación con Google Maps
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-white/10 to-white/5 rounded-2xl p-6 border border-white/[0.15] hover:border-white/20 transition-colors">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-white/10 p-3 rounded-lg">
                  <QrCode className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-white font-semibold">Carta Digital QR</h4>
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  Acceso desde cualquier móvil sin instalar apps
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  Configuración dinámica por hora/pase
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  Platos, precios, descripciones y alérgenos
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  Sincronización automática con carta real
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        <div className="order-1 md:order-2">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-sm text-gray-400 uppercase tracking-widest mb-4 block"
          >
            Sección 09
          </motion.span>
          
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Interfaces Orientadas al Cliente
          </h2>
          
          <p className="text-gray-300 text-lg mb-8">
            Presencia digital completa para el restaurante con web pública profesional 
            y carta digital accesible desde cualquier dispositivo.
          </p>

          <div className="flex items-center gap-4 text-gray-400">
            <MapPin className="w-5 h-5" />
            <span className="text-sm">Integración completa con Google Maps y SEO optimizado</span>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default InterfacesSection;
