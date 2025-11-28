import React, { createContext, useState, useContext, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  sexuality?: string;
  height?: number;
  weight?: number;
  favoriteSport?: string;
  matchesPlayed: number;
  rankingPosition: number;
  attendanceRate: number;
  avatar?: string;
}

interface AuthContextData {
  signed: boolean;
  user: User | null;
  loading: boolean;
  signIn(email: string, password: string): Promise<void>;
  signUp(name: string, email: string, password: string): Promise<void>;
  signOut(): Promise<void>;
  updateUser(userData: Partial<User>): Promise<void>;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  async function signIn(email: string, password: string) {
    try {
      // Simulação de login - em produção, fazer requisição à API
      const mockUser: User = {
        id: '1',
        name: 'Jogador Exemplo',
        email,
        matchesPlayed: 15,
        rankingPosition: 5,
        attendanceRate: 85,
      };

      setUser(mockUser);
    } catch (error) {
      throw new Error('Erro ao fazer login');
    }
  }

  async function signUp(name: string, email: string, password: string) {
    try {
      // Simulação de cadastro - em produção, fazer requisição à API
      const newUser: User = {
        id: Date.now().toString(),
        name,
        email,
        matchesPlayed: 0,
        rankingPosition: 20,
        attendanceRate: 0,
      };

      setUser(newUser);
    } catch (error) {
      throw new Error('Erro ao criar conta');
    }
  }

  async function signOut() {
    try {
      setUser(null);
    } catch (error) {
      throw new Error('Erro ao sair');
    }
  }

  async function updateUser(userData: Partial<User>) {
    try {
      const updatedUser = { ...user, ...userData } as User;
      setUser(updatedUser);
    } catch (error) {
      throw new Error('Erro ao atualizar usuário');
    }
  }

  return (
    <AuthContext.Provider
      value={{
        signed: !!user,
        user,
        loading,
        signIn,
        signUp,
        signOut,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}