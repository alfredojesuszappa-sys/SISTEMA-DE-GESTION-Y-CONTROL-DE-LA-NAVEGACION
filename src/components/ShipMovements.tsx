import { useState, useEffect } from 'react';
import { Anchor, Ship, Clock, Save, Search } from 'lucide-react';

interface Movement {
  id: number;
  imo: string;
  nombre: string;
  tipo: 'entrada' | 'salida';
  fecha_entrada?: string;
  hora_entrada?: string;
  fecha_salida?: string;
  hora_salida?: string;
  muelle: string;
  estado: 'en_puerto' | 'en_transito' | 'finalizado';
  tiempo_puerto?: string;
}

interface ShipMovementsProps {
  userRole?: 'supervisor' | 'operador' | 'visualizador';
}

export default function ShipMovements({ userRole }: ShipMovementsProps) {
  const [movements, setMovements] = useState<Movement[]>([
    {
      id: 1,
      imo: '9876543',
      nombre: 'SANTA MARÍA',
      tipo: 'entrada',
      fecha_entrada: '2025-03-10',
      hora_entrada: '14:30',
      muelle: 'Muelle 3',
      estado: 'en_puerto'
    },
    {
      id: 2,
      imo: '9765432',
      nombre: 'LIBERTAD',
      tipo: 'entrada',
      fecha_entrada: '2025-03-09',
      hora_entrada: '08:15',
      muelle: 'Muelle 1',
      estado: 'en_puerto'
    },
    {
      id: 3,
      imo: '9654321',
      nombre: 'INDEPENDENCE',
      tipo: 'salida',
      fecha_entrada: '2025-03-08',
      hora_entrada: '10:00',
      fecha_salida: '2025-03-10',
      hora_salida: '16:45',
      muelle: 'Muelle 5',
      estado: 'finalizado',
      tiempo_puerto: '2 días 6 horas'
    }
  ]);

  const [formData, setFormData] = useState({
    imo: '',
    nombre: '',
    tipo: 'entrada' as 'entrada' | 'salida',
    muelle: '',
    observaciones: ''
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());

  const canEdit = userRole === 'supervisor' || userRole === 'operador';

  // Actualizar reloj cada segundo
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Calcular tiempo en puerto
  const calculateTimeInPort = (fechaEntrada: string, horaEntrada: string) => {
    const entrada = new Date(`${fechaEntrada}T${horaEntrada}`);
    const ahora = new Date();
    const diff = ahora.getTime() - entrada.getTime();

    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (dias > 0) {
      return `${dias}d ${horas}h ${minutos}m`;
    } else if (horas > 0) {
      return `${horas}h ${minutos}m`;
    } else {
      return `${minutos}m`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const now = new Date();
    const fecha = now.toISOString().split('T')[0];
    const hora = now.toTimeString().split(' ')[0].slice(0, 5);

    const newMovement: Movement = {
      id: movements.length + 1,
      imo: formData.imo,
      nombre: formData.nombre,
      tipo: formData.tipo,
      muelle: formData.muelle,
      estado: formData.tipo === 'entrada' ? 'en_puerto' : 'en_transito',
      ...(formData.tipo === 'entrada' 
        ? { fecha_entrada: fecha, hora_entrada: hora }
        : { fecha_salida: fecha, hora_salida: hora })
    };

    setMovements([newMovement, ...movements]);
    setFormData({ imo: '', nombre: '', tipo: 'entrada', muelle: '', observaciones: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const filteredMovements = movements.filter(m => 
    m.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.imo.includes(searchTerm)
  );

  const stats = {
    enPuerto: movements.filter(m => m.estado === 'en_puerto').length,
    enTransito: movements.filter(m => m.estado === 'en_transito').length,
    totalHoy: movements.filter(m => {
      const hoy = new Date().toISOString().split('T')[0];
      return m.fecha_entrada === hoy || m.fecha_salida === hoy;
    }).length
  };

  return (
    <div className="space-y-6">

      {/* Reloj en Tiempo Real */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-blue-200 mb-1">Hora Actual del Sistema</div>
            <div className="text-3xl font-bold font-mono">
              {currentTime.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </div>
            <div className="text-blue-200 mt-1">
              {currentTime.toLocaleDateString('es-AR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
          </div>
          <Clock className="w-16 h-16 text-blue-300" />
        </div>
      </div>

      {/* Estadísticas */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
          <Anchor className="w-10 h-10 mb-3" />
          <div className="text-3xl font-bold mb-2">{stats.enPuerto}</div>
          <div className="text-green-100 text-sm">Buques en Puerto</div>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <Ship className="w-10 h-10 mb-3" />
          <div className="text-3xl font-bold mb-2">{stats.enTransito}</div>
          <div className="text-blue-100 text-sm">En Tránsito</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
          <Clock className="w-10 h-10 mb-3" />
          <div className="text-3xl font-bold mb-2">{stats.totalHoy}</div>
          <div className="text-purple-100 text-sm">Movimientos Hoy</div>
        </div>
      </div>

      {/* Formulario */}
      {canEdit && (
        <div className="bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">⚓ Registrar Movimiento</h2>

          <form onSubmit={handleSubmit} className="space-y-6">

            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Número IMO *
                </label>
                <input
                  type="text"
                  name="imo"
                  value={formData.imo}
                  onChange={handleChange}
                  required
                  maxLength={7}
                  pattern="\d{7}"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 font-mono text-lg"
                  placeholder="9876543"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nombre del Buque *
                </label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="SANTA MARÍA"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Tipo de Movimiento *
                </label>
                <select
                  name="tipo"
                  value={formData.tipo}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="entrada">🟢 Entrada a Puerto</option>
                  <option value="salida">🔴 Salida de Puerto</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Muelle *
                </label>
                <select
                  name="muelle"
                  value={formData.muelle}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Seleccionar muelle</option>
                  <option value="Muelle 1">Muelle 1</option>
                  <option value="Muelle 2">Muelle 2</option>
                  <option value="Muelle 3">Muelle 3</option>
                  <option value="Muelle 4">Muelle 4</option>
                  <option value="Muelle 5">Muelle 5</option>
                </select>
              </div>

            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Observaciones
              </label>
              <textarea
                name="observaciones"
                value={formData.observaciones}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Información adicional..."
              />
            </div>

            <button
              type="submit"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors shadow-md"
            >
              <Save className="w-5 h-5" />
              Registrar Movimiento
            </button>

          </form>
        </div>
      )}

      {/* Búsqueda */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Buscar por IMO o nombre del buque..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Tabla de Movimientos */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6">
          <h3 className="text-xl font-bold">📊 Movimientos Recientes</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">IMO</th>
                <th className="text-left p-4 font-semibold text-gray-700">Buque</th>
                <th className="text-left p-4 font-semibold text-gray-700">Tipo</th>
                <th className="text-left p-4 font-semibold text-gray-700">Entrada</th>
                <th className="text-left p-4 font-semibold text-gray-700">Salida</th>
                <th className="text-left p-4 font-semibold text-gray-700">Muelle</th>
                <th className="text-left p-4 font-semibold text-gray-700">Tiempo en Puerto</th>
                <th className="text-left p-4 font-semibold text-gray-700">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredMovements.map((movement) => (
                <tr key={movement.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-mono text-sm font-semibold text-blue-600">{movement.imo}</td>
                  <td className="p-4 font-semibold text-gray-900">{movement.nombre}</td>
                  <td className="p-4">
                    {movement.tipo === 'entrada' ? (
                      <span className="inline-flex items-center gap-1 text-green-600 font-semibold">
                        🟢 Entrada
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-red-600 font-semibold">
                        🔴 Salida
                      </span>
                    )}
                  </td>
                  <td className="p-4 text-gray-600">
                    {movement.fecha_entrada && (
                      <div>
                        <div>{new Date(movement.fecha_entrada).toLocaleDateString('es-AR')}</div>
                        <div className="text-sm text-gray-500">{movement.hora_entrada}</div>
                      </div>
                    )}
                  </td>
                  <td className="p-4 text-gray-600">
                    {movement.fecha_salida ? (
                      <div>
                        <div>{new Date(movement.fecha_salida).toLocaleDateString('es-AR')}</div>
                        <div className="text-sm text-gray-500">{movement.hora_salida}</div>
                      </div>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="p-4 text-gray-600">{movement.muelle}</td>
                  <td className="p-4">
                    {movement.estado === 'en_puerto' && movement.fecha_entrada && movement.hora_entrada ? (
                      <span className="font-mono text-blue-600 font-semibold">
                        {calculateTimeInPort(movement.fecha_entrada, movement.hora_entrada)}
                      </span>
                    ) : movement.tiempo_puerto ? (
                      <span className="font-mono text-gray-600">{movement.tiempo_puerto}</span>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="p-4">
                    {movement.estado === 'en_puerto' && (
                      <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                        EN PUERTO
                      </span>
                    )}
                    {movement.estado === 'en_transito' && (
                      <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                        EN TRÁNSITO
                      </span>
                    )}
                    {movement.estado === 'finalizado' && (
                      <span className="inline-block px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-semibold">
                        FINALIZADO
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
