import { useState } from 'react';
import { Package, TrendingUp, Truck, Container } from 'lucide-react';

interface VolumenCargasProps {
  userRole?: 'supervisor' | 'operador' | 'visualizador';
}

export default function VolumenCargas({ userRole }: VolumenCargasProps) {
  const estadisticas = {
    totalMes: '2.4M',
    promedioDiario: '80K',
    contenedores: 5420,
    granelSolido: '850K',
    granelLiquido: '1.2M',
    cargaGeneral: '350K'
  };

  const tipoCarga = [
    { tipo: 'Granel Líquido', toneladas: 1200000, porcentaje: 50, color: 'bg-blue-600', icon: '💧' },
    { tipo: 'Granel Sólido', toneladas: 850000, porcentaje: 35, color: 'bg-yellow-600', icon: '⚫' },
    { tipo: 'Contenedores', toneladas: 250000, porcentaje: 10, color: 'bg-green-600', icon: '📦' },
    { tipo: 'Carga General', toneladas: 100000, porcentaje: 5, color: 'bg-purple-600', icon: '📋' }
  ];

  const movimientosMensuales = [
    { mes: 'Enero', importacion: 750, exportacion: 920, color: 'bg-blue-500' },
    { mes: 'Febrero', importacion: 680, exportacion: 850, color: 'bg-green-500' },
    { mes: 'Marzo', importacion: 890, exportacion: 1100, color: 'bg-purple-500' }
  ];

  const cargasRecientes = [
    { id: 1, buque: 'SANTA MARÍA', tipo: 'Granel Líquido', cantidad: '45,000 ton', fecha: '2025-03-10', estado: 'Completado' },
    { id: 2, buque: 'LIBERTAD', tipo: 'Contenedores', cantidad: '2,340 TEU', fecha: '2025-03-09', estado: 'En Proceso' },
    { id: 3, buque: 'INDEPENDENCE', tipo: 'Granel Sólido', cantidad: '32,500 ton', fecha: '2025-03-08', estado: 'Completado' }
  ];

  return (
    <div className="space-y-6">

      {/* Estadísticas Principales */}
      <div className="grid md:grid-cols-6 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <Package className="w-8 h-8 mb-3" />
          <div className="text-2xl font-bold mb-1">{estadisticas.totalMes}</div>
          <div className="text-blue-100 text-xs">Total Mes (ton)</div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
          <TrendingUp className="w-8 h-8 mb-3" />
          <div className="text-2xl font-bold mb-1">{estadisticas.promedioDiario}</div>
          <div className="text-green-100 text-xs">Promedio Diario</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
          <Container className="w-8 h-8 mb-3" />
          <div className="text-2xl font-bold mb-1">{estadisticas.contenedores}</div>
          <div className="text-purple-100 text-xs">Contenedores TEU</div>
        </div>
        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white shadow-lg">
          <div className="text-3xl mb-3">⚫</div>
          <div className="text-2xl font-bold mb-1">{estadisticas.granelSolido}</div>
          <div className="text-yellow-100 text-xs">Granel Sólido (ton)</div>
        </div>
        <div className="bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl p-6 text-white shadow-lg">
          <div className="text-3xl mb-3">💧</div>
          <div className="text-2xl font-bold mb-1">{estadisticas.granelLiquido}</div>
          <div className="text-cyan-100 text-xs">Granel Líquido (ton)</div>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
          <Truck className="w-8 h-8 mb-3" />
          <div className="text-2xl font-bold mb-1">{estadisticas.cargaGeneral}</div>
          <div className="text-orange-100 text-xs">Carga General (ton)</div>
        </div>
      </div>

      {/* Distribución por Tipo de Carga */}
      <div className="bg-white rounded-xl shadow-md p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">📊 Distribución por Tipo de Carga</h3>
        <div className="space-y-5">
          {tipoCarga.map((carga) => (
            <div key={carga.tipo}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{carga.icon}</span>
                  <span className="font-semibold text-gray-900">{carga.tipo}</span>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-900">{(carga.toneladas / 1000).toFixed(0)}K ton</div>
                  <div className="text-sm text-gray-600">{carga.porcentaje}%</div>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-5">
                <div 
                  className={`${carga.color} h-5 rounded-full flex items-center justify-end pr-3 text-white text-xs font-bold transition-all`}
                  style={{ width: `${carga.porcentaje}%` }}
                >
                  {carga.porcentaje}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Importación vs Exportación */}
      <div className="bg-white rounded-xl shadow-md p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">🔄 Importación vs Exportación (miles de toneladas)</h3>
        <div className="space-y-6">
          {movimientosMensuales.map((mov) => (
            <div key={mov.mes} className="space-y-2">
              <h4 className="font-semibold text-gray-700">{mov.mes} 2025</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Importación</span>
                    <span className="font-bold text-blue-600">{mov.importacion}K ton</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div 
                      className="bg-blue-600 h-4 rounded-full"
                      style={{ width: `${(mov.importacion / 1200) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Exportación</span>
                    <span className="font-bold text-green-600">{mov.exportacion}K ton</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div 
                      className="bg-green-600 h-4 rounded-full"
                      style={{ width: `${(mov.exportacion / 1200) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cargas Recientes */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6">
          <h3 className="text-xl font-bold">📦 Operaciones de Carga Recientes</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Buque</th>
                <th className="text-left p-4 font-semibold text-gray-700">Tipo de Carga</th>
                <th className="text-left p-4 font-semibold text-gray-700">Cantidad</th>
                <th className="text-left p-4 font-semibold text-gray-700">Fecha</th>
                <th className="text-left p-4 font-semibold text-gray-700">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {cargasRecientes.map((carga) => (
                <tr key={carga.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-semibold text-gray-900">{carga.buque}</td>
                  <td className="p-4 text-gray-600">{carga.tipo}</td>
                  <td className="p-4 font-semibold text-blue-600">{carga.cantidad}</td>
                  <td className="p-4 text-gray-600">{new Date(carga.fecha).toLocaleDateString('es-AR')}</td>
                  <td className="p-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      carga.estado === 'Completado' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {carga.estado}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Análisis */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 border-2 border-blue-200">
          <h4 className="text-lg font-bold text-blue-900 mb-4">📈 Tendencias</h4>
          <div className="space-y-3 text-blue-800">
            <p>• Crecimiento del 18% respecto al mes anterior</p>
            <p>• Granel líquido: Mayor volumen (50%)</p>
            <p>• Exportaciones superan importaciones</p>
            <p>• Pico de actividad: semana 2 del mes</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 border-2 border-green-200">
          <h4 className="text-lg font-bold text-green-900 mb-4">🎯 Indicadores Clave</h4>
          <div className="space-y-3 text-green-800">
            <p>• Eficiencia de carga: 94%</p>
            <p>• Tiempo promedio de operación: 18 horas</p>
            <p>• Utilización de muelles: 87%</p>
            <p>• Satisfacción operativa: Alta</p>
          </div>
        </div>
      </div>

    </div>
  );
}
