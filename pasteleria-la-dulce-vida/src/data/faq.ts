export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    id: 1,
    question: "¿Con cuánta anticipación debo hacer mi pedido?",
    answer:
      "Recomendamos hacer tu pedido con al menos 48 horas de anticipación para pasteles sencillos. Para pasteles personalizados con diseños elaborados, mesas de postres y pedidos grandes, te sugerimos contactarnos con al menos una semana de anticipación para garantizar la disponibilidad.",
  },
  {
    id: 2,
    question: "¿Qué sabores de pastel manejan?",
    answer:
      "Nuestros sabores más populares incluyen Chocolate, Vainilla, Red Velvet, Tres Leches, Fresa, Nuez, Zanahoria y Limón. También manejamos rellenos como crema de queso, ganache de chocolate, mermelada de frutos rojos, cajeta y mousse de mango. Si tienes un sabor especial en mente, ¡pregúntanos!",
  },
  {
    id: 3,
    question: "¿Pueden hacer pasteles con diseño personalizado?",
    answer:
      "¡Por supuesto! Es nuestra especialidad. Podemos crear pasteles con la temática que desees: desde personajes infantiles hasta diseños elegantes para bodas. Solo necesitamos que nos compartas tu idea o imagen de referencia y nosotros la hacemos realidad.",
  },
  {
    id: 4,
    question: "¿Hacen entregas a domicilio?",
    answer:
      "Sí, realizamos entregas a domicilio dentro de la zona centro de Zacatecas capital. El costo de envío varía según la ubicación y el tamaño del pedido. También puedes recoger tu pedido directamente en nuestra tienda sin costo adicional.",
  },
  {
    id: 5,
    question: "¿Cuál es el costo de una mesa de postres?",
    answer:
      "El precio de nuestras mesas de postres varía según la cantidad de personas, la variedad de postres seleccionados y el tipo de montaje. Ofrecemos paquetes desde 50 hasta 300 personas. Contáctanos con los detalles de tu evento para darte una cotización personalizada sin compromiso.",
  },
  {
    id: 6,
    question:
      "¿Manejan opciones para personas con alergias o intolerancia al gluten?",
    answer:
      "Sí, podemos preparar opciones sin gluten y sin lactosa bajo pedido especial. Es importante que nos informes con anticipación sobre cualquier alergia o restricción alimentaria para poder adaptar la receta y garantizar la seguridad de todos.",
  },
  {
    id: 7,
    question: "¿Cómo puedo pagar mi pedido?",
    answer:
      "Aceptamos efectivo, transferencia bancaria y depósito en OXXO. Para pedidos personalizados y mesas de postres, solicitamos un anticipo del 50% al confirmar el pedido y el resto a la entrega. Te proporcionamos un recibo por cada pago.",
  },
  {
    id: 8,
    question: "¿Puedo hacer cambios a mi pedido después de confirmarlo?",
    answer:
      "Puedes hacer modificaciones menores hasta 48 horas antes de la fecha de entrega, sujeto a disponibilidad de ingredientes. Para cambios mayores, te recomendamos contactarnos lo antes posible. Ten en cuenta que algunos cambios podrían afectar el precio final.",
  },
];
