import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import DifferentiatorSection from '@/components/DifferentiatorSection';

const steps = [
  { step: "01", title: "Diagnóstico gratuito", desc: "Evaluamos tu infraestructura actual sin costo. Identificamos brechas, riesgos y oportunidades de mejora." },
  { step: "02", title: "Propuesta personalizada", desc: "Diseñamos un plan adaptado a tus necesidades y presupuesto. Sin soluciones genéricas." },
  { step: "03", title: "Onboarding estructurado", desc: "Migramos y documentamos tu infraestructura en las primeras semanas. Sin interrupciones operativas." },
  { step: "04", title: "Gestión continua", desc: "Monitoreo 24/7, mantenimiento preventivo y soporte especializado mes a mes." },
  { step: "05", title: "Reportes y mejora", desc: "Reportes mensuales con métricas de servicio y recomendaciones de optimización continua." },
];

export default function Modelo() {
  return (
    <div className="min-h-screen pt-16">
      <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 py-24">
        <div className="container mx-auto px-6 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-bold text-white mb-6">
            Nuestro modelo de
            <span className="bg-gradient-to-r from-emerald-400 to-indigo-400 bg-clip-text text-transparent"> operación</span>
          </motion.h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Un proceso claro y predecible para que tu tecnología siempre esté bajo control.
          </p>
        </div>
      </div>

      {/* Steps */}
      <div className="bg-white py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 mb-12"
              >
                <div className="shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                    <span className="text-white font-bold text-lg">{step.step}</span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-0.5 h-12 bg-emerald-200 mx-auto mt-2" />
                  )}
                </div>
                <div className="pb-4">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-slate-600">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to={createPageUrl('Contacto')}>
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-6 text-lg rounded-xl">
                Iniciar mi diagnóstico
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <DifferentiatorSection />
    </div>
  );
}
