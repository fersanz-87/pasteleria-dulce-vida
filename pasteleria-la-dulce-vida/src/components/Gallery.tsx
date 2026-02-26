"use client";

import { useState } from "react";
import Image from "next/image";
import { galleryItems, galleryCategories } from "@/data/gallery";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("todos");
  const [lightboxItem, setLightboxItem] = useState<number | null>(null);

  const filteredItems =
    activeCategory === "todos"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const closeLightbox = () => setLightboxItem(null);

  const currentItem = galleryItems.find((item) => item.id === lightboxItem);

  return (
    <section id="galeria" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-berry-800 sm:text-4xl">
            Nuestra{" "}
            <span className="font-[family-name:var(--font-accent)] text-rose-500">
              Galería
            </span>
          </h2>
          <p className="mt-4 text-lg text-berry-700/80">
            Un vistazo a nuestras creaciones más especiales. Cada pieza es única
            y hecha con dedicación.
          </p>
        </div>

        {/* Category filters */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {galleryCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                activeCategory === cat.id
                  ? "bg-rose-500 text-white shadow-md"
                  : "bg-cream-100 text-berry-700 hover:bg-cream-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery grid */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setLightboxItem(item.id)}
              className="group relative aspect-square overflow-hidden rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 focus:ring-offset-2"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
              />
              <div className="absolute inset-0 bg-berry-900/0 transition-all duration-300 group-hover:bg-berry-900/40" />
              <div className="absolute inset-0 flex items-end p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-left text-sm font-medium text-white drop-shadow-lg">
                  {item.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {currentItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.alt}
        >
          <button
            onClick={closeLightbox}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-2xl text-white transition-colors hover:bg-white/30"
            aria-label="Cerrar imagen"
          >
            &times;
          </button>
          <div
            className="relative max-h-[85vh] max-w-4xl overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={currentItem.src.replace("w=600&h=600", "w=1200&h=1200")}
              alt={currentItem.alt}
              width={1200}
              height={1200}
              className="max-h-[85vh] w-auto object-contain"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <p className="text-lg font-semibold text-white">
                {currentItem.title}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
