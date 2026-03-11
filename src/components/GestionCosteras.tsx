import { useState } from 'react';
import { Building2, Save, Search, MapPin, Phone, Mail } from 'lucide-react';

interface GestionCosterasProps {
  userRole?: 'supervisor' | 'operador' | 'visualizador';
}

export default function GestionCosteras({ userRole }: GestionCosterasProps) {
  const [formData, setFormData] = useState({
    nombre: '',
    cuit: '',
    direccion: '',
    localidad: '',
    provincia: '',
    codigo_postal: '',
    telefono: '',
    email: '',
    responsable: '',
    observaciones: ''
  });

  const [costeras, setCosteras] = useState([
    { 
      id: 1, 
      nombre: 'Terminal Portuaria SA', 
      cuit: '30-12345678-9', 
      localidad: 'Buenos Aires', 
      telefono: '011-4567-8900',
      email: 'contacto@terminal.com.ar',
      estado: 'Activa'
    },
    { 
      id: 2, 
      nombre: 'Operadora Marítima SRL', 
      cuit: '30-98765432-1', 
      localidad: 'Rosario', 
      telefono: '0341-456-7890',
      email: 'info@operadora.com.ar',
      estado: 'Activa'
    },
    { 
      id: 3, 
      nombre: 'Logística del Sur', 
      cuit: '30-55544433-3', 
      localidad: 'Bahía Blanca', 
      telefono: '0291-123-4567',
      email: 'logistica@sur.com.ar',
      estado: 'Activa'
    }
  ]);

  const canEdit = userRole === 'supervisor' || userRole === 'operador';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newCostera = {
      id: costeras.length + 1,
      nombre: formData.nombre,
      cuit: formData.cuit,
      localidad: formData.localidad,
      telefono: formData.telefono,
      email: formData.email,
      estado: 'Activa'
    };
    setCosteras([...costeras, newCostera]);
    setFormData({
      nombre: '', cuit: '', direccion: '', localidad: '', provincia: '',
      codigo_postal: '', telefono: '', email: '', responsable: '', observaciones: ''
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
          <Building2 className="w-10 h-10 mb-3" />
          <div className="text-3xl font-bold mb-2">{costeras.length}</div>
          <div className="text-blue-100 text-sm">Empresas Costeras</div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
          <div className="text-4xl mb-3">✓</div>
          <div className="text-3xl font-bold mb-2">{costeras.filter(c => c.estado === 'Activa').length}</div>
          <div className="text-green-100 text-sm">Empresas Activas</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
          <div className="text-4xl mb-3">📍</div>
          <div className="text-3xl font-bold mb-2">3</div>
          <div className="text-purple-100 text-sm">Localidades</div>
        </div>
      </div>

      {/* Formulario de Registro */}
      {canEdit && (
        <div className="bg-white rounded-xl shadow-md p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Building2 className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Registrar Empresa Costera</h2>
              <p className="text-gray-600">Alta de nuevas empresas costeras</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* DATOS DE LA EMPRESA */}
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="text-lg font-bold text-gray-900 mb-4">🏢 Datos de la Empresa</h3>
              <div className="grid md:grid-cols-2 gap-6">

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Razón Social *
                  </label>
                  <input
                    type="text"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Ej: Terminal Portuaria SA"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    CUIT *
                  </label>
                  <input
                    type="text"
                    name="cuit"
                    value={formData.cuit}
                    onChange={handleChange}
                    required
                    pattern="\d{2}-\d{8}-\d{1}"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 font-mono"
                    placeholder="30-12345678-9"
                  />
                </div>

              </div>
            </div>

            {/* DOMICILIO */}
            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="text-lg font-bold text-gray-900 mb-4">📍 Domicilio</h3>
              <div className="grid md:grid-cols-2 gap-6">

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Dirección *
                  </label>
                  <input
                    type="text"
                    name="direccion"
                    value={formData.direccion}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Calle y número"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Localidad *
                  </label>
                  <input
                    type="text"
                    name="localidad"
                    value={formData.localidad}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Ej: Buenos Aires"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Provincia *
                  </label>
                  <select
                    name="provincia"
                    value={formData.provincia}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Seleccionar provincia</option>
                    <option value="Buenos Aires">Buenos Aires</option>
                    <option value="Santa Fe">Santa Fe</option>
                    <option value="Entre Ríos">Entre Ríos</option>
                    <option value="Chubut">Chubut</option>
                    <option value="Tierra del Fuego">Tierra del Fuego</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Código Postal
                  </label>
                  <input
                    type="text"
                    name="codigo_postal"
                    value={formData.codigo_postal}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="1234"
                  />
                </div>

              </div>
            </div>

            {/* CONTACTO */}
            <div className="border-l-4 border-purple-500 pl-4">
              <h3 className="text-lg font-bold text-gray-900 mb-4">📞 Datos de Contacto</h3>
              <div className="grid md:grid-cols-2 gap-6">

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="011-1234-5678"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="contacto@empresa.com.ar"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Responsable
                  </label>
                  <input
                    type="text"
                    name="responsable"
                    value={formData.responsable}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Nombre del responsable"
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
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
                Registrar Empresa
              </button>
              <button
                type="button"
                onClick={() => setFormData({
                  nombre: '', cuit: '', direccion: '', localidad: '', provincia: '',
                  codigo_postal: '', telefono: '', email: '', responsable: '', observaciones: ''
                })}
                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Limpiar
              </button>
            </div>

          </form>
        </div>
      )}

      {/* Lista de Empresas */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6">
          <h3 className="text-xl font-bold">🏢 Empresas Costeras Registradas</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Empresa</th>
                <th className="text-left p-4 font-semibold text-gray-700">CUIT</th>
                <th className="text-left p-4 font-semibold text-gray-700">Localidad</th>
                <th className="text-left p-4 font-semibold text-gray-700">Teléfono</th>
                <th className="text-left p-4 font-semibold text-gray-700">Email</th>
                <th className="text-left p-4 font-semibold text-gray-700">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {costeras.map((costera) => (
                <tr key={costera.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-semibold text-gray-900">{costera.nombre}</td>
                  <td className="p-4 font-mono text-sm text-gray-600">{costera.cuit}</td>
                  <td className="p-4 text-gray-600">{costera.localidad}</td>
                  <td className="p-4 text-gray-600">{costera.telefono}</td>
                  <td className="p-4 text-gray-600">{costera.email}</td>
                  <td className="p-4">
                    <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                      {costera.estado}
                    </span>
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
