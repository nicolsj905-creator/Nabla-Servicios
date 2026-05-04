import React from 'react';
import { motion } from 'framer-motion';
import { Check, X, ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const comparisons = [
  {
    traditional: "Múltiples proveedores para cada servicio",
    nabla: "Un solo responsable de toda tu infraestructura"
  },
  {
    traditional: "Soporte reactivo cuando algo falla",
    nabla: "Monitoreo proactivo 24/7 que previene fallas"
  },
  {
    traditional: "Costos impredecibles y facturas sorpresa",
    nabla: "Modelo de inversión mensual predecible"
  },
  {
    traditional: "Tiempos de respuesta variables",
    nabla: "SLAs garantizados con penalizaciones"
  },
  {
    traditional: "Tecnología obsoleta por falta de actualización",
    nabla: "Infraestructura siempre actualizada y optimizada"
  }
];

export default function DifferentiatorSection() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-emerald-600 font-medium mb-4 block"
          >
            La diferencia
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            No es lo mismo tener proveedores
            <br />
            <span className="text-emerald-600">que tener un aliado tecnológico</span>
          </motion.h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden"
        >
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-10 bg-slate-100">
              <h3 className="text-lg font-bold text-slate-500 mb-6 flex items-center gap-2">
                <X className="w-5 h-5 text-red-500" />
                Modelo tradicional
              </h3>
              <ul className="space-y-4">
                {comparisons.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-slate-600">
                    <span className="w-2 h-2 bg-red-400 rounded-full mt-2 shrink-0" />
                    {item.traditional}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-8 md:p-10 bg-gradient-to-br from-emerald-600 to-emerald-700">
              <h3 className="text-lg font-bold text-emerald-100 mb-6 flex items-center gap-2">
                <Check className="w-5 h-5 text-white" />
                Modelo Nabla
              </h3>
              <ul className="space-y-4">
                {comparisons.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-white">
                    <Check className="w-5 h-5 text-emerald-200 mt-0.5 shrink-0" />
                    {item.nabla}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-12"
        >
          <Link to={createPageUrl('Modelo')}>
            <Button size="lg" variant="outline" className="border-slate-300 hover:bg-slate-900 hover:text-white hover:border-slate-900 px-8 py-6 text-lg rounded-xl transition-all">
              Conocer nuestro modelo de operación
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}