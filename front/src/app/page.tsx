export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 text-center">
      <div className="max-w-xl space-y-6">
        <span className="text-xs uppercase tracking-widest bg-blue-950 text-blue-400 px-3 py-1 rounded-full border border-blue-800 font-semibold">
          SaaS Multi-Tenant
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
          The Barber <span className="text-blue-500">Platform</span>
        </h1>
        <p className="text-gray-400 text-sm md:text-base">
          Sistema integral de gestión y reservas para barberías. Accede a tu sucursal mediante tu enlace único <code className="bg-gray-900 px-2 py-1 rounded text-blue-300">/tudominio/slug</code>.
        </p>
        <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/barberia-central/book"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition shadow-lg shadow-blue-600/20"
          >
            Ver Flujo de Reserva Demo
          </a>
          <a
            href="/dashboard"
            className="bg-gray-900 hover:bg-gray-800 border border-gray-800 text-white font-semibold px-6 py-3 rounded-xl transition"
          >
            Panel Operativo (Dashboard)
          </a>
        </div>
      </div>
    </main>
  );
}
