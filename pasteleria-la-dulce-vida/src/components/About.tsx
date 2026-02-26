const values = [
  {
    icon: "🌿",
    title: "Ingredientes Frescos y Naturales",
    description:
      "Seleccionamos cuidadosamente cada ingrediente para garantizar la frescura y el sabor auténtico en cada bocado.",
  },
  {
    icon: "👩‍🍳",
    title: "Recetas Artesanales de Familia",
    description:
      "Nuestras recetas han pasado de generación en generación, conservando la esencia de la repostería tradicional.",
  },
  {
    icon: "🎨",
    title: "Diseños Personalizados",
    description:
      "Cada creación es única y diseñada especialmente para tu ocasión, convirtiendo tus ideas en dulces obras de arte.",
  },
  {
    icon: "🏛️",
    title: "Tradición Zacatecana",
    description:
      "Orgullosamente zacatecanos, honramos la rica tradición gastronómica de nuestra tierra en cada producto que elaboramos.",
  },
];

export default function About() {
  return (
    <section id="nosotros" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-berry-800 sm:text-4xl">
            Sobre{" "}
            <span className="font-[family-name:var(--font-accent)] text-rose-500">
              Nosotros
            </span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-berry-700/80">
            En <strong>Pastelería La Dulce Vida</strong>, cada pastel cuenta una
            historia. Nacimos en el corazón del centro histórico de Zacatecas
            con un sueño familiar: llevar dulzura a los momentos más especiales
            de nuestros vecinos y amigos. Con más de 15 años de tradición
            repostera, combinamos recetas heredadas de la abuela con técnicas
            modernas de decoración para crear verdaderas obras de arte
            comestibles. Creemos que un buen pastel tiene el poder de unir a las
            personas, crear recuerdos y hacer de cualquier celebración un
            momento inolvidable.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div
              key={value.title}
              className="group rounded-2xl border border-cream-200 bg-cream-50 p-6 text-center transition-all hover:border-rose-200 hover:shadow-lg"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-rose-50 text-3xl transition-transform group-hover:scale-110">
                {value.icon}
              </div>
              <h3 className="mb-2 text-lg font-bold text-berry-800">
                {value.title}
              </h3>
              <p className="text-sm leading-relaxed text-berry-600/80">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
