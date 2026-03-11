import { useState } from 'react';
import { Bell, X, Check, AlertCircle } from 'lucide-react';

interface NotificationBellProps {
  userRole?: 'supervisor' | 'operador' | 'visualizador';
}

export default function NotificationBell({ userRole }: NotificationBellProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (userRole !== 'supervisor') return null;

  const notifications = [
    {
      id: 1,
      type: 'user_request',
      title: 'Nueva solicitud de usuario',
      message: 'María González solicita acceso como Operador',
      time: 'Hace 5 minutos',
      unread: true
    },
    {
      id: 2,
      type: 'user_request',
      title: 'Solicitud de acceso',
      message: 'Carlos Pérez solicita acceso como Visualizador',
      time: 'Hace 2 horas',
      unread: true
    },
    {
      id: 3,
      type: 'info',
      title: 'Usuario aprobado',
      message: 'Has aprobado el acceso de Juan Martínez',
      time: 'Hace 1 día',
      unread: false
    }
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 hover:bg-white/10 rounded-full transition-colors"
      >
        <Bell className="w-6 h-6 text-white" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-96 bg-white rounded-lg shadow-2xl border border-gray-200 z-50">
          <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white p-4 rounded-t-lg flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              <h3 className="font-bold">Notificaciones</h3>
              {unreadCount > 0 && (
                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {unreadCount} nuevas
                </span>
              )}
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 rounded p-1">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                <Bell className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>No tienes notificaciones</p>
              </div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                    notification.unread ? 'bg-blue-50' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                      notification.type === 'user_request' 
                        ? 'bg-orange-100 text-orange-600' 
                        : 'bg-blue-100 text-blue-600'
                    }`}>
                      {notification.type === 'user_request' ? (
                        <AlertCircle className="w-5 h-5" />
                      ) : (
                        <Check className="w-5 h-5" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-semibold text-gray-900 text-sm">
                          {notification.title}
                        </h4>
                        {notification.unread && (
                          <span className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-1"></span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                      <p className="text-xs text-gray-400 mt-2">{notification.time}</p>
                      {notification.type === 'user_request' && (
                        <div className="flex gap-2 mt-3">
                          <button className="bg-green-500 hover:bg-green-600 text-white text-xs px-3 py-1 rounded transition-colors">
                            Aprobar
                          </button>
                          <button className="bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1 rounded transition-colors">
                            Rechazar
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-3 bg-gray-50 rounded-b-lg text-center">
            <a href="/gestion-usuarios" className="text-sm text-purple-600 hover:text-purple-800 font-semibold">
              Ver todas las notificaciones →
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
