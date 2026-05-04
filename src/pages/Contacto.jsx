import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

const contactInfo = [
  { icon: Phone, label: 'Teléfono', value: '+52 81 2731 9983', href: 'tel:+528127319983' },
  { icon: Mail, label: 'Correo electrónico', value: 'ventas@nablaservicios.com', href: 'mailto:ventas@nablaservicios.com' },
  { icon: MapPin, label: 'Ubicación', value: 'Av. Río San Joaquín 436, Amp Granada, Miguel Hidalgo, 11529 CDMX', href: null },
  { icon: Clock, label: 'Horario de atención', value: 'Lunes a Viernes, 9:00 - 18:00', href: null },
];

const expectativas = [
  'Respuesta en menos de 24 horas hábiles',
  'Diagnóstico inicial sin costo ni compromiso',
  'Propuesta clara con alcances y costos definidos',
  'Sin presión de venta, solo asesoría honesta',
];

export default function Contacto() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    nombre: '', email: '', telefono: '', empresa: '',
    tamano: '', servicio: '', mensaje: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `Diagnóstico gratuito - ${form.empresa || form.nombre}`;
    const body = `Nombre: ${form.nombre}\nEmpresa: ${form.empresa}\nEmail: ${form.email}\nTeléfono: ${form.telefono}\nTamaño: ${form.tamano}\nServicio: ${form.servicio}\n\nMensaje:\n${form.mensaje}`;
    window.location.href = `mailto:ventas@nablaservicios.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const set = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  const inputClass = "w-full bg-white border border-slate-200 text-slate-900 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors placeholder:text-slate-400";
  const labelClass = "block text-slate-700 text-sm font-medium mb-1.5";

  return (
    <div className="min-h-screen bg-slate-50 pt-16">
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-6xl mx-auto">
          {sent ? (
            <div className="flex flex-col items-center justify-center py-32 text-center">
              <CheckCircle className="w-20 h-20 text-emerald-500 mb-6" />
              <h2 className="text-3xl font-bold text-slate-900 mb-3">¡Mensaje enviado!</h2>
              <p className="text-slate-500 text-lg">Nos pondremos en contacto contigo en menos de 24 horas hábiles.</p>
            </div>
          ) : (
            <div className="grid lg:grid-cols-5 gap-12">
              {/* Form - 3/5 */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-3">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className={labelClass}>Nombre completo <span className="text-emerald-500">*</span></label>
                      <input type="text" required placeholder="Tu nombre" value={form.nombre} onChange={set('nombre')} className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Correo electrónico <span className="text-emerald-500">*</span></label>
                      <input type="email" required placeholder="tu@empresa.com" value={form.email} onChange={set('email')} className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Teléfono</label>
                      <input type="tel" placeholder="+52 55 0000 0000" value={form.telefono} onChange={set('telefono')} className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Empresa <span className="text-emerald-500">*</span></label>
                      <input type="text" required placeholder="Nombre de tu empresa" value={form.empresa} onChange={set('empresa')} className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Tamaño de empresa</label>
                      <select value={form.tamano} onChange={set('tamano')} className={inputClass}>
                        <option value="">Selecciona una opción</option>
                        <option value="1-10">1 - 10 empleados</option>
                        <option value="11-50">11 - 50 empleados</option>
                        <option value="51-200">51 - 200 empleados</option>
                        <option value="201+">Más de 200 empleados</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>¿En qué te interesa?</label>
                      <select value={form.servicio} onChange={set('servicio')} className={inputClass}>
                        <option value="">Selecciona un servicio</option>
                        <option value="cloud">Cloud Empresarial</option>
                        <option value="sdwan">Conectividad SD-WAN</option>
                        <option value="seguridad">Seguridad Gestionada</option>
                        <option value="respaldo">Respaldo y Recuperación</option>
                        <option value="mesa">Mesa de Ayuda</option>
                        <option value="continuidad">Continuidad Operativa</option>
                        <option value="todo">Todo lo anterior</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>Cuéntanos más sobre tu proyecto <span className="text-emerald-500">*</span></label>
                    <textarea
                      required rows={5}
                      placeholder="Describe brevemente tu situación actual y lo que buscas..."
                      value={form.mensaje} onChange={set('mensaje')}
                      className={`${inputClass} resize-none`}
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg py-4 text-base font-medium">
                    Enviar mensaje
                    <Send className="ml-2 w-4 h-4" />
                  </Button>
                  <p className="text-center text-slate-400 text-xs">
                    Al enviar este formulario, aceptas nuestra política de privacidad.
                  </p>
                </form>
              </motion.div>

              {/* Info panel - 2/5 */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="lg:col-span-2 space-y-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-1">Información de contacto</h2>
                  <p className="text-slate-500 text-sm">Estamos aquí para ayudarte. Elige el canal que prefieras.</p>
                </div>

                {contactInfo.map(item => (
                  <div key={item.label} className="bg-white rounded-xl p-5 border border-slate-200 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-slate-500 text-xs mb-0.5">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-slate-900 font-semibold text-sm hover:text-emerald-600 transition-colors">{item.value}</a>
                      ) : (
                        <p className="text-slate-900 font-semibold text-sm">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}

                <div className="bg-slate-900 rounded-xl p-6">
                  <h3 className="text-white font-bold mb-4">¿Qué puedes esperar?</h3>
                  <ul className="space-y-3">
                    {expectativas.map(e => (
                      <li key={e} className="flex items-start gap-3 text-slate-300 text-sm">
                        <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                        {e}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
