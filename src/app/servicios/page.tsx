"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const services = [
  {
    id: 1,
    title: "Editorial & Alta Costura",
    description: "Para marcas, diseñadores o retratos de autor que buscan narrativas visuales de alta gama en las localizaciones geológicas más espectaculares de Tenerife.",
    price: "Desde 1.200€",
    features: [
      "Consultoría de dirección de arte y estilismo previa",
      "Hasta 6 horas de sesión en localizaciones volcánicas exclusivas",
      "30 imágenes retocadas digitalmente a nivel editorial de alta gama",
      "Derechos de uso comercial completo para la marca",
      "Entrega en galería digital privada y pendrive físico de madera"
    ],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtZ11Jrn3MELKK2QyEJYlTDY2ngfu2IxHFv-rlzq1F4gHHMrLwhaTfHfu4PE95vxFOEFzZlW531rAulQnRaPaYyRxl4hoP0dRG4bvUppKNHKkAPgxrSyyuuo0e643-k3KJhHcp10Du6abGOAtgvK7sxrEaJ9B3t_Yq6R7LlZDUoqXL1MVRu_EZx38VTlF3EjzWoXplhaIz83azG1MFcXo_JhZv9zRJqn-YPA0qo2vLFKbVdxYjoSfHmbUrBj-dUvSJ9qE3knty4PQ",
    popular: true
  },
  {
    id: 2,
    title: "Historias de Amor Volcánico",
    description: "Sesiones de pareja, prebodas y elopements íntimos bajo la luz dorada de las Islas Canarias. Capturamos la complicidad pura rodeados de basalto y mar.",
    price: "Desde 850€",
    features: [
      "Planificación de ruta por spots secretos y atardeceres mágicos",
      "3 horas de sesión fotográfica sin prisas",
      "50 imágenes con nuestra firma de color analógica/cálida",
      "Slide-show de video musical con los momentos más íntimos",
      "Impresión de 10 copias fine-art en papel de algodón"
    ],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqfH2bQZL0D02nEGSPg4eDUawSPwLSekqYLxJA15feJU23Yr3ESzp68zfbq9i2BOian2FGvV8i5vYg71v8IGbg9ywuqDylR_Nmb0mrug5UOvtnSy6PZHfCheJ13KdSB6sVBXgR5xLyymyMELbbw6xXO_ZpN23siMkoTkvQRYrR_Y5P4-NeAXa1Vth8nJpWWAynSV_APOFv2s6tTW52Gl1zfxB77ih5AIRXz48k45Avdy1Fr2DbJZpGhDygYfaGj6zNIq8vtJ_0CLE",
    popular: false
  },
  {
    id: 3,
    title: "Retrato Singular & Corporativo",
    description: "Sesiones individuales para profesionales, artistas o creadores que desean un portafolio de retratos sofisticado, auténtico y con una iluminación impecable.",
    price: "Desde 450€",
    features: [
      "Sesión en estudio o localización urbana de lujo",
      "2 horas de shooting con múltiples cambios de vestuario",
      "15 retratos finales pulidos meticulosamente",
      "Formatos optimizados para web, LinkedIn y prensa editorial",
      "Asesoramiento de pose y expresión natural"
    ],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtZ11Jrn3MELKK2QyEJYlTDY2ngfu2IxHFv-rlzq1F4gHHMrLwhaTfHfu4PE95vxFOEFzZlW531rAulQnRaPaYyRxl4hoP0dRG4bvUppKNHKkAPgxrSyyuuo0e643-k3KJhHcp10Du6abGOAtgvK7sxrEaJ9B3t_Yq6R7LlZDUoqXL1MVRu_EZx38VTlF3EjzWoXplhaIz83azG1MFcXo_JhZv9zRJqn-YPA0qo2vLFKbVdxYjoSfHmbUrBj-dUvSJ9qE3knty4PQ",
    popular: false
  }
];

const testimonials = [
  {
    id: 1,
    quote: "Trabajar con LUZ & LAVA ha elevado por completo la imagen de nuestra marca resort. Lograron captar la textura de las rocas y el brillo del atardecer de una forma que parece pura poesía. Absolutamente excepcionales.",
    author: "Elena de Borbón",
    role: "Directora de Marketing en Abama Luxury Residences"
  },
  {
    id: 2,
    quote: "No queríamos fotos de boda tradicionales. Buscábamos algo artístico, con fuerza y carácter. La sesión en el Teide superó todas nuestras expectativas. Capturaron nuestra esencia con una majestuosidad volcánica.",
    author: "Marc & Sofia",
    role: "Elopement en Tenerife"
  }
];

