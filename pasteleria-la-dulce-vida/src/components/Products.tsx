import Image from "next/image";
import { products } from "@/data/products";

export default function Products() {
  return (
    <section id="productos" className="bg-cream-50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-berry-800 sm:text-4xl">
            Nuestras{" "}
            <span className="font-[family-name:var(--font-accent)] text-rose-500">
              Especialidades
            </span>
          </h2>
          <p className="mt-4 text-lg text-berry-700/80">
            Descubre nuestra variedad de productos artesanales, elaborados con
            amor y los mejores ingredientes para cada ocasión especial.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {products.map((product) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-2xl border border-cream-200 bg-white shadow-sm transition-all hover:shadow-xl"
            >
              <div className="relative h-60 overflow-hidden sm:h-72">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-berry-900/30 to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-berry-800">
                  {product.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-berry-600/80">
                  {product.description}
                </p>
                <a
                  href="#pedido"
                  className="mt-4 inline-flex items-center rounded-full bg-rose-500 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-600"
                >
                  Pedir ahora
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
