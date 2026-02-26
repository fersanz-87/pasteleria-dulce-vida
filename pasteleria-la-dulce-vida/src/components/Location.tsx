export default function Location() {
  return (
    <section id="ubicacion" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-berry-800 sm:text-4xl">
            Encuéntranos en{" "}
            <span className="font-[family-name:var(--font-accent)] text-rose-500">
              Zacatecas
            </span>
          </h2>
          <p className="mt-4 text-lg text-berry-700/80">
            Visítanos en el corazón del centro histórico o contáctanos para
            hacer tu pedido.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Map */}
          <div className="overflow-hidden rounded-2xl border border-cream-200 shadow-sm">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3644.7!2d-102.5832!3d22.7709!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDQ2JzE1LjIiTiAxMDLCsDM0JzU5LjUiVw!5e0!3m2!1ses!2smx!4v1700000000000!5m2!1ses!2smx"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Pastelería La Dulce Vida en el centro de Zacatecas"
            />
          </div>

          {/* Contact info */}
          <div className="flex flex-col justify-center space-y-6">
            <div className="rounded-2xl border border-cream-200 bg-cream-50 p-6">
              <h3 className="mb-4 text-xl font-bold text-berry-800">
                Información de Contacto
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 text-xl">📍</span>
                  <div>
                    <p className="font-semibold text-berry-800">Dirección</p>
                    <p className="text-sm text-berry-600/80">
                      Av. Hidalgo #234, Centro Histórico
                      <br />
                      Zacatecas, Zac. CP 98000
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 text-xl">📞</span>
                  <div>
                    <p className="font-semibold text-berry-800">Teléfono</p>
                    <p className="text-sm text-berry-600/80">
                      (492) 123-4567
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 text-xl">💬</span>
                  <div>
                    <p className="font-semibold text-berry-800">
                      WhatsApp Business
                    </p>
                    <a
                      href="https://wa.me/524921234567"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-rose-500 transition-colors hover:text-rose-600"
                    >
                      492 123 4567 — ¡Escríbenos!
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 text-xl">✉️</span>
                  <div>
                    <p className="font-semibold text-berry-800">Email</p>
                    <p className="text-sm text-berry-600/80">
                      hola@ladulcevida.mx
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-cream-200 bg-cream-50 p-6">
              <h3 className="mb-4 text-xl font-bold text-berry-800">
                Horarios de Operación
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="font-medium text-berry-800">
                    Lunes a Viernes
                  </span>
                  <span className="text-berry-600/80">8:00 — 20:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-berry-800">Sábado</span>
                  <span className="text-berry-600/80">8:00 — 20:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-berry-800">Domingo</span>
                  <span className="text-berry-600/80">9:00 — 14:00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