export default function Services() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 md:px-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent opacity-50 -z-10" />
        <div className="max-w-4xl mx-auto">
          <p className="font-label text-[10px] tracking-[0.4em] uppercase text-primary mb-4">
            Servicios Exclusivos
          </p>
          <h1 className="text-5xl md:text-7xl font-headline font-bold text-white mb-6">
            Experiencias de Fotografía <br /><span className="italic font-normal text-primary">a Medida</span>
          </h1>
          <p className="text-on-surface-variant font-headline text-lg md:text-xl italic max-w-2xl mx-auto opacity-80 leading-relaxed">
            Fusionamos la sofisticación de la fotografía editorial con la fuerza indómita del paisaje canario para crear obras eternas.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto w-full">
        <div className="flex flex-col gap-24">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className={`flex flex-col lg:flex-row items-stretch gap-12 lg:gap-20 ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Service Image */}
              <div className="w-full lg:w-1/2 relative min-h-[400px] lg:min-h-auto rounded-2xl overflow-hidden shadow-2xl border border-white/5 group">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105 brightness-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                {service.popular && (
                  <div className="absolute top-6 left-6 z-10 px-4 py-2 rounded-full bg-primary/20 backdrop-blur-md border border-primary/30 text-primary text-[10px] font-label uppercase tracking-widest">
                    Más Solicitado
                  </div>
                )}
              </div>

              {/* Service Details */}
              <div className="w-full lg:w-1/2 flex flex-col justify-center">
                <div className="flex justify-between items-start mb-6">
                  <h2 className="text-3xl md:text-4xl font-headline font-bold text-white leading-tight">
                    {service.title}
                  </h2>
                  <span className="text-xl md:text-2xl font-label font-bold text-primary whitespace-nowrap ml-4">
                    {service.price}
                  </span>
                </div>

                <p className="text-on-surface-variant font-headline text-lg italic opacity-85 leading-relaxed mb-8">
                  {service.description}
                </p>

                <div className="w-full h-[1px] bg-white/10 mb-8" />

                <h3 className="font-label text-[11px] tracking-widest text-primary uppercase mb-4">¿Qué incluye la experiencia?</h3>
                <ul className="flex flex-col gap-3 mb-10">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-white/80 font-headline leading-relaxed">
                      <span className="text-primary mt-1">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/reservar"
                  className="inline-block px-10 py-4 rounded-full text-center metallic-gradient text-on-primary font-label font-bold text-xs uppercase tracking-wider hover:shadow-[0_8px_30px_rgba(202,138,4,0.3)] hover:-translate-y-0.5 transition-all self-start"
                >
                  Reservar Sesión
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 px-6 md:px-12 bg-surface relative overflow-hidden border-y border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(202,138,4,0.05),transparent)] -z-10" />
        <div className="max-w-5xl mx-auto">
          <p className="font-label text-[10px] tracking-[0.4em] uppercase text-primary text-center mb-12">
            Testimonios
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {testimonials.map((test) => (
              <div key={test.id} className="liquid-glass p-10 rounded-2xl border border-white/5 shadow-lg flex flex-col justify-between">
                <p className="text-on-surface-variant font-headline text-lg italic opacity-85 leading-relaxed mb-8 relative">
                  <span className="text-5xl text-primary/20 absolute -top-4 -left-4 font-serif">&ldquo;</span>
                  {test.quote}
                </p>
                <div>
                  <h4 className="font-headline font-bold text-white text-lg">{test.author}</h4>
                  <p className="font-label text-[10px] text-primary uppercase tracking-widest mt-1">{test.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 px-6 md:px-12 text-center relative">
        <div className="max-w-4xl mx-auto z-10 relative">
          <p className="font-label text-[10px] uppercase tracking-[0.4em] text-primary mb-8">¿Tiene una visión única?</p>
          <h2 className="text-5xl md:text-7xl font-headline font-bold text-white mb-8 leading-tight">
            Creamos Proyectos <br /> <span className="italic font-normal text-primary">Exclusivos</span>
          </h2>
          <p className="text-on-surface-variant font-headline text-xl italic opacity-70 mb-12 max-w-2xl mx-auto">
            Si su proyecto requiere necesidades especiales, localizaciones internacionales o producción de gran escala, diseñamos presupuestos adaptados.
          </p>
          <Link
            href="/reservar"
            className="inline-block px-12 py-5 rounded-full liquid-glass border border-primary/20 text-white font-label font-bold uppercase tracking-[0.2em] text-sm hover:bg-white/10 hover:border-primary/50 transition-all hover:-translate-y-1"
          >
            Hablemos del Proyecto
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
