export interface ProcessStep {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export const processSteps: ProcessStep[] = [
  {
    id: 1,
    title: "Elige tu producto",
    description:
      "Selecciona el tipo de pastel, postre o servicio que necesitas de nuestro catálogo.",
    icon: "🎂",
  },
  {
    id: 2,
    title: "Cuéntanos los detalles",
    description:
      "Llena el formulario con la fecha, diseño, sabor, tamaño y dedicatoria de tu pedido.",
    icon: "📝",
  },
  {
    id: 3,
    title: "Confirmación",
    description:
      "Te contactamos en menos de 24 hrs para confirmar disponibilidad y precio final.",
    icon: "✅",
  },
  {
    id: 4,
    title: "¡Listo! Recoge o te lo llevamos",
    description:
      "Recoge en tienda o solicita envío a domicilio en zona centro de Zacatecas.",
    icon: "🚗",
  },
];
