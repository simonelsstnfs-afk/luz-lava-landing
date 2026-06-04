"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

// Definición de las obras del portfolio
const portfolioItems = [
  {
    id: 1,
    title: "El Susurro del Atlántico",
    category: "paisaje",
    categoryLabel: "Serie Volcánica / Paisajes",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqfH2bQZL0D02nEGSPg4eDUawSPwLSekqYLxJA15feJU23Yr3ESzp68zfbq9i2BOian2FGvV8i5vYg71v8IGbg9ywuqDylR_Nmb0mrug5UOvtnSy6PZHfCheJ13KdSB6sVBXgR5xLyymyMELbbw6xXO_ZpN23siMkoTkvQRYrR_Y5P4-NeAXa1Vth8nJpWWAynSV_APOFv2s6tTW52Gl1zfxB77ih5AIRXz48k45Avdy1Fr2DbJZpGhDygYfaGj6zNIq8vtJ_0CLE",
    description: "La bravura del océano Atlántico chocando contra las costas de basalto negro en el norte de Tenerife."
  },
  {
    id: 2,
    title: "Arena y Oro",
    category: "editorial",
    categoryLabel: "Editorial / Moda",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtZ11Jrn3MELKK2QyEJYlTDY2ngfu2IxHFv-rlzq1F4gHHMrLwhaTfHfu4PE95vxFOEFzZlW531rAulQnRaPaYyRxl4hoP0dRG4bvUppKNHKkAPgxrSyyuuo0e643-k3KJhHcp10Du6abGOAtgvK7sxrEaJ9B3t_Yq6R7LlZDUoqXL1MVRu_EZx38VTlF3EjzWoXplhaIz83azG1MFcXo_JhZv9zRJqn-YPA0qo2vLFKbVdxYjoSfHmbUrBj-dUvSJ9qE3knty4PQ",
    description: "Una sesión de alta costura inspirada en los tonos cálidos del atardecer sobre las dunas."
  },
  {
    id: 3,
    title: "Espejo del Teide",
    category: "paisaje",
    categoryLabel: "Serie Volcánica / Paisajes",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqfH2bQZL0D02nEGSPg4eDUawSPwLSekqYLxJA15feJU23Yr3ESzp68zfbq9i2BOian2FGvV8i5vYg71v8IGbg9ywuqDylR_Nmb0mrug5UOvtnSy6PZHfCheJ13KdSB6sVBXgR5xLyymyMELbbw6xXO_ZpN23siMkoTkvQRYrR_Y5P4-NeAXa1Vth8nJpWWAynSV_APOFv2s6tTW52Gl1zfxB77ih5AIRXz48k45Avdy1Fr2DbJZpGhDygYfaGj6zNIq8vtJ_0CLE",
    description: "Las primeras luces del alba reflejadas en las calderas del Parque Nacional del Teide."
  },
  {
    id: 4,
    title: "Elegancia Volcánica",
    category: "retrato",
    categoryLabel: "Retrato de Autor",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtZ11Jrn3MELKK2QyEJYlTDY2ngfu2IxHFv-rlzq1F4gHHMrLwhaTfHfu4PE95vxFOEFzZlW531rAulQnRaPaYyRxl4hoP0dRG4bvUppKNHKkAPgxrSyyuuo0e643-k3KJhHcp10Du6abGOAtgvK7sxrEaJ9B3t_Yq6R7LlZDUoqXL1MVRu_EZx38VTlF3EjzWoXplhaIz83azG1MFcXo_JhZv9zRJqn-YPA0qo2vLFKbVdxYjoSfHmbUrBj-dUvSJ9qE3knty4PQ",
    description: "Retrato íntimo de estudio que explora la textura de la piel bajo la luz dorada directa."
  },
  {
    id: 5,
    title: "Vientos del Atlántico",
    category: "editorial",
    categoryLabel: "Editorial / Moda",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqfH2bQZL0D02nEGSPg4eDUawSPwLSekqYLxJA15feJU23Yr3ESzp68zfbq9i2BOian2FGvV8i5vYg71v8IGbg9ywuqDylR_Nmb0mrug5UOvtnSy6PZHfCheJ13KdSB6sVBXgR5xLyymyMELbbw6xXO_ZpN23siMkoTkvQRYrR_Y5P4-NeAXa1Vth8nJpWWAynSV_APOFv2s6tTW52Gl1zfxB77ih5AIRXz48k45Avdy1Fr2DbJZpGhDygYfaGj6zNIq8vtJ_0CLE",
    description: "El movimiento fluido de los vestidos en contraste con los acantilados de Los Gigantes."
  },
  {
    id: 6,
    title: "La Huella de la Lava",
    category: "retrato",
    categoryLabel: "Retrato de Autor",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtZ11Jrn3MELKK2QyEJYlTDY2ngfu2IxHFv-rlzq1F4gHHMrLwhaTfHfu4PE95vxFOEFzZlW531rAulQnRaPaYyRxl4hoP0dRG4bvUppKNHKkAPgxrSyyuuo0e643-k3KJhHcp10Du6abGOAtgvK7sxrEaJ9B3t_Yq6R7LlZDUoqXL1MVRu_EZx38VTlF3EjzWoXplhaIz83azG1MFcXo_JhZv9zRJqn-YPA0qo2vLFKbVdxYjoSfHmbUrBj-dUvSJ9qE3knty4PQ",
    description: "Sesión conceptual sobre la simbiosis humana con las rocas de malpaís en el sur de la isla."
  }
];

