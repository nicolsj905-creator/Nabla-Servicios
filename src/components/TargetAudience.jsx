import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Users, MapPin, Briefcase } from 'lucide-react';

const audiences = [
  {
    icon: Building2,
    title: "Empresas sin IT interno",
    description: "No tienes departamento de tecnología pero necesitas infraestructura confiable. Nosotros somos tu equipo de IT externo.",
    highlight: "Somos tu departamento de TI"
  },
  {
    icon: Users,
    title: "Equipos IT que necesitan apoyo",
    description: "Tienes personal técnico pero requieres soporte especializado o escalar capacidades sin contratar más gente.",
    highlight: "Extendemos tu equipo"
  },
  {
    icon: MapPin,
    title: "Empresas con múltiples sedes",
    description: "Oficinas, sucursales o puntos de venta distribuidos que necesitan estar conectados de forma segura.",
    highlight: "Conectamos tus ubicaciones"
  },
  {
    icon: Briefcase,
    title: "Negocios en crecimiento",
    description: "Tu empresa crece y la tecnología debe seguir el ritmo. Infraestructura que escala contigo.",
    highlight: "Crecemos contigo"
  }
];

export default function TargetAudience() {
  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-emerald-600 font-medium mb-4 block"
          >
            ¿Es Nabla para ti?
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            Trabajamos con empresas
            <br />
            <span className="text-emerald-600">que valoran su operación</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {audiences.map((audience, index) => (
            <motion.div
              key={audience.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative p-8 rounded-2xl bg-white border border-slate-200 hover:border-emerald-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="absolute -top-4 left-8">
                <span className="px-4 py-1.5 bg-emerald-600 text-white text-sm font-medium rounded-full shadow-lg">
                  {audience.highlight}
                </span>
              </div>
              <div className="mt-4">
                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mb-4">
                  <audience.icon className="w-6 h-6 text-slate-700" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{audience.title}</h3>
                <p className="text-slate-600 leading-relaxed">{audience.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}