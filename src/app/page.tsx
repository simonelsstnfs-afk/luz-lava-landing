import Image from "next/image";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqfH2bQZL0D02nEGSPg4eDUawSPwLSekqYLxJA15feJU23Yr3ESzp68zfbq9i2BOian2FGvV8i5vYg71v8IGbg9ywuqDylR_Nmb0mrug5UOvtnSy6PZHfCheJ13KdSB6sVBXgR5xLyymyMELbbw6xXO_ZpN23siMkoTkvQRYrR_Y5P4-NeAXa1Vth8nJpWWAynSV_APOFv2s6tTW52Gl1zfxB77ih5AIRXz48k45Avdy1Fr2DbJZpGhDygYfaGj6zNIq8vtJ_0CLE"
            alt="Fotografía volcánica de Tenerife - LUZ & LAVA"
            fill
            className="object-cover brightness-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <p className="font-label text-[10px] tracking-[0.4em] uppercase text-primary mb-8">
            Fotografía Editorial · Tenerife, Islas Canarias
          </p>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-headline font-bold text-white mb-8 leading-none -tracking-[0.03em]">
            Luz & <span className="italic font-normal text-primary">Lava</span>
          </h1>
          <p className="text-lg md:text-xl text-on-surface-variant font-headline italic max-w-2xl mx-auto mb-16 leading-relaxed opacity-80">
            Donde la geología rugosa de las Islas Canarias se encuentra con la luz efímera del Atlántico. Fotografía editorial de alta gama con alma.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <Link
              href="/portfolio"
              className="metallic-gradient text-on-primary font-label font-bold px-10 py-5 rounded-full text-lg shadow-[0_10px_30px_rgba(202,138,4,0.3)] hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(202,138,4,0.5)] transition-all duration-300"
            >
              Ver Portfolio
            </Link>
            <Link
              href="#galeria"
              className="liquid-glass text-white font-label font-medium px-10 py-5 rounded-full text-lg hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
            >
              Explorar Historias
            </Link>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-50 z-10">
          <span className="font-label text-[10px] tracking-widest uppercase">Desliza para explorar</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent"></div>
        </div>
      </section>

      {/* Brand Recognition */}
      <section className="py-24 liquid-glass border-y border-white/5 relative z-10">
        <div className="container mx-auto px-12">
          <p className="font-label text-[10px] tracking-[0.3em] uppercase text-center text-on-surface-variant mb-12">
            Confianza de las Marcas Más Prestigiosas
          </p>
          <div className="flex flex-wrap justify-center items-center gap-16 md:gap-32 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            <span className="text-2xl font-headline tracking-tighter text-white">ABAMA <span className="font-normal text-xs tracking-widest block text-center opacity-70">RESORT</span></span>
            <span className="text-2xl font-headline tracking-widest text-white">RITZ-CARLTON</span>
            <span className="text-2xl font-headline tracking-tight text-white italic">Hard Rock <span className="not-italic text-xs border border-white px-1">HOTEL</span></span>
            <span className="text-2xl font-headline tracking-tighter text-white">BAHIA DEL DUQUE</span>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galeria" className="py-32 px-6 md:px-12 bg-background">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-headline mb-6">Fragmentos de <br/>Eternidad Canaria</h2>
            <p className="text-on-surface-variant font-headline text-lg leading-relaxed italic opacity-80">
              Cada disparo es un diálogo entre la geología rugosa de la isla y la suavidad efímera del Atlántico. Una curaduría de momentos robados al tiempo.
            </p>
          </div>
          <div className="mt-8 md:mt-0">
            <Link href="/portfolio" className="group flex items-center gap-4 text-primary font-label uppercase tracking-widest text-sm">
              Ver colección completa
              <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 max-w-7xl mx-auto">
          <Link href="/portfolio" className="md:col-span-7 group relative overflow-hidden rounded-xl liquid-glass aspect-[4/3] shadow-lg block">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqfH2bQZL0D02nEGSPg4eDUawSPwLSekqYLxJA15feJU23Yr3ESzp68zfbq9i2BOian2FGvV8i5vYg71v8IGbg9ywuqDylR_Nmb0mrug5UOvtnSy6PZHfCheJ13KdSB6sVBXgR5xLyymyMELbbw6xXO_ZpN23siMkoTkvQRYrR_Y5P4-NeAXa1Vth8nJpWWAynSV_APOFv2s6tTW52Gl1zfxB77ih5AIRXz48k45Avdy1Fr2DbJZpGhDygYfaGj6zNIq8vtJ_0CLE"
              alt="El Susurro del Atlántico"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105 brightness-75"
            />
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute bottom-8 left-8">
              <p className="font-label text-[10px] text-primary uppercase tracking-widest mb-2">Serie Volcánica</p>
              <h3 className="text-2xl font-headline text-white">El Susurro del Atlántico</h3>
            </div>
          </Link>

          <div className="md:col-span-5 flex flex-col justify-center">
            <Link href="/portfolio" className="group relative overflow-hidden rounded-xl mb-12 liquid-glass aspect-[5/6] md:translate-y-20 shadow-lg block">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtZ11Jrn3MELKK2QyEJYlTDY2ngfu2IxHFv-rlzq1F4gHHMrLwhaTfHfu4PE95vxFOEFzZlW531rAulQnRaPaYyRxl4hoP0dRG4bvUppKNHKkAPgxrSyyuuo0e643-k3KJhHcp10Du6abGOAtgvK7sxrEaJ9B3t_Yq6R7LlZDUoqXL1MVRu_EZx38VTlF3EjzWoXplhaIz83azG1MFcXo_JhZv9zRJqn-YPA0qo2vLFKbVdxYjoSfHmbUrBj-dUvSJ9qE3knty4PQ"
                alt="Arena y Oro"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105 brightness-90"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-6 left-6">
                <p className="font-label text-[10px] text-primary uppercase tracking-widest mb-2">Editorial</p>
                <h3 className="text-xl font-headline text-white">Arena y Oro</h3>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-40 px-6 md:px-12 text-center relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-surface-container-lowest to-background opacity-80" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <p className="font-label text-[10px] uppercase tracking-[0.4em] text-primary mb-8">Comencemos</p>
          <h2 className="text-5xl md:text-7xl font-headline font-bold text-white mb-12 leading-tight">
            ¿Listo para enmarcar <br/> <span className="italic font-normal text-primary">su historia</span>?
          </h2>
          <p className="text-on-surface-variant font-headline text-xl italic opacity-70 mb-16 max-w-2xl mx-auto">
            Plazas limitadas para cada temporada. Reserve su sesión exclusiva y permítanos capturar la magia de su momento.
          </p>
          <Link
            href="/reservar"
            className="inline-block px-12 py-5 rounded-full metallic-gradient text-on-primary font-label font-bold uppercase tracking-[0.2em] text-sm hover:shadow-[0_0_40px_rgba(245,206,83,0.2)] transition-all hover:-translate-y-1"
          >
            Reservar Ahora
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
