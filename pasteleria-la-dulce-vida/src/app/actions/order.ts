"use server";

export interface OrderFormData {
  name: string;
  email: string;
  phone: string;
  productType: string;
  eventDate: string;
  guests: string;
  flavor: string;
  message: string;
}

export interface OrderFormState {
  status: "idle" | "success" | "error";
  message: string;
}

export async function submitOrder(
  _prevState: OrderFormState,
  formData: FormData
): Promise<OrderFormState> {
  const data: OrderFormData = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    phone: formData.get("phone") as string,
    productType: formData.get("productType") as string,
    eventDate: formData.get("eventDate") as string,
    guests: formData.get("guests") as string,
    flavor: formData.get("flavor") as string,
    message: formData.get("message") as string,
  };

  // Server-side validation
  if (!data.name || !data.email || !data.phone || !data.productType || !data.eventDate || !data.message) {
    return {
      status: "error",
      message: "Por favor completa todos los campos obligatorios.",
    };
  }

  // Validate minimum date (2 days from now)
  const eventDate = new Date(data.eventDate);
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 2);
  minDate.setHours(0, 0, 0, 0);

  if (eventDate < minDate) {
    return {
      status: "error",
      message: "La fecha del evento debe ser al menos 2 días a partir de hoy.",
    };
  }

  // Log the order data (ready for future email/notification integration)
  console.log("=== NUEVO PEDIDO ===");
  console.log(JSON.stringify(data, null, 2));
  console.log("====================");

  return {
    status: "success",
    message:
      "¡Gracias por tu pedido! Te contactaremos en menos de 24 horas para confirmar detalles y precio.",
  };
}
