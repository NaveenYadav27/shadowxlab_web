import React, { createContext, useContext, useState } from 'react';

interface AuthContextType {
  isAdmin: boolean;
  isAuthenticated: boolean;
  userEmail: string | null;
  userName: string | null;
  user: { email: string; name: string } | null;
  logout: () => void;
  signOut: () => void;
  trackActivity: (activity: string) => void;
}

const AuthContext = createContext<AuthContextType>({
  isAdmin: true,
  isAuthenticated: true,
  userEmail: 'admin@orionfs.com',
  userName: 'Admin User',
  user: { email: 'admin@orionfs.com', name: 'Admin User' },
  logout: () => {},
  signOut: () => {},
  trackActivity: () => {},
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
      user: { email: 'admin@orionfs.com', name: 'Admin User' },
      logout: () => console.log('Logout'),
      signOut: () => console.log('Sign out'),
      trackActivity: (activity: string) => console.log('Activity:', activity),
    }}>
      {children}
    </AuthContext.Provider>
  );
}
