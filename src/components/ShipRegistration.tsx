import { useState } from 'react';
import { Ship, Save, X, AlertCircle } from 'lucide-react';

interface ShipRegistrationProps {
  userRole?: 'supervisor' | 'operador' | 'visualizador';
}

export default function ShipRegistration({ userRole }: ShipRegistrationProps) {
  const [formData, setFormData] = useState({
    imo: '',
    nombre: '',
    tipo: '',
    bandera: '',
    eslora: '',
    manga: '',
    calado: '',
    tonelaje: '',
    puerto_origen: '',
    puerto_destino: '',
    capitan: '',
    armador: '',
    observaciones: ''
  });

  const [ships, setShips] = useState([
    { id: 1, imo: '9876543', nombre: 'SANTA MARÍA', tipo: 'Buque Tanque', bandera: 'Argentina', eslora: '180m', tonelaje: '50000 TRB', fecha: '2025-03-08' },
    { id: 2, imo: '9765432', nombre: 'LIBERTAD', tipo: 'Buque de Carga', bandera: 'Uruguay', eslora: '220m', tonelaje: '75000 TRB', fecha: '2025-03-09' },
    { id: 3, imo: '9654321', nombre: 'INDEPENDENCE', tipo: 'Portacontenedores', bandera: 'USA', eslora: '350m', tonelaje: '120000 TRB', fecha: '2025-03-10' },
  ]);

  const canEdit = userRole === 'supervisor' || userRole === 'operador';

  const validateIMO = (imo: string) => {
    // El número IMO tiene 7 dígitos
    return /^\d{7}$/.test(imo);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateIMO(formData.imo)) {
      alert('El número IMO debe tener exactamente 7 dígitos');
      return;
    }

    const newShip = {
      id: ships.length + 1,
      imo: formData.imo,
      nombre: formData.nombre,
      tipo: formData.tipo,
      bandera: formData.bandera,
      eslora: formData.eslora + 'm',
      tonelaje: formData.tonelaje + ' TRB',
      fecha: new Date().toISOString().split('T')[0]
    };
    setShips([...ships, newShip]);
    setFormData({
      imo: '',
      nombre: '',
      tipo: '',
      bandera: '',
      eslora: '',
      manga: '',
      calado: '',
      tonelaje: '',
      puerto_origen: '',
      puerto_destino: '',
      capitan: '',
      armador: '',
      observaciones: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="space-y-6">

      {/* Estadísticas */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <Ship className="w-10 h-10 mb-3" />
          <div className="text-3xl font-bold mb-2">{ships.length}</div>
          <div className="text-blue-100 text-sm">Buques Registrados</div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
          <div className="text-4xl mb-3">⚓</div>
          <div className="text-3xl font-bold mb-2">24</div>
          <div className="text-green-100 text-sm">En Puerto Ahora</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
          <div className="text-4xl mb-3">🌊</div>
          <div className="text-3xl font-bold mb-2">8</div>
          <div className="text-purple-100 text-sm">En Tránsito</div>
        </div>
      </div>

      {!canEdit && (
        <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-lg flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-yellow-800">Acceso de solo lectura</h4>
            <p className="text-sm text-yellow-700">Tu rol de <strong>{userRole}</strong> no permite registrar nuevos buques.</p>
          </div>
        </div>
      )}

      {/* Formulario de Registro */}
      {canEdit && (
        <div className="bg-white rounded-xl shadow-md p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Ship className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Registrar Nuevo Buque</h2>
              <p className="text-gray-600">Complete la información del buque</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* SECCIÓN: IDENTIFICACIÓN */}
            <div className="border-l-4 border-blue-500 pl-4 mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">🔖 Identificación</h3>
              <div className="grid md:grid-cols-2 gap-6">

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <span className="text-red-500">★</span> Número IMO *
                  </label>
                  <input
                    type="text"
                    name="imo"
                    value={formData.imo}
                    onChange={handleChange}
                    required
                    maxLength={7}
                    pattern="\d{7}"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-lg"
                    placeholder="Ej: 9876543"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    ℹ️ Número único de 7 dígitos asignado por la OMI
                  </p>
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ej: SANTA MARÍA"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tipo de Buque *
                  </label>
                  <select
                    name="tipo"
                    value={formData.tipo}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Seleccionar tipo</option>
                    <option value="Buque Tanque">Buque Tanque</option>
                    <option value="Buque de Carga">Buque de Carga</option>
                    <option value="Portacontenedores">Portacontenedores</option>
                    <option value="Buque Granelero">Buque Granelero</option>
                    <option value="Crucero">Crucero</option>
                    <option value="Remolcador">Remolcador</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Bandera *
                  </label>
                  <input
                    type="text"
                    name="bandera"
                    value={formData.bandera}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ej: Argentina"
                  />
                </div>

              </div>
            </div>

            {/* SECCIÓN: DIMENSIONES */}
            <div className="border-l-4 border-green-500 pl-4 mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">📏 Dimensiones</h3>
              <div className="grid md:grid-cols-4 gap-6">

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Eslora (m) *
                  </label>
                  <input
                    type="number"
                    name="eslora"
                    value={formData.eslora}
                    onChange={handleChange}
                    required
                    step="0.01"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="180"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Manga (m) *
                  </label>
                  <input
                    type="number"
                    name="manga"
                    value={formData.manga}
                    onChange={handleChange}
                    required
                    step="0.01"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="32"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Calado (m) *
                  </label>
                  <input
                    type="number"
                    name="calado"
                    value={formData.calado}
                    onChange={handleChange}
                    required
                    step="0.01"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="12"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tonelaje (TRB) *
                  </label>
                  <input
                    type="number"
                    name="tonelaje"
                    value={formData.tonelaje}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="50000"
                  />
                </div>

              </div>
            </div>

            {/* SECCIÓN: INFORMACIÓN ADICIONAL */}
            <div className="border-l-4 border-purple-500 pl-4 mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">📝 Información Adicional</h3>
              <div className="grid md:grid-cols-2 gap-6">

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Puerto de Origen
                  </label>
                  <input
                    type="text"
                    name="puerto_origen"
                    value={formData.puerto_origen}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ej: Buenos Aires"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Puerto de Destino
                  </label>
                  <input
                    type="text"
                    name="puerto_destino"
                    value={formData.puerto_destino}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ej: Montevideo"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Capitán
                  </label>
                  <input
                    type="text"
                    name="capitan"
                    value={formData.capitan}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Nombre del capitán"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Armador
                  </label>
                  <input
                    type="text"
                    name="armador"
                    value={formData.armador}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Empresa armadora"
                  />
                </div>

              </div>

              <div className="mt-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Observaciones
                </label>
                <textarea
                  name="observaciones"
                  value={formData.observaciones}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Información adicional..."
                />
              </div>
            </div>

            <div className="flex gap-4 pt-4 border-t border-gray-200">
              <button
                type="submit"
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors shadow-md"
              >
                <Save className="w-5 h-5" />
                Registrar Buque
              </button>
              <button
                type="button"
                onClick={() => setFormData({
                  imo: '', nombre: '', tipo: '', bandera: '', eslora: '', manga: '', calado: '',
                  tonelaje: '', puerto_origen: '', puerto_destino: '', capitan: '', armador: '', observaciones: ''
                })}
                className="flex items-center gap-2 bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                <X className="w-5 h-5" />
                Limpiar
              </button>
            </div>

          </form>
        </div>
      )}

      {/* Lista de Buques Registrados */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6">
          <h3 className="text-xl font-bold">📋 Buques Registrados Recientemente</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">IMO</th>
                <th className="text-left p-4 font-semibold text-gray-700">Nombre</th>
                <th className="text-left p-4 font-semibold text-gray-700">Tipo</th>
                <th className="text-left p-4 font-semibold text-gray-700">Bandera</th>
                <th className="text-left p-4 font-semibold text-gray-700">Eslora</th>
                <th className="text-left p-4 font-semibold text-gray-700">Tonelaje</th>
                <th className="text-left p-4 font-semibold text-gray-700">Fecha</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {ships.map((ship) => (
                <tr key={ship.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-mono text-sm font-semibold text-blue-600">{ship.imo}</td>
                  <td className="p-4 font-semibold text-gray-900">{ship.nombre}</td>
                  <td className="p-4 text-gray-600">{ship.tipo}</td>
                  <td className="p-4 text-gray-600">{ship.bandera}</td>
                  <td className="p-4 text-gray-600">{ship.eslora}</td>
                  <td className="p-4 text-gray-600">{ship.tonelaje}</td>
                  <td className="p-4 text-gray-600">{new Date(ship.fecha).toLocaleDateString('es-AR')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
