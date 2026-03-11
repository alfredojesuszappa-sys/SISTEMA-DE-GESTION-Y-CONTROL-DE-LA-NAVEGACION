import { ReactNode } from 'react';

interface ProtectedActionProps {
  userRole?: 'supervisor' | 'operador' | 'visualizador';
  requiredRole: 'supervisor' | 'operador' | 'visualizador';
  children: ReactNode;
  fallback?: ReactNode;
}

export default function ProtectedAction({ 
  userRole, 
  requiredRole, 
  children, 
  fallback 
}: ProtectedActionProps) {
  const roleHierarchy = {
    supervisor: 3,
    operador: 2,
    visualizador: 1
  };

  const hasPermission = roleHierarchy[userRole || 'visualizador'] >= roleHierarchy[requiredRole];

  if (!hasPermission) {
    return fallback || null;
  }

  return <>{children}</>;
}
