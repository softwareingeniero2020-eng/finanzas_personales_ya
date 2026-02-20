import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('fp_current_user');
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const login = (email: string, password: string): boolean => {
    const users: Array<User & { password: string }> = JSON.parse(localStorage.getItem('fp_users') || '[]');
    const found = users.find(u => u.email === email && u.password === password);
    if (found) {
      const { password: _, ...userObj } = found;
      setUser(userObj);
      localStorage.setItem('fp_current_user', JSON.stringify(userObj));
      return true;
    }
    return false;
  };

  const register = (name: string, email: string, password: string): boolean => {
    const users: Array<User & { password: string }> = JSON.parse(localStorage.getItem('fp_users') || '[]');
    if (users.find(u => u.email === email)) return false;
    const newUser = { id: Date.now().toString(), name, email, password };
    users.push(newUser);
    localStorage.setItem('fp_users', JSON.stringify(users));
    const { password: _, ...userObj } = newUser;
    setUser(userObj);
    localStorage.setItem('fp_current_user', JSON.stringify(userObj));

    // Init default data for new user
    const defaultCategories = [
      { id: '1', name: 'Alimentación', budget: 400 },
      { id: '2', name: 'Transporte', budget: 150 },
      { id: '3', name: 'Vivienda', budget: 700 },
      { id: '4', name: 'Entretenimiento', budget: 100 },
      { id: '5', name: 'Servicios', budget: 200 },
    ];
    localStorage.setItem(`fp_categories_${newUser.id}`, JSON.stringify(defaultCategories));
    localStorage.setItem(`fp_movements_${newUser.id}`, JSON.stringify([]));
    localStorage.setItem(`fp_budget_${newUser.id}`, JSON.stringify({ income: 2000 }));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('fp_current_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}