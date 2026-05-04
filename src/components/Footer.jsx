import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Linkedin, Facebook } from 'lucide-react';
import { createPageUrl } from '@/utils';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-400 to-indigo-600 flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-base">∇</span>
              </div>
              <span className="text-white font-bold text-lg">Nabla</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              Managed Service Provider especializado en infraestructura y conectividad empresarial en México.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors">
                <Linkedin className="w-4 h-4 text-slate-300" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors">
                <Facebook className="w-4 h-4 text-slate-300" />
              </a>
            </div>
          </div>

          {/* Servicios */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Servicios</h4>
            <ul className="space-y-2.5 text-sm">
              {['Cloud Empresarial','Conectividad SD-WAN','Seguridad Gestionada','Respaldo y Recuperación','Mesa de Ayuda'].map(s => (
                <li key={s}>
                  <Link to={createPageUrl('Servicios')} className="hover:text-white transition-colors">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Empresa</h4>
            <ul className="space-y-2.5 text-sm">
              {[{label:'Acerca de Nabla',page:'Nosotros'},{label:'Modelo de Operación',page:'Modelo'},{label:'Contacto',page:'Contacto'}].map(link => (
                <li key={link.page}>
                  <Link to={createPageUrl(link.page)} className="hover:text-white transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>Av. Río San Joaquín 436, Amp Granada, Miguel Hidalgo, 11529 CDMX</span>
              </li>
              <li>
                <a href="tel:+528127319983" className="flex items-center gap-2.5 hover:text-white transition-colors">
                  <Phone className="w-4 h-4 shrink-0" />+52 81 2731 9983
                </a>
              </li>
              <li>
                <a href="mailto:ventas@nablaservicios.com" className="flex items-center gap-2.5 hover:text-white transition-colors">
                  <Mail className="w-4 h-4 shrink-0" />ventas@nablaservicios.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 shrink-0" />Lunes a Viernes, 9:00 - 18:00
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Nabla Servicios. Todos los derechos reservados.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Aviso de Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Términos de Servicio</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
