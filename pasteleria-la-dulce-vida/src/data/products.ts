export interface Product {
  id: number;
  slug: string;
  title: string;
  description: string;
  image: string;
  category: string;
}

export const products: Product[] = [
  {
    id: 1,
    slug: "pasteles-personalizados",
    title: "Pasteles Personalizados",
    description:
      "Pasteles para bodas, XV años, cumpleaños, bautizos y graduaciones. Diseños únicos a tu gusto con diferentes sabores y rellenos. Cada pastel es una obra de arte hecha especialmente para tu celebración.",
    image:
      "https://images.unsplash.com/photo-1535141192574-5d4897c12f40?w=600&h=400&fit=crop",
    category: "pasteles",
  },
  {
    id: 2,
    slug: "pan-artesanal",
    title: "Pan Artesanal",
    description:
      "Pan de muerto (temporada), Rosca de Reyes, conchas, cuernos y pan dulce tradicional horneado diariamente. Recetas familiares que conservan el sabor auténtico de la tradición zacatecana.",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=400&fit=crop",
    category: "pan",
  },
  {
    id: 3,
    slug: "postres-individuales",
    title: "Postres Individuales",
    description:
      "Pays de queso, limón y nuez, flanes napolitanos, gelatinas artísticas y postres de temporada. Perfectos para consentirte o compartir en cualquier momento especial.",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=400&fit=crop",
    category: "postres",
  },
  {
    id: 4,
    slug: "mesa-de-postres",
    title: "Mesa de Postres para Eventos",
    description:
      "Servicio completo de mesa de postres para bodas, XV años, bautizos y eventos corporativos con montaje incluido. Creamos experiencias dulces e inolvidables para tus invitados.",
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600&h=400&fit=crop",
    category: "mesas",
  },
];
