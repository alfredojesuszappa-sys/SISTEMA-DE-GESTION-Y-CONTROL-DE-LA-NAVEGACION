import { useState } from 'react';
import { Search, Filter, Ship, Calendar, FileText } from 'lucide-react';

interface ConsultasProps {
  userRole?: 'supervisor' | 'operador' | 'visualizador';
}

export default function Consultas({ userRole }: ConsultasProps) {
  const [tipoConsulta, setTipoConsulta] = useState('buque');
  const [searchTerm, setSearchTerm] = useState('');
  const [resultados, setResultados] = useState<any[]>([]);

  const tiposConsulta = [
    { id: 'buque', label: 'Por Buque (IMO o Nombre)', icon: '🚢' },
    { id: 'fecha', label: 'Por Fecha', icon: '📅' },
    { id: 'muelle', label: 'Por Muelle', icon: '⚓' },
    { id: 'bandera', label: 'Por Bandera', icon: '🏴' },
    { id: 'tipo', label: 'Por Tipo de Buque', icon: '📦' },
    { id: 'estado', label: 'Por Estado', icon: '📊' },
    { id: 'periodo', label: 'Por Período', icon: '📆' }
  ];

  const datosEjemplo = [
    { imo: '9876543', nombre: 'SANTA MARÍA', tipo: 'Buque Tanque', bandera: 'Argentina', estado: 'En Puerto', muelle: 'Muelle 3' },
    { imo: '9765432', nombre: 'LIBERTAD', tipo: 'Buque de Carga', bandera: 'Uruguay', estado: 'En Puerto', muelle: 'Muelle 1' },
    { imo: '9654321', nombre: 'INDEPENDENCE', tipo: 'Portacontenedores', bandera: 'USA', estado: 'Finalizado', muelle: 'Muelle 5' },
  ];

  const handleSearch = () => {
    if (searchTerm.trim()) {
      setResultados(datosEjemplo);
    } else {
      setResultados([]);
    }
  };

  return (
    <div className="space-y-6">

      {/* Estadísticas Rápidas */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <Ship className="w-10 h-10 mb-3" />
          <div className="text-3xl font-bold mb-2">127</div>
          <div className="text-blue-100 text-sm">Registros Totales</div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
          <Calendar className="w-10 h-10 mb-3" />
          <div className="text-3xl font-bold mb-2">24</div>
          <div className="text-green-100 text-sm">Este Mes</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
          <FileText className="w-10 h-10 mb-3" />
          <div className="text-3xl font-bold mb-2">8</div>
          <div className="text-purple-100 text-sm">Hoy</div>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
          <Filter className="w-10 h-10 mb-3" />
          <div className="text-3xl font-bold mb-2">7</div>
          <div className="text-orange-100 text-sm">Tipos de Consulta</div>
        </div>
      </div>

      {/* Panel de Búsqueda */}
      <div className="bg-white rounded-xl shadow-md p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">🔍 Sistema de Consultas</h2>

        {/* Selector de Tipo */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Seleccione el tipo de consulta
          </label>
          <div className="grid md:grid-cols-4 gap-3">
            {tiposConsulta.map((tipo) => (
              <button
                key={tipo.id}
                onClick={() => setTipoConsulta(tipo.id)}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  tipoConsulta === tipo.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                }`}
              >
                <div className="text-2xl mb-2">{tipo.icon}</div>
                <div className="text-sm font-semibold text-gray-700">{tipo.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Campo de Búsqueda */}
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              placeholder={`Buscar por ${tiposConsulta.find(t => t.id === tipoConsulta)?.label.toLowerCase()}...`}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors shadow-md"
          >
            Buscar
          </button>
        </div>
      </div>

      {/* Resultados */}
      {resultados.length > 0 && (
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6">
            <h3 className="text-xl font-bold">📋 Resultados de la Búsqueda ({resultados.length})</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left p-4 font-semibold text-gray-700">IMO</th>
                  <th className="text-left p-4 font-semibold text-gray-700">Nombre</th>
                  <th className="text-left p-4 font-semibold text-gray-700">Tipo</th>
                  <th className="text-left p-4 font-semibold text-gray-700">Bandera</th>
                  <th className="text-left p-4 font-semibold text-gray-700">Estado</th>
                  <th className="text-left p-4 font-semibold text-gray-700">Muelle</th>
                  <th className="text-left p-4 font-semibold text-gray-700">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {resultados.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4 font-mono text-sm font-semibold text-blue-600">{item.imo}</td>
                    <td className="p-4 font-semibold text-gray-900">{item.nombre}</td>
                    <td className="p-4 text-gray-600">{item.tipo}</td>
                    <td className="p-4 text-gray-600">{item.bandera}</td>
                    <td className="p-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        item.estado === 'En Puerto' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {item.estado}
                      </span>
                    </td>
                    <td className="p-4 text-gray-600">{item.muelle}</td>
                    <td className="p-4">
                      <button className="text-blue-600 hover:text-blue-800 font-semibold text-sm">
                        Ver Detalle →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Info de ayuda */}
      <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg">
        <h4 className="font-bold text-blue-900 mb-2">💡 Consejos de búsqueda</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Puedes buscar por número IMO (7 dígitos) o nombre del buque</li>
          <li>• Usa el filtro por fecha para ver movimientos en un rango específico</li>
          <li>• Los resultados se exportan automáticamente a Excel</li>
          <li>• Todos los usuarios pueden realizar consultas</li>
        </ul>
      </div>

    </div>
  );
}
