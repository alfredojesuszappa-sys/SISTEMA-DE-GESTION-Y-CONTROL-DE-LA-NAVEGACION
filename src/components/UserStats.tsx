interface UserStatsProps {
  userRole?: 'supervisor' | 'operador' | 'visualizador';
}

export default function UserStats({ userRole }: UserStatsProps) {
  if (userRole !== 'supervisor') return null;

  const stats = [
    { label: 'Total de Usuarios', value: 12, color: 'bg-blue-500', icon: '👥' },
    { label: 'Supervisores', value: 3, color: 'bg-purple-500', icon: '👑' },
    { label: 'Operadores', value: 6, color: 'bg-green-500', icon: '⚙️' },
    { label: 'Visualizadores', value: 3, color: 'bg-yellow-500', icon: '👁️' },
  ];

  return (
    <div className='bg-gradient-to-r from-purple-600 to-purple-800 rounded-xl p-8 mb-8 text-white shadow-lg'>
      <h3 className='text-2xl font-bold mb-6'>📊 Estadísticas de Usuarios</h3>
      <div className='grid md:grid-cols-4 gap-6'>
        {stats.map((stat) => (
          <div key={stat.label} className='bg-white/20 backdrop-blur-sm rounded-lg p-6'>
            <div className='text-4xl mb-3'>{stat.icon}</div>
            <div className='text-3xl font-bold mb-2'>{stat.value}</div>
            <div className='text-purple-100 text-sm'>{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
