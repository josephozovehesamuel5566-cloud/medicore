import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 
  | 'super_admin' 
  | 'hospital_admin' 
  | 'doctor' 
  | 'nurse' 
  | 'lab_scientist' 
  | 'pharmacist' 
  | 'radiologist' 
  | 'records_officer' 
  | 'receptionist' 
  | 'billing_officer' 
  | 'inventory_officer'
  | 'patient';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  permissions: string[];
  avatar?: string;
  facility: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password?: string) => Promise<void>;
  logout: () => void;
}

const mockUsers: User[] = [
  {
    id: '1', name: 'System Admin', email: 'admin@medicore.com', role: 'super_admin', department: 'IT',
    permissions: ['*'], facility: 'MediCore General Hospital', avatar: 'https://i.pravatar.cc/150?u=super_admin',
  },
  {
    id: '2', name: 'Admin User', email: 'hospital@medicore.com', role: 'hospital_admin', department: 'Administration',
    permissions: ['patients.read', 'staff.manage', 'reports.read', 'settings.manage'], facility: 'MediCore General Hospital', avatar: 'https://i.pravatar.cc/150?u=hospital_admin',
  },
  {
    id: '3', name: 'Dr. Samuel Adeyemi', email: 'doctor@medicore.com', role: 'doctor', department: 'Internal Medicine',
    permissions: ['patients.read', 'patients.update', 'lab.requests.create', 'prescriptions.create'], facility: 'MediCore General Hospital', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
  },
  {
    id: '4', name: 'Nurse Grace', email: 'nurse@medicore.com', role: 'nurse', department: 'Inpatient Care',
    permissions: ['patients.read', 'vitals.create', 'notes.create'], facility: 'MediCore General Hospital', avatar: 'https://i.pravatar.cc/150?u=nurse',
  },
  {
    id: '5', name: 'James Doe', email: 'lab@medicore.com', role: 'lab_scientist', department: 'Laboratory',
    permissions: ['lab.requests.read', 'lab.results.create', 'lab.results.update', 'lab.results.finalize'], facility: 'MediCore General Hospital', avatar: 'https://i.pravatar.cc/150?u=lab',
  },
  {
    id: '6', name: 'Sarah Jenkins', email: 'pharmacist@medicore.com', role: 'pharmacist', department: 'Pharmacy',
    permissions: ['prescriptions.read', 'prescriptions.dispense', 'inventory.read'], facility: 'MediCore General Hospital', avatar: 'https://i.pravatar.cc/150?u=pharmacist',
  },
  {
    id: '7', name: 'Dr. Emily Ray', email: 'radiology@medicore.com', role: 'radiologist', department: 'Radiology',
    permissions: ['radiology.read', 'radiology.create'], facility: 'MediCore General Hospital', avatar: 'https://i.pravatar.cc/150?u=radiologist',
  },
  {
    id: '8', name: 'Mark Records', email: 'records@medicore.com', role: 'records_officer', department: 'Medical Records',
    permissions: ['patients.read', 'records.manage'], facility: 'MediCore General Hospital', avatar: 'https://i.pravatar.cc/150?u=records',
  },
  {
    id: '9', name: 'Michael Okoye', email: 'reception@medicore.com', role: 'receptionist', department: 'Front Desk',
    permissions: ['patients.read', 'patients.create', 'appointments.create'], facility: 'MediCore General Hospital', avatar: 'https://i.pravatar.cc/150?u=receptionist',
  },
  {
    id: '10', name: 'Anna Cash', email: 'billing@medicore.com', role: 'billing_officer', department: 'Finance',
    permissions: ['billing.read', 'billing.create', 'billing.update'], facility: 'MediCore General Hospital', avatar: 'https://i.pravatar.cc/150?u=billing',
  },
  {
    id: '11', name: 'Tom Stock', email: 'inventory@medicore.com', role: 'inventory_officer', department: 'Procurement',
    permissions: ['inventory.read', 'inventory.create', 'inventory.update'], facility: 'MediCore General Hospital', avatar: 'https://i.pravatar.cc/150?u=inventory',
  },
  {
    id: '12', name: 'Demo Patient', email: 'patient@medicore.com', role: 'patient', department: 'Patient',
    permissions: ['appointments.create', 'records.read'], facility: 'MediCore General Hospital', avatar: 'https://i.pravatar.cc/150?u=patient',
  }
];

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const storedUser = localStorage.getItem('medicore_user');
      if (storedUser) {
        return JSON.parse(storedUser);
      }
    } catch (e) {
      // Ignore parse errors
    }
    return null;
  });

  const login = async (email: string, password?: string) => {
    // In a real application, you would validate the password against a backend.
    // For this mock implementation, we check if the user exists and the password is provided.
    if (!email || !password) {
      throw new Error('Email and password are required');
    }
    
    // For demo architecture, allow this specific secure mock password.
    if (password !== 'Medicore123!') {
      throw new Error('Invalid credentials. Please check your email and password and try again.');
    }

    const foundUser = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (!foundUser) {
      throw new Error('Invalid credentials. Please check your email and password and try again.');
    }

    setUser(foundUser);
    localStorage.setItem('medicore_user', JSON.stringify(foundUser));
    return Promise.resolve();
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('medicore_user');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
