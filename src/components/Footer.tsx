import Link from "next/link";

export default function Footer() {
  return (
    <footer className="flex flex-col items-center border-t border-white/5 bg-background w-full py-20 px-12 relative overflow-hidden">
      <Link href="/" className="text-3xl font-headline text-white mb-8 block tracking-[0.3em] uppercase">
        LUZ & LAVA
      </Link>

      <div className="flex flex-wrap justify-center gap-8 md:gap-12 mb-12">
        <Link href="https://instagram.com" target="_blank" className="text-neutral-500 hover:text-primary uppercase tracking-widest text-[10px] font-label transition-colors duration-500">Instagram</Link>
        <Link href="https://vero.co" target="_blank" className="text-neutral-500 hover:text-primary uppercase tracking-widest text-[10px] font-label transition-colors duration-500">Vero</Link>
        <Link href="https://behance.net" target="_blank" className="text-neutral-500 hover:text-primary uppercase tracking-widest text-[10px] font-label transition-colors duration-500">Behance</Link>
        <Link href="/reservar" className="text-neutral-500 hover:text-primary uppercase tracking-widest text-[10px] font-label transition-colors duration-500">Contacto</Link>
      </div>

      <div className="text-center">
        <p className="font-headline text-sm italic text-neutral-500">
          © 2026 LUZ & LAVA. Todos los derechos reservados.
        </p>
        <p className="font-label text-[9px] uppercase tracking-widest text-neutral-700 mt-4">
          Hecho con alma en las Islas Canarias
        </p>
      </div>
    </footer>
  );
}
