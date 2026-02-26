"use client";

import { useActionState, useMemo, useState } from "react";
import { submitOrder, type OrderFormState } from "@/app/actions/order";

const productTypes = [
  { value: "", label: "Selecciona un producto" },
  { value: "Pastel Personalizado", label: "Pastel Personalizado" },
  { value: "Pan Artesanal", label: "Pan Artesanal" },
  { value: "Postres Individuales", label: "Postres Individuales" },
  { value: "Mesa de Postres para Evento", label: "Mesa de Postres para Evento" },
  { value: "Otro", label: "Otro" },
];

const flavors = [
  { value: "", label: "Selecciona un sabor" },
  { value: "Chocolate", label: "Chocolate" },
  { value: "Vainilla", label: "Vainilla" },
  { value: "Red Velvet", label: "Red Velvet" },
  { value: "Tres Leches", label: "Tres Leches" },
  { value: "Fresa", label: "Fresa" },
  { value: "Otro", label: "Otro" },
];

const initialState: OrderFormState = {
  status: "idle",
  message: "",
};

export default function OrderForm() {
  const [state, formAction, isPending] = useActionState(submitOrder, initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const minDate = useMemo(() => {
    const date = new Date();
    date.setDate(date.getDate() + 2);
    return date.toISOString().split("T")[0];
  }, []);

  const validateField = (name: string, value: string) => {
    const newErrors = { ...errors };

    switch (name) {
      case "name":
        if (!value.trim()) newErrors.name = "El nombre es obligatorio";
        else delete newErrors.name;
        break;
      case "email":
        if (!value.trim()) newErrors.email = "El email es obligatorio";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          newErrors.email = "Ingresa un email válido";
        else delete newErrors.email;
        break;
      case "phone":
        if (!value.trim()) newErrors.phone = "El teléfono es obligatorio";
        else if (!/^[\d\s\-+()]{7,15}$/.test(value))
          newErrors.phone = "Ingresa un teléfono válido";
        else delete newErrors.phone;
        break;
      case "productType":
        if (!value) newErrors.productType = "Selecciona un producto";
        else delete newErrors.productType;
        break;
      case "eventDate":
        if (!value) newErrors.eventDate = "La fecha es obligatoria";
        else if (value < minDate)
          newErrors.eventDate = "Mínimo 2 días de anticipación";
        else delete newErrors.eventDate;
        break;
      case "message":
        if (!value.trim())
          newErrors.message = "Describe tu pedido";
        else delete newErrors.message;
        break;
    }

    setErrors(newErrors);
  };

  const handleBlur = (
    e: React.FocusEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    validateField(e.target.name, e.target.value);
  };

  if (state.status === "success") {
    return (
      <section id="pedido" className="bg-cream-50 py-20 md:py-28">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center md:p-12">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">
              ✅
            </div>
            <h3 className="text-2xl font-bold text-green-800">
              ¡Pedido Enviado!
            </h3>
            <p className="mt-3 text-green-700">{state.message}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="pedido" className="bg-cream-50 py-20 md:py-28">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-berry-800 sm:text-4xl">
            Haz tu{" "}
            <span className="font-[family-name:var(--font-accent)] text-rose-500">
              Pedido
            </span>
          </h2>
          <p className="mt-4 text-lg text-berry-700/80">
            Completa el formulario y te contactaremos en menos de 24 horas.
          </p>
        </div>

        <form
          action={formAction}
          className="mt-10 space-y-5 rounded-2xl border border-cream-200 bg-white p-6 shadow-sm md:p-8"
        >
          {state.status === "error" && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {state.message}
            </div>
          )}

          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="mb-1.5 block text-sm font-semibold text-berry-800"
            >
              Nombre completo <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              onBlur={handleBlur}
              className="w-full rounded-lg border border-cream-300 bg-cream-50 px-4 py-2.5 text-sm text-berry-800 transition-colors focus:border-rose-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-200"
              placeholder="Tu nombre completo"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-500">{errors.name}</p>
            )}
          </div>

          {/* Email & Phone */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-semibold text-berry-800"
              >
                Email <span className="text-rose-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                onBlur={handleBlur}
                className="w-full rounded-lg border border-cream-300 bg-cream-50 px-4 py-2.5 text-sm text-berry-800 transition-colors focus:border-rose-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-200"
                placeholder="tu@email.com"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-500">{errors.email}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="phone"
                className="mb-1.5 block text-sm font-semibold text-berry-800"
              >
                Teléfono / WhatsApp <span className="text-rose-500">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                onBlur={handleBlur}
                className="w-full rounded-lg border border-cream-300 bg-cream-50 px-4 py-2.5 text-sm text-berry-800 transition-colors focus:border-rose-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-200"
                placeholder="492 123 4567"
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-500">{errors.phone}</p>
              )}
            </div>
          </div>

          {/* Product type & Flavor */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="productType"
                className="mb-1.5 block text-sm font-semibold text-berry-800"
              >
                Tipo de producto <span className="text-rose-500">*</span>
              </label>
              <select
                id="productType"
                name="productType"
                required
                onBlur={handleBlur}
                className="w-full rounded-lg border border-cream-300 bg-cream-50 px-4 py-2.5 text-sm text-berry-800 transition-colors focus:border-rose-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-200"
              >
                {productTypes.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {errors.productType && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.productType}
                </p>
              )}
            </div>
            <div>
              <label
                htmlFor="flavor"
                className="mb-1.5 block text-sm font-semibold text-berry-800"
              >
                Sabor preferido
              </label>
              <select
                id="flavor"
                name="flavor"
                className="w-full rounded-lg border border-cream-300 bg-cream-50 px-4 py-2.5 text-sm text-berry-800 transition-colors focus:border-rose-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-200"
              >
                {flavors.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Date & Guests */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="eventDate"
                className="mb-1.5 block text-sm font-semibold text-berry-800"
              >
                Fecha del evento / entrega{" "}
                <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                id="eventDate"
                name="eventDate"
                required
                min={minDate}
                onBlur={handleBlur}
                className="w-full rounded-lg border border-cream-300 bg-cream-50 px-4 py-2.5 text-sm text-berry-800 transition-colors focus:border-rose-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-200"
              />
              {errors.eventDate && (
                <p className="mt-1 text-xs text-red-500">{errors.eventDate}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="guests"
                className="mb-1.5 block text-sm font-semibold text-berry-800"
              >
                Cantidad de personas{" "}
                <span className="text-sm font-normal text-berry-500">
                  (opcional)
                </span>
              </label>
              <input
                type="number"
                id="guests"
                name="guests"
                min="1"
                className="w-full rounded-lg border border-cream-300 bg-cream-50 px-4 py-2.5 text-sm text-berry-800 transition-colors focus:border-rose-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-200"
                placeholder="Ej: 50"
              />
            </div>
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="message"
              className="mb-1.5 block text-sm font-semibold text-berry-800"
            >
              Descripción del pedido <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              onBlur={handleBlur}
              className="w-full resize-none rounded-lg border border-cream-300 bg-cream-50 px-4 py-2.5 text-sm text-berry-800 transition-colors focus:border-rose-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-200"
              placeholder="Cuéntanos los detalles: diseño, temática, colores, dedicatoria, etc."
            />
            {errors.message && (
              <p className="mt-1 text-xs text-red-500">{errors.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-full bg-rose-500 px-8 py-3.5 text-base font-semibold text-white shadow-md transition-all hover:bg-rose-600 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? "Enviando pedido..." : "Enviar Pedido"}
          </button>
        </form>
      </div>
    </section>
  );
}
