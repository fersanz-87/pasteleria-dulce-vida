import { processSteps } from "@/data/process";

export default function OrderProcess() {
  return (
    <section id="proceso" className="bg-cream-50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-berry-800 sm:text-4xl">
            Cómo{" "}
            <span className="font-[family-name:var(--font-accent)] text-rose-500">
              Ordenar
            </span>
          </h2>
          <p className="mt-4 text-lg text-berry-700/80">
            Hacer tu pedido es muy sencillo. Sigue estos 4 pasos y nosotros nos
            encargamos del resto.
          </p>
        </div>

        {/* Desktop horizontal stepper */}
        <div className="mt-16 hidden md:block">
          <div className="relative flex items-start justify-between">
            {/* Connector line */}
            <div className="absolute left-[10%] right-[10%] top-8 h-0.5 bg-rose-200" />

            {processSteps.map((step) => (
              <div
                key={step.id}
                className="relative flex w-1/4 flex-col items-center px-4 text-center"
              >
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-4 border-rose-200 bg-white text-2xl shadow-md">
                  {step.icon}
                </div>
                <span className="mt-3 inline-block rounded-full bg-rose-500 px-3 py-0.5 text-xs font-bold text-white">
                  Paso {step.id}
                </span>
                <h3 className="mt-3 text-lg font-bold text-berry-800">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-berry-600/80">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile vertical stepper */}
        <div className="mt-12 md:hidden">
          <div className="relative space-y-8 pl-10">
            {/* Vertical line */}
            <div className="absolute bottom-4 left-5 top-4 w-0.5 bg-rose-200" />

            {processSteps.map((step) => (
              <div key={step.id} className="relative">
                <div className="absolute -left-10 flex h-10 w-10 items-center justify-center rounded-full border-4 border-rose-200 bg-white text-lg shadow-md">
                  {step.icon}
                </div>
                <div className="rounded-xl border border-cream-200 bg-white p-4 shadow-sm">
                  <span className="inline-block rounded-full bg-rose-500 px-2.5 py-0.5 text-xs font-bold text-white">
                    Paso {step.id}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-berry-800">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-berry-600/80">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
