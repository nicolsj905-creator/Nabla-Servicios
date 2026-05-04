import React from 'react';
import { motion } from 'framer-motion';
import { Server, Globe, Shield, Database, Headphones, RefreshCw, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const services = [
  {
    icon: Server,
    title: "Cloud Empresarial",
    description: "Infraestructura de cómputo escalable y administrada. Servidores virtuales, bases de datos y aplicaciones en la nube con alta disponibilidad y rendimiento optimizado.",
    gradient: "from-emerald-500 to-teal-600",
    features: ["Servidores virtuales gestionados", "Alta disponibilidad 99.9%", "Escalamiento automático", "Respaldo incluido"]
  },
  {
    icon: Globe,
    title: "Conectividad SD-WAN",
    description: "Redes definidas por software que conectan tus sucursales con rendimiento óptimo y costos controlados.",
    gradient: "from-indigo-500 to-purple-600",
    features: ["Conexión multi-sitio", "Failover automático", "QoS para aplicaciones críticas", "Visibilidad centralizada"]
  },
  {
    icon: Shield,
    title: "Seguridad Gestionada",
    description: "Firewall, antivirus, detección de amenazas y respuesta ante incidentes bajo gestión continua.",
    gradient: "from-violet-500 to-fuchsia-600",
    features: ["Firewall de próxima generación", "Detección de intrusiones", "Respuesta a incidentes 24/7", "Informes ejecutivos mensuales"]
  },
  {
    icon: Database,
    title: "Respaldo y Recuperación",
    description: "Copias de seguridad automatizadas con planes de recuperación ante desastres probados.",
    gradient: "from-blue-500 to-cyan-600",
    features: ["Respaldos automáticos diarios", "RTO < 4 horas", "Pruebas de recuperación trimestrales", "Almacenamiento offsite cifrado"]
  },
  {
    icon: Headphones,
    title: "Mesa de Ayuda",
    description: "Soporte técnico especializado para tus usuarios con tiempos de respuesta garantizados.",
    gradient: "from-rose-500 to-orange-600",
    features: ["Atención por ticket y teléfono", "SLA garantizado < 15 min críticos", "Técnicos certificados", "Portal de autoservicio"]
  },
  {
    icon: RefreshCw,
    title: "Continuidad Operativa",
    description: "Planes de contingencia y recuperación que garantizan que tu negocio nunca se detenga.",
    gradient: "from-amber-500 to-yellow-600",
    features: ["Plan de continuidad documentado", "Sitio alterno de operaciones", "Simulacros anuales", "Coordinación con seguros"]
  }
];

export default function Servicios() {
  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 py-24">
        <div className="container mx-auto px-6 text-center">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-emerald-400 font-medium block mb-4">
            Nuestros servicios
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-bold text-white mb-6">
            Soluciones completas para
            <br />
            <span className="bg-gradient-to-r from-emerald-400 to-indigo-400 bg-clip-text text-transparent">
              tu infraestructura
            </span>
          </motion.h1>
        </div>
      </div>

      {/* Services grid */}
      <div className="container mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl border border-slate-200 hover:shadow-xl transition-all"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 shadow-lg`}>
                <service.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 mb-6">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-slate-600 text-sm">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link to={createPageUrl('Contacto')}>
            <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-6 text-lg rounded-xl">
              Solicitar diagnóstico gratuito
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
