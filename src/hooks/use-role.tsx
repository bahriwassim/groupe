'use client';

import { createContext, useContext, useState, Dispatch, SetStateAction } from 'react';

export type UserRole = 'Admin' | 'Sales' | 'Planning' | 'Production' | 'Quality' | 'Accounting';

export const ALL_ROLES: UserRole[] = ['Admin', 'Sales', 'Planning', 'Production', 'Quality', 'Accounting'];

interface RoleContextType {
  role: UserRole;
  setRole: Dispatch<SetStateAction<UserRole>>;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export const RoleProvider = ({ children }: { children: React.ReactNode }) => {
  const [role, setRole] = useState<UserRole>('Sales'); // Default role

  return (
    <RoleContext.Provider value={{ role, setRole }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => {
  const context = useContext(RoleContext);
  if (context === undefined) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
};
