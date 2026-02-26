export interface Testimonial {
  id: number;
  name: string;
  occasion: string;
  text: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "María Fernanda López",
    occasion: "Boda - Diciembre 2024",
    text: "El pastel de nuestra boda fue absolutamente espectacular. No solo era hermoso, sino que el sabor de tres leches con frutos rojos dejó a todos nuestros invitados encantados. La mesa de postres fue el centro de atención de toda la recepción. ¡Gracias por hacer de nuestro día algo inolvidable!",
    rating: 5,
  },
  {
    id: 2,
    name: "Carolina Mendoza",
    occasion: "XV Años - Marzo 2025",
    text: "Desde el primer momento, el equipo de La Dulce Vida entendió exactamente lo que quería para los XV años de mi hija. El pastel de 5 pisos en rosa y dorado fue un sueño hecho realidad. La atención al detalle y el sabor fueron increíbles. Mi hija estaba feliz y eso no tiene precio.",
    rating: 5,
  },
  {
    id: 3,
    name: "Roberto García Nava",
    occasion: "Cumpleaños - Enero 2025",
    text: "Pedí un pastel de chocolate personalizado con la temática favorita de mi hijo y superaron todas mis expectativas. El pastel no solo se veía increíble sino que estaba delicioso. Los cupcakes adicionales fueron el toque perfecto. Definitivamente mi pastelería de confianza en Zacatecas.",
    rating: 5,
  },
  {
    id: 4,
    name: "Licenciada Ana Cristina Ruiz",
    occasion: "Evento Corporativo - Noviembre 2024",
    text: "Contratamos el servicio de mesa de postres para nuestro evento empresarial de fin de año y fue un éxito total. Todo estuvo impecable: la presentación, la puntualidad, la variedad de postres y sobre todo el sabor. Nuestros colaboradores quedaron encantados. Ya estamos planeando el siguiente evento con ellos.",
    rating: 5,
  },
  {
    id: 5,
    name: "Familia Hernández Torres",
    occasion: "Bautizo - Febrero 2025",
    text: "El pastel del bautizo de nuestro bebé fue precioso. El diseño de angelitos quedó exactamente como lo pedimos y el sabor de vainilla con relleno de queso crema estaba exquisito. Además, las galletas decoradas que incluimos como recuerdos fueron un detalle que todos amaron.",
    rating: 5,
  },
];
