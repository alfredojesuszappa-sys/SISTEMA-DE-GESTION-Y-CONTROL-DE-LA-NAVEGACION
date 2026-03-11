export type UserRole = 'supervisor' | 'operador' | 'visualizador';

export interface Usuario {
  id: string;
  email: string;
  nombre: string;
  apellido: string;
  role: UserRole;
  estado: 'activo' | 'inactivo' | 'pendiente';
  created_at: string;
}

export interface Database {
  public: {
    Tables: {
      usuarios: {
        Row: Usuario;
        Insert: Omit<Usuario, 'id' | 'created_at'>;
        Update: Partial<Omit<Usuario, 'id' | 'created_at'>>;
      };
    };
  };
}
