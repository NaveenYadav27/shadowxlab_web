import React, { createContext, useContext, useState } from 'react';

interface AuthContextType {
  isAdmin: boolean;
  isAuthenticated: boolean;
  userEmail: string | null;
  userName: string | null;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  isAdmin: true,
  isAuthenticated: true,
  userEmail: 'admin@orionfs.com',
  userName: 'Admin User',
  logout: () => {},
});

export function useAuthContext() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAdmin] = useState(true);

  return (
    <AuthContext.Provider value={{
      isAdmin,
      isAuthenticated: true,
      userEmail: 'admin@orionfs.com',
      userName: 'Admin User',
      logout: () => console.log('Logout'),
    }}>
      {children}
    </AuthContext.Provider>
  );
}
