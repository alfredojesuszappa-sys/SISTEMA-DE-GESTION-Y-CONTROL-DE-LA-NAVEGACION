import { useState } from 'react';
import { FileText, Download, Calendar, TrendingUp, BarChart3 } from 'lucide-react';

interface ReportesProps {
  userRole?: 'supervisor' | 'operador' | 'visualizador';
}

export default function Reportes({ userRole }: ReportesProps) {
  const [tipoReporte, setTipoReporte] = useState('mensual');
  const [fechaDesde, setFechaDesde] = useState('2025-03-01');
  const [fechaHasta, setFechaHasta] = useState('2025-03-11');

  const tiposReporte = [
    { id: 'mensual', label: 'Reporte Mensual', icon: '📅', desc: 'Resumen del mes actual' },
    { id: 'anual', label: 'Reporte Anual', icon: '📊', desc: 'Estadísticas del año' },
    { id: 'personalizado', label: 'Personalizado', icon: '🔧', desc: 'Selecciona fechas' },
    { id: 'comparativo', label: 'Comparativo', icon: '📈', desc: 'Compara períodos' }
  ];

  const estadisticas = {
    totalBuques: 127,
    totalMovimientos: 254,
    promedioDiario: 8.5,
    tiempoPromedioEstadia: '2.3 días',
    buquesMasGrandes: 12,
    cargaTotal: '2.4M toneladas'
  };

  const reportesRecientes = [
    { id: 1, nombre: 'Reporte Mensual - Febrero 2025', fecha: '2025-03-01', tipo: 'Mensual', tamaño: '2.3 MB' },
    { id: 2, nombre: 'Estadísticas Anuales 2024', fecha: '2025-01-15', tipo: 'Anual', tamaño: '5.8 MB' },
    { id: 3, nombre: 'Análisis Primer Trimestre', fecha: '2025-01-05', tipo: 'Trimestral', tamaño: '3.1 MB' }
  ];

  return (
    <div className="space-y-6">

      {/* Estadísticas Principales */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <FileText className="w-10 h-10 mb-3" />
          <div className="text-3xl font-bold mb-2">{estadisticas.totalBuques}</div>
          <div className="text-blue-100 text-sm">Total de Buques</div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
          <TrendingUp className="w-10 h-10 mb-3" />
          <div className="text-3xl font-bold mb-2">{estadisticas.totalMovimientos}</div>
          <div className="text-green-100 text-sm">Total de Movimientos</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
          <BarChart3 className="w-10 h-10 mb-3" />
          <div className="text-3xl font-bold mb-2">{estadisticas.promedioDiario}</div>
          <div className="text-purple-100 text-sm">Promedio Diario</div>
        </div>
      </div>

      {/* Generador de Reportes */}
      <div className="bg-white rounded-xl shadow-md p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">📊 Generar Reporte</h2>

        {/* Selector de Tipo */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Tipo de Reporte
          </label>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {tiposReporte.map((tipo) => (
              <button
                key={tipo.id}
                onClick={() => setTipoReporte(tipo.id)}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  tipoReporte === tipo.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                }`}
              >
                <div className="text-3xl mb-2">{tipo.icon}</div>
                <div className="font-semibold text-gray-900 mb-1">{tipo.label}</div>
                <div className="text-xs text-gray-600">{tipo.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Rango de Fechas */}
        {tipoReporte === 'personalizado' && (
          <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Fecha Desde
                </label>
                <input
                  type="date"
                  value={fechaDesde}
                  onChange={(e) => setFechaDesde(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Fecha Hasta
                </label>
                <input
                  type="date"
                  value={fechaHasta}
                  onChange={(e) => setFechaHasta(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* Opciones de Reporte */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Incluir en el Reporte
          </label>
          <div className="space-y-3">
            <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
              <span className="text-gray-700">Estadísticas de Buques</span>
            </label>
            <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
              <span className="text-gray-700">Movimientos (Entradas/Salidas)</span>
            </label>
            <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
              <span className="text-gray-700">Control de Cargas</span>
            </label>
            <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
              <input type="checkbox" className="w-5 h-5 text-blue-600 rounded" />
              <span className="text-gray-700">Gráficos y Visualizaciones</span>
            </label>
            <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
              <input type="checkbox" className="w-5 h-5 text-blue-600 rounded" />
              <span className="text-gray-700">Análisis Comparativo</span>
            </label>
          </div>
        </div>

        {/* Botones de Acción */}
        <div className="flex gap-4">
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors shadow-md">
            <FileText className="w-5 h-5" />
            Generar Reporte PDF
          </button>
          <button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors shadow-md">
            <Download className="w-5 h-5" />
            Exportar Excel
          </button>
        </div>
      </div>

      {/* Métricas Detalladas */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">📈 Indicadores Clave</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
              <span className="text-gray-700">Tiempo Promedio de Estadía</span>
              <span className="font-bold text-blue-600">{estadisticas.tiempoPromedioEstadia}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
              <span className="text-gray-700">Buques de Gran Porte</span>
              <span className="font-bold text-green-600">{estadisticas.buquesMasGrandes}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
              <span className="text-gray-700">Carga Total Procesada</span>
              <span className="font-bold text-purple-600">{estadisticas.cargaTotal}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">🎯 Comparativa Mensual</h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Marzo 2025</span>
                <span className="font-semibold text-gray-900">127 buques</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-blue-600 h-3 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Febrero 2025</span>
                <span className="font-semibold text-gray-900">98 buques</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-green-600 h-3 rounded-full" style={{ width: '65%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Enero 2025</span>
                <span className="font-semibold text-gray-900">112 buques</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-purple-600 h-3 rounded-full" style={{ width: '75%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reportes Recientes */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6">
          <h3 className="text-xl font-bold">📁 Reportes Recientes</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {reportesRecientes.map((reporte) => (
              <div key={reporte.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{reporte.nombre}</h4>
                    <p className="text-sm text-gray-600">
                      {reporte.tipo} • {new Date(reporte.fecha).toLocaleDateString('es-AR')} • {reporte.tamaño}
                    </p>
                  </div>
                </div>
                <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors text-sm">
                  <Download className="w-4 h-4" />
                  Descargar
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
