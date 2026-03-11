import { useState } from 'react';
import { Ship, TrendingUp, Activity, Waves } from 'lucide-react';

interface TraficoMaritimoProps {
  userRole?: 'supervisor' | 'operador' | 'visualizador';
}

export default function TraficoMaritimo({ userRole }: TraficoMaritimoProps) {
  const estadisticas = {
    totalMes: 127,
    promedioDiario: 4.2,
    enPuerto: 24,
    enTransito: 8,
    crecimiento: '+15%'
  };

  const traficoMensual = [
    { mes: 'Ene', cantidad: 98, color: 'bg-blue-500' },
    { mes: 'Feb', cantidad: 112, color: 'bg-green-500' },
    { mes: 'Mar', cantidad: 127, color: 'bg-purple-500' }
  ];

  const tipoBuques = [
    { tipo: 'Buque Tanque', cantidad: 45, porcentaje: 35, color: 'bg-blue-600' },
    { tipo: 'Portacontenedores', cantidad: 38, porcentaje: 30, color: 'bg-green-600' },
    { tipo: 'Buque de Carga', cantidad: 25, porcentaje: 20, color: 'bg-purple-600' },
    { tipo: 'Granelero', cantidad: 13, porcentaje: 10, color: 'bg-yellow-600' },
    { tipo: 'Otros', cantidad: 6, porcentaje: 5, color: 'bg-gray-600' }
  ];

  return (
    <div className="space-y-6">

      {/* Estadísticas Principales */}
      <div className="grid md:grid-cols-5 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <Ship className="w-10 h-10 mb-3" />
          <div className="text-3xl font-bold mb-2">{estadisticas.totalMes}</div>
          <div className="text-blue-100 text-sm">Total del Mes</div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
          <Activity className="w-10 h-10 mb-3" />
          <div className="text-3xl font-bold mb-2">{estadisticas.promedioDiario}</div>
          <div className="text-green-100 text-sm">Promedio Diario</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
          <div className="text-4xl mb-3">⚓</div>
          <div className="text-3xl font-bold mb-2">{estadisticas.enPuerto}</div>
          <div className="text-purple-100 text-sm">En Puerto</div>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
          <Waves className="w-10 h-10 mb-3" />
          <div className="text-3xl font-bold mb-2">{estadisticas.enTransito}</div>
          <div className="text-orange-100 text-sm">En Tránsito</div>
        </div>
        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-6 text-white shadow-lg">
          <TrendingUp className="w-10 h-10 mb-3" />
          <div className="text-3xl font-bold mb-2">{estadisticas.crecimiento}</div>
          <div className="text-red-100 text-sm">Crecimiento</div>
        </div>
      </div>

      {/* Gráfico de Tráfico Mensual */}
      <div className="bg-white rounded-xl shadow-md p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">📊 Tráfico Mensual</h3>
        <div className="space-y-4">
          {traficoMensual.map((item) => (
            <div key={item.mes}>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-semibold text-gray-700">{item.mes} 2025</span>
                <span className="font-bold text-gray-900">{item.cantidad} buques</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-6">
                <div 
                  className={`${item.color} h-6 rounded-full flex items-center justify-end pr-3 text-white text-xs font-bold`}
                  style={{ width: `${(item.cantidad / 150) * 100}%` }}
                >
                  {item.cantidad}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Distribución por Tipo */}
      <div className="bg-white rounded-xl shadow-md p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">🚢 Distribución por Tipo de Buque</h3>
        <div className="space-y-4">
          {tipoBuques.map((tipo) => (
            <div key={tipo.tipo}>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-semibold text-gray-700">{tipo.tipo}</span>
                <span className="text-gray-600">{tipo.cantidad} ({tipo.porcentaje}%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div 
                  className={`${tipo.color} h-4 rounded-full`}
                  style={{ width: `${tipo.porcentaje}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Resumen Visual */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 border-2 border-blue-200">
          <h4 className="text-lg font-bold text-blue-900 mb-4">📅 Análisis Temporal</h4>
          <div className="space-y-3 text-blue-800">
            <p>• Mayor tráfico: Marzo 2025 con 127 buques</p>
            <p>• Día pico: Viernes con promedio de 6 buques</p>
            <p>• Horario pico: 08:00 - 12:00 hs</p>
            <p>• Tendencia: Crecimiento sostenido del 15%</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 border-2 border-green-200">
          <h4 className="text-lg font-bold text-green-900 mb-4">🌍 Análisis por Bandera</h4>
          <div className="space-y-3 text-green-800">
            <p>• Argentina: 45 buques (35%)</p>
            <p>• Uruguay: 32 buques (25%)</p>
            <p>• Brasil: 28 buques (22%)</p>
            <p>• Otros países: 22 buques (18%)</p>
          </div>
        </div>
      </div>

    </div>
  );
}
