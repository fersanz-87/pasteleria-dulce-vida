import Image from "next/image";

export default function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-screen items-center">
      <Image
        src="https://images.unsplash.com/photo-1486427944544-d2c246c4df4e?w=1920&h=1080&fit=crop"
        alt="Pasteles artesanales decorados elegantemente en una pastelería"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-berry-800/60 via-berry-700/50 to-berry-900/70" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-32 text-center sm:px-6 lg:px-8">
        <span className="mb-4 inline-block rounded-full border border-gold-300/50 bg-gold-400/20 px-4 py-1.5 text-sm font-semibold text-gold-100 backdrop-blur-sm">
          Pedidos con 48 hrs de anticipación
        </span>

        <h1 className="font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Pastelería{" "}
          <span className="font-[family-name:var(--font-accent)] text-gold-300">
            La Dulce Vida
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-cream-200 sm:text-xl md:text-2xl">
          Endulzamos tus momentos más especiales en el corazón de Zacatecas
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#productos"
            className="inline-flex items-center rounded-full bg-rose-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-all hover:bg-rose-600 hover:shadow-xl"
          >
            Ver Nuestros Pasteles
          </a>
          <a
            href="#pedido"
            className="inline-flex items-center rounded-full border-2 border-white/40 bg-white/10 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all hover:border-white/60 hover:bg-white/20"
          >
            Haz tu Pedido
          </a>
        </div>
      </div>
    </section>
  );
}
