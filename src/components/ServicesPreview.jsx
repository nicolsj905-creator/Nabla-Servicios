import React from 'react';
import { motion } from 'framer-motion';
import { Server, Globe, Shield, Database, Headphones, RefreshCw, ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const services = [
  {
    icon: Server,
    title: "Cloud Empresarial",
    description: "Infraestructura de cómputo escalable y administrada. Servidores virtuales, bases de datos y aplicaciones en la nube.",
    gradient: "from-emerald-500 to-teal-600"
  },
  {
    icon: Globe,
    title: "Conectividad SD-WAN",
    description: "Redes definidas por software que conectan tus sucursales con rendimiento óptimo y costos controlados.",
    gradient: "from-indigo-500 to-purple-600"
  },
  {
    icon: Shield,
    title: "Seguridad Gestionada",
    description: "Firewall, antivirus, detección de amenazas y respuesta ante incidentes bajo gestión continua.",
    gradient: "from-violet-500 to-fuchsia-600"
  },
  {
    icon: Database,
    title: "Respaldo y Recuperación",
    description: "Copias de seguridad automatizadas con planes de recuperación ante desastres probados.",
    gradient: "from-blue-500 to-cyan-600"
  },
  {
    icon: Headphones,
    title: "Mesa de Ayuda",
    description: "Soporte técnico especializado para tus usuarios con tiempos de respuesta garantizados.",
    gradient: "from-rose-500 to-orange-600"
  },
  {
    icon: RefreshCw,
    title: "Continuidad Operativa",
    description: "Planes de contingencia y recuperación que garantizan que tu negocio nunca se detenga.",
    gradient: "from-amber-500 to-yellow-600"
  }
];

export default function ServicesPreview() {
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
            Nuestros servicios
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            Soluciones integrales para
            <br />
            <span className="text-emerald-600">empresas que crecen</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 max-w-2xl mx-auto"
          >
            Desde la infraestructura básica hasta soluciones avanzadas de continuidad, 
            tenemos lo que tu empresa necesita.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative p-8 rounded-2xl bg-slate-50 hover:bg-white border border-transparent hover:border-slate-200 hover:shadow-2xl transition-all duration-500"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 shadow-lg`}>
                <service.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-4">{service.description}</p>
              <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight className="w-5 h-5 text-emerald-600" />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link to={createPageUrl('Servicios')}>
            <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-emerald-600/25">
              Ver todos los servicios
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}