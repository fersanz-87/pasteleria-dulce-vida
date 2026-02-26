"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#productos", label: "Productos" },
  { href: "#galeria", label: "Galería" },
  { href: "#proceso", label: "Cómo Ordenar" },
  { href: "#faq", label: "FAQ" },
  { href: "#testimonios", label: "Testimonios" },
  { href: "#ubicacion", label: "Ubicación" },
  { href: "#pedido", label: "Pedido" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => {
    setIsMobileOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between md:h-20">
          <a
            href="#inicio"
            className={`font-[family-name:var(--font-accent)] text-xl font-bold transition-colors md:text-2xl ${
              isScrolled ? "text-berry-700" : "text-white"
            }`}
          >
            La Dulce Vida
          </a>

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                  isScrolled
                    ? "text-berry-800 hover:bg-rose-50 hover:text-rose-600"
                    : "text-white/90 hover:bg-white/10 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Hamburger button */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className={`flex flex-col items-center justify-center gap-1.5 rounded-lg p-2 lg:hidden ${
              isScrolled ? "text-berry-700" : "text-white"
            }`}
            aria-label="Abrir menú de navegación"
            aria-expanded={isMobileOpen}
          >
            <span
              className={`block h-0.5 w-6 rounded-full transition-all duration-300 ${
                isScrolled ? "bg-berry-700" : "bg-white"
              } ${isMobileOpen ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`block h-0.5 w-6 rounded-full transition-all duration-300 ${
                isScrolled ? "bg-berry-700" : "bg-white"
              } ${isMobileOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 w-6 rounded-full transition-all duration-300 ${
                isScrolled ? "bg-berry-700" : "bg-white"
              } ${isMobileOpen ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-rose-100 bg-white/95 backdrop-blur-md transition-all duration-300 lg:hidden ${
          isMobileOpen ? "max-h-screen" : "max-h-0 border-t-0"
        }`}
      >
        <div className="space-y-1 px-4 py-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="block rounded-lg px-4 py-2.5 text-sm font-medium text-berry-800 transition-colors hover:bg-rose-50 hover:text-rose-600"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
