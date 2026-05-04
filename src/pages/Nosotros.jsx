import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function Nosotros() {
  return (
    <div className="min-h-screen pt-16">
      <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 py-24">
        <div className="container mx-auto px-6 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-bold text-white mb-6">
            Somos Nabla Servicios
          </motion.h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Un equipo especializado en transformar la infraestructura tecnológica de empresas en México.
          </p>
        </div>
      </div>

      <div className="bg-white py-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Nuestra misión</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Creemos que toda empresa, sin importar su tamaño, merece acceso a infraestructura tecnológica 
                de clase empresarial con soporte de primer nivel.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Como Managed Service Provider, tomamos la responsabilidad total de tu tecnología para que 
                tú puedas enfocarte en lo que realmente importa: hacer crecer tu negocio.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="bg-gradient-to-br from-emerald-500 to-indigo-600 rounded-3xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Nuestros valores</h3>
                {['Responsabilidad total sobre tu infraestructura', 'Transparencia en cada proceso y reporte', 'Proactividad antes que reactividad', 'Resultados medibles y comprometidos'].map(v => (
                  <div key={v} className="flex items-start gap-3 mb-3">
                    <span className="w-2 h-2 bg-white rounded-full mt-2 shrink-0" />
                    <span>{v}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="text-center">
            <Link to={createPageUrl('Contacto')}>
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-6 text-lg rounded-xl">
                Trabajemos juntos
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
