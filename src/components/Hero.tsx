import { Ship, Anchor, Users, TrendingUp } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Portal de Gestión Naval</h2>
          <p className="text-xl text-blue-100">Sistema Integrado de Control y Administración</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition-all">
            <Ship className="w-12 h-12 mx-auto mb-4" />
            <div className="text-3xl font-bold mb-2">127</div>
            <div className="text-blue-100">Buques este mes</div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition-all">
            <Anchor className="w-12 h-12 mx-auto mb-4" />
            <div className="text-3xl font-bold mb-2">24</div>
            <div className="text-blue-100">En puerto ahora</div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition-all">
            <TrendingUp className="w-12 h-12 mx-auto mb-4" />
            <div className="text-3xl font-bold mb-2">8</div>
            <div className="text-blue-100">En tránsito</div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition-all">
            <Users className="w-12 h-12 mx-auto mb-4" />
            <div className="text-3xl font-bold mb-2">12</div>
            <div className="text-blue-100">Usuarios activos</div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <h3 className="text-2xl font-bold mb-6">Acciones Rápidas</h3>
          <div className="grid md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <a href="/registro-buques" className="bg-white text-blue-900 rounded-lg p-4 hover:bg-blue-50 transition-all transform hover:scale-105">
              <div className="text-3xl mb-2">📋</div>
              <div className="font-semibold">Registrar Buque</div>
            </a>
            <a href="/movimientos" className="bg-white text-blue-900 rounded-lg p-4 hover:bg-blue-50 transition-all transform hover:scale-105">
              <div className="text-3xl mb-2">⚓</div>
              <div className="font-semibold">Registrar Movimiento</div>
            </a>
            <a href="/consultas" className="bg-white text-blue-900 rounded-lg p-4 hover:bg-blue-50 transition-all transform hover:scale-105">
              <div className="text-3xl mb-2">🔍</div>
              <div className="font-semibold">Buscar Información</div>
            </a>
            <a href="/gestion-usuarios" className="bg-white text-blue-900 rounded-lg p-4 hover:bg-blue-50 transition-all transform hover:scale-105">
              <div className="text-3xl mb-2">👥</div>
              <div className="font-semibold">Gestionar Usuarios</div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
