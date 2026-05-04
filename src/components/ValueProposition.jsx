import React from 'react';
import { motion } from 'framer-motion';
import { Server, Network, ShieldCheck, HeadsetIcon, Clock, BarChart3 } from 'lucide-react';

const features = [
  {
    icon: Server,
    title: "Infraestructura administrada",
    description: "Servidores, almacenamiento y cómputo bajo gestión continua. Sin preocupaciones técnicas.",
    color: "emerald"
  },
  {
    icon: Network,
    title: "Conectividad empresarial",
    description: "SD-WAN, VPN y enlaces dedicados que conectan todas tus sucursales de forma segura.",
    color: "indigo"
  },
  {
    icon: ShieldCheck,
    title: "Seguridad proactiva",
    description: "Protección perimetral, monitoreo de amenazas y respuesta ante incidentes.",
    color: "violet"
  },
  {
    icon: HeadsetIcon,
    title: "Soporte especializado",
    description: "Mesa de ayuda con técnicos certificados que conocen tu infraestructura.",
    color: "blue"
  },
  {
    icon: Clock,
    title: "Respaldo automatizado",
    description: "Copias de seguridad programadas y recuperación garantizada ante cualquier evento.",
    color: "cyan"
  },
  {
    icon: BarChart3,
    title: "Reportes ejecutivos",
    description: "Visibilidad completa del estado de tu infraestructura y métricas de servicio.",
    color: "rose"
  }
];

const colorMap = {
  emerald: "bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white",
  indigo: "bg-indigo-500/10 text-indigo-500 group-hover:bg-indigo-500 group-hover:text-white",
  violet: "bg-violet-500/10 text-violet-500 group-hover:bg-violet-500 group-hover:text-white",
  blue: "bg-blue-500/10 text-blue-500 group-hover:bg-blue-500 group-hover:text-white",
  cyan: "bg-cyan-500/10 text-cyan-500 group-hover:bg-cyan-500 group-hover:text-white",
  rose: "bg-rose-500/10 text-rose-500 group-hover:bg-rose-500 group-hover:text-white"
};

export default function ValueProposition() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-emerald-600 font-medium mb-4 block"
          >
            ¿Por qué elegirnos?
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            Un proveedor.
            <span className="text-emerald-600"> Múltiples soluciones.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 max-w-2xl mx-auto"
          >
            Eliminamos la complejidad de gestionar múltiples proveedores. 
            Toda tu infraestructura tecnológica bajo una sola responsabilidad.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-2xl border border-slate-200 hover:border-slate-300 hover:shadow-xl transition-all duration-300 bg-white"
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 ${colorMap[feature.color]}`}>
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}