const categories = [
  { id: "todos", label: "Todas las Colecciones" },
  { id: "paisaje", label: "Serie Volcánica" },
  { id: "editorial", label: "Editorial & Moda" },
  { id: "retrato", label: "Retrato de Autor" }
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("todos");
  const [selectedItem, setSelectedItem] = useState<typeof portfolioItems[0] | null>(null);

  const filteredItems = activeCategory === "todos"
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Header Section */}
      <section className="pt-40 pb-20 px-6 md:px-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent opacity-50 -z-10" />
        <div className="max-w-4xl mx-auto">
          <p className="font-label text-[10px] tracking-[0.4em] uppercase text-primary mb-4">
            Galería Exclusiva
          </p>
          <h1 className="text-5xl md:text-7xl font-headline font-bold text-white mb-6">
            El Arte de Capturar <br /><span className="italic font-normal text-primary">Luz & Lava</span>
          </h1>
          <p className="text-on-surface-variant font-headline text-lg md:text-xl italic max-w-2xl mx-auto opacity-80 leading-relaxed">
            Una colección selecta de momentos editoriales, retratos íntimos y paisajes sublimes esculpidos por el Atlántico y el fuego.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 px-6 flex justify-center sticky top-20 z-20 liquid-glass border-y border-white/5">
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 max-w-4xl">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full text-xs font-label uppercase tracking-widest transition-all duration-300 ${
                activeCategory === category.id
                  ? "metallic-gradient text-on-primary font-bold shadow-md"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto w-full">
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="group relative cursor-pointer overflow-hidden rounded-xl liquid-glass aspect-[4/5] shadow-xl border border-white/5 hover:border-primary/20 transition-all duration-500"
                onClick={() => setSelectedItem(item)}
              >
                <div className="absolute inset-0 z-0">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-750 ease-out group-hover:scale-105 brightness-[0.8] group-hover:brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80" />
                </div>

                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />

                <div className="absolute bottom-0 inset-x-0 p-8 z-20 flex flex-col justify-end translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="font-label text-[10px] tracking-widest text-primary uppercase mb-2">
                    {item.categoryLabel}
                  </span>
                  <h3 className="text-2xl font-headline font-bold text-white mb-2 leading-tight group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-on-surface-variant font-headline italic line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {item.description}
                  </p>
                  <div className="w-12 h-[1px] bg-primary mt-4 transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 delay-150" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox / Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-md p-6"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative max-w-5xl w-full max-h-[85vh] overflow-hidden rounded-2xl liquid-glass border border-white/10 shadow-2xl flex flex-col md:flex-row"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-6 right-6 z-30 p-3 rounded-full bg-background/40 backdrop-blur-md text-white hover:text-primary hover:bg-white/10 transition-colors"
                aria-label="Cerrar modal"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Modal Image */}
              <div className="relative w-full md:w-3/5 aspect-[4/5] md:aspect-auto md:h-[80vh]">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  fill
                  className="object-cover"
                  sizes="(max-w-768px) 100vw, 60vw"
                  priority
                />
              </div>

              {/* Modal Details */}
              <div className="w-full md:w-2/5 p-8 md:p-12 flex flex-col justify-center bg-background/90 md:bg-transparent">
                <span className="font-label text-[10px] tracking-[0.3em] text-primary uppercase mb-4">
                  {selectedItem.categoryLabel}
                </span>
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-white mb-6 leading-tight">
                  {selectedItem.title}
                </h2>
                <p className="text-on-surface-variant font-headline text-lg italic opacity-85 leading-relaxed mb-10">
                  {selectedItem.description}
                </p>
                <div className="flex gap-4">
                  <Link
                    href="/reservar"
                    className="metallic-gradient text-on-primary font-label font-bold px-8 py-4 rounded-full text-sm hover:shadow-[0_8px_25px_rgba(202,138,4,0.3)] hover:-translate-y-0.5 transition-all text-center flex-1"
                  >
                    Consultar Sesión Similar
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
