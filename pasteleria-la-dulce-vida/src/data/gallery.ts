export interface GalleryItem {
  id: number;
  src: string;
  alt: string;
  category: "pasteles" | "mesas" | "pan" | "postres";
  title: string;
}

export const galleryCategories = [
  { id: "todos", label: "Todos" },
  { id: "pasteles", label: "Pasteles" },
  { id: "mesas", label: "Mesas de Postres" },
  { id: "pan", label: "Pan Artesanal" },
  { id: "postres", label: "Postres" },
] as const;

export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=600&h=600&fit=crop",
    alt: "Pastel de bodas elegante de tres pisos con decoración floral en tonos rosa y blanco",
    category: "pasteles",
    title: "Pastel de Bodas Floral",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=600&fit=crop",
    alt: "Pastel de chocolate decorado con fresas y ganache para cumpleaños",
    category: "pasteles",
    title: "Pastel de Chocolate con Fresas",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600&h=600&fit=crop",
    alt: "Mesa de postres completa para evento con variedad de dulces y decoración elegante",
    category: "mesas",
    title: "Mesa de Postres para Boda",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=600&h=600&fit=crop",
    alt: "Mesa de postres con cupcakes, cake pops y galletas decoradas para XV años",
    category: "mesas",
    title: "Mesa de XV Años",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=600&fit=crop",
    alt: "Variedad de pan artesanal recién horneado incluyendo conchas y cuernos",
    category: "pan",
    title: "Pan Dulce Tradicional",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1586444248879-bc604bc77dac?w=600&h=600&fit=crop",
    alt: "Pan de muerto tradicional espolvoreado con azúcar para temporada de Día de Muertos",
    category: "pan",
    title: "Pan de Muerto Artesanal",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=600&fit=crop",
    alt: "Pay de queso con frutos rojos frescos servido en plato decorativo",
    category: "postres",
    title: "Pay de Queso con Frutos Rojos",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&h=600&fit=crop",
    alt: "Flan napolitano casero con caramelo servido en plato de cerámica artesanal",
    category: "postres",
    title: "Flan Napolitano",
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1562440499-64c9a111f713?w=600&h=600&fit=crop",
    alt: "Pastel rosa de tres pisos para XV años con decoraciones de flores de azúcar",
    category: "pasteles",
    title: "Pastel de XV Años",
  },
  {
    id: 10,
    src: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&h=600&fit=crop",
    alt: "Cupcakes decorados con betún de colores para mesa de postres de bautizo",
    category: "mesas",
    title: "Cupcakes para Bautizo",
  },
];
