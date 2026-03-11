import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import NotificationBell from './NotificationBell';

interface HeaderProps {
  userRole?: 'supervisor' | 'operador' | 'visualizador';
}

export default function Header({ userRole }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [operacionesOpen, setOperacionesOpen] = useState(false);
  const [estadisticasOpen, setEstadisticasOpen] = useState(false);

  const menuItems = {
    operaciones: [
      { href: '/registro-buques', label: 'Registro de Buques', icon: '📋' },
      { href: '/movimientos', label: 'Movimientos', icon: '⚓' },
      { href: '/gestion-costeras', label: 'Gestión Costeras', icon: '🏢' }
    ],
    estadisticas: [
      { href: '/consultas', label: 'Consultas', icon: '🔍' },
      { href: '/reportes', label: 'Reportes', icon: '📊' },
      { href: '/trafico-maritimo', label: 'Tráfico Marítimo', icon: '🚢' },
      { href: '/volumen-cargas', label: 'Volumen de Cargas', icon: '📦' }
    ]
  };

  return (
    <header className="bg-gradient-to-r from-[#1a1b1f] via-[#2c2d33] to-[#1a1b1f] text-white shadow-lg">
      {/* Franja Superior - Logo y Título */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                <span className="text-2xl">⚓</span>
              </div>
              <div>
                <h1 className="text-xl font-bold">Prefectura Naval Argentina</h1>
                <p className="text-sm text-gray-300">Portal de Gestión Naval</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <NotificationBell userRole={userRole} />
              <div className="hidden md:flex items-center gap-3 bg-white/10 rounded-full px-4 py-2">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-sm font-bold">
                  AJ
                </div>
                <span className="text-sm font-medium">Alfredo Zappa</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Franja de Navegación */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-6">
          <nav className="flex items-center justify-between py-3">

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-6">
              <a href="/" className="text-sm font-medium hover:text-blue-300 transition-colors">
                🏠 Inicio
              </a>

              {/* Menú Operaciones */}
              <div className="relative group">
                <button 
                  className="flex items-center gap-1 text-sm font-medium hover:text-blue-300 transition-colors"
                  onMouseEnter={() => setOperacionesOpen(true)}
                  onMouseLeave={() => setOperacionesOpen(false)}
                >
                  ⚙️ Operaciones
                  <ChevronDown className="w-4 h-4" />
                </button>
                {operacionesOpen && (
                  <div 
                    className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl py-2 z-50"
                    onMouseEnter={() => setOperacionesOpen(true)}
                    onMouseLeave={() => setOperacionesOpen(false)}
                  >
                    {menuItems.operaciones.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 transition-colors"
                      >
                        <span className="text-xl">{item.icon}</span>
                        <span className="font-medium">{item.label}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Menú Estadísticas */}
              <div className="relative group">
                <button 
                  className="flex items-center gap-1 text-sm font-medium hover:text-blue-300 transition-colors"
                  onMouseEnter={() => setEstadisticasOpen(true)}
                  onMouseLeave={() => setEstadisticasOpen(false)}
                >
                  📊 Estadísticas
                  <ChevronDown className="w-4 h-4" />
                </button>
                {estadisticasOpen && (
                  <div 
                    className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl py-2 z-50"
                    onMouseEnter={() => setEstadisticasOpen(true)}
                    onMouseLeave={() => setEstadisticasOpen(false)}
                  >
                    {menuItems.estadisticas.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 transition-colors"
                      >
                        <span className="text-xl">{item.icon}</span>
                        <span className="font-medium">{item.label}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {userRole === 'supervisor' && (
                <a href="/gestion-usuarios" className="text-sm font-medium hover:text-blue-300 transition-colors">
                  👥 Usuarios
                </a>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </nav>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#2c2d33] border-t border-white/10">
          <div className="container mx-auto px-6 py-4 space-y-3">
            <a href="/" className="block py-2 text-sm font-medium hover:text-blue-300">
              🏠 Inicio
            </a>
            <div className="border-t border-white/10 pt-3">
              <div className="text-xs font-semibold text-gray-400 mb-2">OPERACIONES</div>
              {menuItems.operaciones.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 py-2 text-sm hover:text-blue-300"
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
            <div className="border-t border-white/10 pt-3">
              <div className="text-xs font-semibold text-gray-400 mb-2">ESTADÍSTICAS</div>
              {menuItems.estadisticas.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 py-2 text-sm hover:text-blue-300"
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
            {userRole === 'supervisor' && (
              <div className="border-t border-white/10 pt-3">
                <a href="/gestion-usuarios" className="block py-2 text-sm font-medium hover:text-blue-300">
                  👥 Gestión de Usuarios
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Franja de Usuario/Acciones */}
      <div className="bg-white/5">
        <div className="container mx-auto px-6 py-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-4">
              <span className="text-gray-400">
                Rol: <span className="text-white font-semibold">{userRole?.toUpperCase()}</span>
              </span>
              <span className="text-gray-400">•</span>
              <span className="text-gray-400">
                Sistema: <span className="text-green-400">Online</span>
              </span>
            </div>
            <div className="hidden md:block text-gray-400">
              Última actualización: {new Date().toLocaleTimeString('es-AR')}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
