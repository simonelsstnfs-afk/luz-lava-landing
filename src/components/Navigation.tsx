"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Inicio", href: "/" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Servicios", href: "/servicios" },
  { name: "Reservar", href: "/reservar" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  const menuVariants = {
    closed: {
      opacity: 0,
      x: "100%",
      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
    },
    open: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  const linkVariants = {
    closed: { opacity: 0, x: 20 },
    open: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: 0.1 + i * 0.1, duration: 0.5 },
    }),
  };

  return (
    <>
      <motion.nav
        initial="hidden"
        animate="visible"
        variants={navVariants}
        className={`fixed top-0 w-full z-[100] transition-all duration-500 ease-in-out ${
          scrolled
            ? "py-4 liquid-glass border-b-0 shadow-2xl shadow-black/50"
            : "py-8 bg-transparent"
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link
            href="/"
            className="relative z-[110] group"
            onClick={() => setIsOpen(false)}
          >
            <span className="text-xl md:text-3xl font-headline text-white tracking-[0.3em] uppercase transition-all duration-300 group-hover:text-primary">
              LUZ <span className="text-primary group-hover:text-white">&</span> LAVA
            </span>
            <div className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all duration-500 group-hover:w-full opacity-50" />
          </Link>

          <div className="hidden lg:flex items-center gap-12 font-label">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`relative text-sm tracking-[0.15em] uppercase transition-all duration-300 hover:text-white ${
                  pathname === link.href ? "text-primary" : "text-neutral-400"
                } group`}
              >
                {link.name}
                <span
                  className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary transition-all duration-300 ${
                    pathname === link.href
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-0 group-hover:opacity-50 group-hover:scale-100"
                  }`}
                />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <Link
              href="/reservar"
              className="hidden md:block metallic-gradient text-on-primary font-label font-bold tracking-widest text-[10px] uppercase px-8 py-3 rounded-full hover:shadow-[0_0_20px_-5px_var(--primary)] transition-all active:scale-95 duration-300"
            >
              Reservar Ahora
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="relative z-[110] p-2 text-white hover:text-primary transition-colors focus:outline-none flex lg:hidden"
              aria-label="Menu"
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                  >
                    <X size={28} strokeWidth={1.5} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ opacity: 0, rotate: 90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: -90 }}
                  >
                    <Menu size={28} strokeWidth={1.5} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-[90] lg:hidden"
            />

            <motion.div
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed top-0 right-0 h-full w-[85%] max-w-[400px] liquid-glass border-l border-white/10 z-[100] lg:hidden p-12 flex flex-col justify-between"
            >
              <div className="mt-20 flex flex-col gap-10">
                <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 font-label">
                  Navegación
                </p>
                <div className="flex flex-col gap-6">
                  {navLinks.map((link, i) => (
                    <motion.div key={link.name} custom={i} variants={linkVariants}>
                      <Link
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`text-3xl font-headline lowercase transition-all duration-300 ${
                          pathname === link.href ? "text-primary italic" : "text-white"
                        }`}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col gap-8"
              >
                <Link
                  href="/reservar"
                  onClick={() => setIsOpen(false)}
                  className="w-full metallic-gradient text-on-primary text-center font-label font-bold tracking-widest text-[12px] uppercase py-4 rounded-xl"
                >
                  Reservar Ahora
                </Link>

                <div className="flex items-center gap-6 text-neutral-400 font-label tracking-widest text-[10px] uppercase">
                  <Link href="https://instagram.com" target="_blank" className="hover:text-primary transition-colors">
                    Instagram
                  </Link>
                  <Link href="https://vero.co" target="_blank" className="hover:text-primary transition-colors">
                    Vero
                  </Link>
                  <div className="h-[1px] flex-grow bg-white/5" />
                </div>

                <p className="text-[10px] uppercase tracking-widest text-neutral-600 font-label">
                  Tenerife &copy; 2026 LUZ & LAVA
                </p>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
