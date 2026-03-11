import { useState } from 'react';
import { UserPlus, Edit, Trash2, Search, Filter, CheckCircle, XCircle, Clock } from 'lucide-react';

interface User {
  id: number;
  name: string;
  email: string;
  role: 'supervisor' | 'operador' | 'visualizador';
  status: 'activo' | 'inactivo' | 'pendiente';
  createdAt: string;
}

interface UserManagementProps {
  userRole?: 'supervisor' | 'operador' | 'visualizador';
}

export default function UserManagement({ userRole }: UserManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState<string>('todos');
  const [showAddModal, setShowAddModal] = useState(false);

  const [users] = useState<User[]>([
    { id: 1, name: 'Alfredo Jesús Zappa', email: 'ajzappa@prefecturanaval.gov.ar', role: 'supervisor', status: 'activo', createdAt: '2025-01-15' },
    { id: 2, name: 'María González', email: 'mgonzalez@prefecturanaval.gov.ar', role: 'operador', status: 'pendiente', createdAt: '2025-03-10' },
    { id: 3, name: 'Carlos Pérez', email: 'cperez@prefecturanaval.gov.ar', role: 'visualizador', status: 'pendiente', createdAt: '2025-03-09' },
    { id: 4, name: 'Juan Martínez', email: 'jmartinez@prefecturanaval.gov.ar', role: 'operador', status: 'activo', createdAt: '2025-02-20' },
    { id: 5, name: 'Laura Fernández', email: 'lfernandez@prefecturanaval.gov.ar', role: 'visualizador', status: 'activo', createdAt: '2025-02-15' },
    { id: 6, name: 'Roberto Silva', email: 'rsilva@prefecturanaval.gov.ar', role: 'supervisor', status: 'activo', createdAt: '2025-01-20' },
  ]);

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'todos' || user.role === filterRole;
    return matchesSearch && matchesRole;
  });

  const getRoleBadge = (role: string) => {
    const styles = {
      supervisor: 'bg-purple-100 text-purple-800 border-purple-300',
      operador: 'bg-blue-100 text-blue-800 border-blue-300',
      visualizador: 'bg-green-100 text-green-800 border-green-300'
    };
    return styles[role as keyof typeof styles] || styles.visualizador;
  };

  const getStatusBadge = (status: string) => {
    const config = {
      activo: { bg: 'bg-green-100', text: 'text-green-800', icon: <CheckCircle className="w-4 h-4" /> },
      inactivo: { bg: 'bg-red-100', text: 'text-red-800', icon: <XCircle className="w-4 h-4" /> },
      pendiente: { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: <Clock className="w-4 h-4" /> }
    };
    return config[status as keyof typeof config] || config.activo;
  };

  const stats = {
    total: users.length,
    activos: users.filter(u => u.status === 'activo').length,
    pendientes: users.filter(u => u.status === 'pendiente').length,
    supervisores: users.filter(u => u.role === 'supervisor').length,
  };

  return (
    <div className="space-y-6">

      {/* Estadísticas */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <div className="text-3xl font-bold mb-2">{stats.total}</div>
          <div className="text-blue-100 text-sm">Total de Usuarios</div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
          <div className="text-3xl font-bold mb-2">{stats.activos}</div>
          <div className="text-green-100 text-sm">Usuarios Activos</div>
        </div>
        <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white shadow-lg">
          <div className="text-3xl font-bold mb-2">{stats.pendientes}</div>
          <div className="text-yellow-100 text-sm">Solicitudes Pendientes</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
          <div className="text-3xl font-bold mb-2">{stats.supervisores}</div>
          <div className="text-purple-100 text-sm">Supervisores</div>
        </div>
      </div>

      {/* Filtros y Búsqueda */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">

          <div className="flex-1 relative w-full md:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar por nombre o email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex gap-3 w-full md:w-auto">
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="flex-1 md:flex-none px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="todos">Todos los roles</option>
              <option value="supervisor">Supervisores</option>
              <option value="operador">Operadores</option>
              <option value="visualizador">Visualizadores</option>
            </select>

            {userRole === 'supervisor' && (
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors shadow-md"
              >
                <UserPlus className="w-5 h-5" />
                <span className="hidden md:inline">Nuevo Usuario</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Tabla de Usuarios */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left p-4 font-semibold text-gray-700">Usuario</th>
                <th className="text-left p-4 font-semibold text-gray-700">Email</th>
                <th className="text-left p-4 font-semibold text-gray-700">Rol</th>
                <th className="text-left p-4 font-semibold text-gray-700">Estado</th>
                <th className="text-left p-4 font-semibold text-gray-700">Fecha de Alta</th>
                {userRole === 'supervisor' && (
                  <th className="text-left p-4 font-semibold text-gray-700">Acciones</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredUsers.map((user) => {
                const statusConfig = getStatusBadge(user.status);
                return (
                  <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                          {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </div>
                        <span className="font-medium text-gray-900">{user.name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-gray-600">{user.email}</td>
                    <td className="p-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${getRoleBadge(user.role)}`}>
                        {user.role.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${statusConfig.bg} ${statusConfig.text}`}>
                        {statusConfig.icon}
                        {user.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-4 text-gray-600">{new Date(user.createdAt).toLocaleDateString('es-AR')}</td>
                    {userRole === 'supervisor' && (
                      <td className="p-4">
                        {user.status === 'pendiente' ? (
                          <div className="flex gap-2">
                            <button className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm font-medium transition-colors">
                              Aprobar
                            </button>
                            <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm font-medium transition-colors">
                              Rechazar
                            </button>
                          </div>
                        ) : (
                          <div className="flex gap-2">
                            <button className="p-2 hover:bg-blue-100 text-blue-600 rounded transition-colors">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button className="p-2 hover:bg-red-100 text-red-600 rounded transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-5xl mb-4">🔍</div>
            <p className="text-gray-500 text-lg">No se encontraron usuarios</p>
          </div>
        )}
      </div>

    </div>
  );
}
