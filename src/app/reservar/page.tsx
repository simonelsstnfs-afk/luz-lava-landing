"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function Reservar() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    tipoServicio: "editorial",
    fecha: "",
    mensaje: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulamos una llamada de red de alta gama
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        nombre: "",
        email: "",
        telefono: "",
        tipoServicio: "editorial",
        fecha: "",
        mensaje: "",
      });
    }, 1800);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Main Content */}
      <section className="pt-40 pb-24 px-6 md:px-12 max-w-7xl mx-auto w-full flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* Column 1: Info and Branding */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="font-label text-[10px] tracking-[0.4em] uppercase text-primary mb-4">
              Contacto y Reservas
            </p>
            <h1 className="text-4xl md:text-6xl font-headline font-bold text-white mb-8 leading-tight">
              Inicie su <br /><span className="italic font-normal text-primary">Viaje Visual</span>
            </h1>
            <p className="text-on-surface-variant font-headline text-lg italic opacity-85 leading-relaxed mb-12">
              Las plazas son estrictamente limitadas para mantener el compromiso de exclusividad y la calidad artesanal de cada entrega. Hablemos de su idea.
            </p>

            <div className="w-12 h-[1px] bg-primary mb-12" />

            <div className="flex flex-col gap-8">
              <div className="flex items-start gap-4">
                <span className="text-primary mt-1">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </span>
                <div>
                  <h4 className="font-headline font-bold text-white text-base">Línea Directa</h4>
                  <p className="text-sm text-on-surface-variant mt-1 font-label">+34 922 456 789</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-primary mt-1">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </span>
                <div>
                  <h4 className="font-headline font-bold text-white text-base">Atelier Digital</h4>
                  <p className="text-sm text-on-surface-variant mt-1 font-label">estudio@luzylava.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-primary mt-1">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
                <div>
                  <h4 className="font-headline font-bold text-white text-base">Ubicación</h4>
                  <p className="text-sm text-on-surface-variant mt-1 font-headline italic">Adeje, Tenerife, Islas Canarias</p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Booking Form */}
          <div className="lg:col-span-7">
            <div className="liquid-glass p-8 md:p-12 rounded-2xl border border-white/5 shadow-2xl relative overflow-hidden">
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col gap-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="nombre" className="font-label text-[10px] tracking-widest uppercase text-white/60">
                          Nombre Completo *
                        </label>
                        <input
                          type="text"
                          id="nombre"
                          name="nombre"
                          required
                          value={formData.nombre}
                          onChange={handleChange}
                          className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors font-headline"
                          placeholder="p. ej. Sofía Alayón"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="font-label text-[10px] tracking-widest uppercase text-white/60">
                          Correo Electrónico *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors font-headline"
                          placeholder="sofia@ejemplo.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="telefono" className="font-label text-[10px] tracking-widest uppercase text-white/60">
                          Teléfono de Contacto
                        </label>
                        <input
                          type="tel"
                          id="telefono"
                          name="telefono"
                          value={formData.telefono}
                          onChange={handleChange}
                          className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors font-headline"
                          placeholder="+34 600 000 000"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor="tipoServicio" className="font-label text-[10px] tracking-widest uppercase text-white/60">
                          Tipo de Sesión *
                        </label>
                        <select
                          id="tipoServicio"
                          name="tipoServicio"
                          value={formData.tipoServicio}
                          onChange={handleChange}
                          className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors font-headline appearance-none"
                        >
                          <option value="editorial" className="bg-background text-white">Editorial & Alta Costura</option>
                          <option value="romance" className="bg-background text-white">Historias de Amor Volcánico</option>
                          <option value="retrato" className="bg-background text-white">Retrato Singular & Autor</option>
                          <option value="personalizado" className="bg-background text-white">Proyecto Exclusivo / Otro</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="fecha" className="font-label text-[10px] tracking-widest uppercase text-white/60">
                        Fecha Tentativa de la Sesión
                      </label>
                      <input
                        type="date"
                        id="fecha"
                        name="fecha"
                        value={formData.fecha}
                        onChange={handleChange}
                        className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors font-headline"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="mensaje" className="font-label text-[10px] tracking-widest uppercase text-white/60">
                        Cuéntenos su visión *
                      </label>
                      <textarea
                        id="mensaje"
                        name="mensaje"
                        required
                        rows={5}
                        value={formData.mensaje}
                        onChange={handleChange}
                        className="bg-white/5 border border-white/10 rounded-lg px-4 py-4 text-white focus:outline-none focus:border-primary transition-colors font-headline resize-none"
                        placeholder="Describa el concepto, la idea artística o cualquier detalle especial que desee que capturemos..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-5 rounded-lg metallic-gradient text-on-primary font-label font-bold uppercase tracking-widest text-sm shadow-[0_10px_30px_rgba(202,138,4,0.2)] hover:shadow-[0_15px_40px_rgba(202,138,4,0.4)] hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none mt-4 flex items-center justify-center gap-3"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Procesando...
                        </>
                      ) : (
                        "Enviar Solicitud de Reserva"
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", duration: 0.6 }}
                    className="flex flex-col items-center justify-center text-center py-16"
                  >
                    <div className="w-20 h-20 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary mb-8 animate-pulse">
                      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-3xl font-headline font-bold text-white mb-4">¡Solicitud Recibida!</h3>
                    <p className="text-on-surface-variant font-headline text-lg italic opacity-85 leading-relaxed max-w-md mb-10">
                      Su mensaje ha sido enviado con éxito a nuestro atelier. Nos pondremos en contacto con usted en un plazo máximo de 24 horas laborables para coordinar los detalles.
                    </p>
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="px-8 py-4 rounded-full liquid-glass text-white font-label font-bold text-xs uppercase tracking-widest hover:bg-white/5 transition-colors"
                    >
                      Enviar otra consulta
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}
