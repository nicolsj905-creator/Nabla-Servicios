import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: "99.9%", label: "Disponibilidad garantizada", description: "SLA comprometido" },
  { value: "< 15 min", label: "Tiempo de respuesta", description: "Para incidentes críticos" },
  { value: "24/7", label: "Monitoreo continuo", description: "Todo el año" },
  { value: "100%", label: "Clientes satisfechos", description: "Renovaciones anuales" }
];

export default function StatsSection() {
  return (
    <section className="py-20 bg-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <p className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-emerald-400 to-indigo-400 bg-clip-text text-transparent mb-2">
                {stat.value}
              </p>
              <p className="text-white font-semibold text-lg mb-1">{stat.label}</p>
              <p className="text-slate-400 text-sm">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}