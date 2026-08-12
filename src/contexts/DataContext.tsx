import React, { createContext, useContext, useState, ReactNode, useMemo } from 'react';
import { useAuth } from './AuthContext';

export type AppNotification = {
  id: string;
  userId: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  link?: string;
};

export type Patient = {
  id: string;
  name: string;
  dob: string;
  status: string;
  department: string;
  lastVisit: string;
  email: string;
  phone: string;
  bloodGroup: string;
  address?: string;
};

export type Appointment = {
  id: string;
  patientId: string;
  patientName: string;
  time: string;
  date: string;
  duration: string;
  type: string;
  doctor: string;
  room: string;
  status: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled';
};

export type LabResult = {
  id: string;
  patientId: string;
  patientName: string;
  testName: string;
  requestedDate: string;
  resultDate?: string;
  status: 'Pending' | 'Processing' | 'Completed';
  doctor: string;
  value?: string;
  referenceRange?: string;
  specimenType?: string;
  priority?: string;
  units?: string;
  findings?: string;
  interpretation?: string;
  notes?: string;
  reviewedBy?: string;
  createdAt?: string;
};

export type PharmacyItem = {
  id: string;
  name: string;
  category: string;
  stock: number;
  unit: string;
  price: number;
};

export type Prescription = {
  id: string;
  patientId: string;
  patientName: string;
  medication: string;
  dosage: string;
  status: 'Pending' | 'Dispensed';
  date: string;
};

export type Invoice = {
  id: string;
  patientId: string;
  patientName: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  date: string;
  description: string;
};

export type MedicalRecord = {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  doctor: string;
  diagnosis: string;
  notes: string;
};

export type InventoryItem = {
  id: string;
  name: string;
  category: string;
  quantity: number;
  minQuantity: number;
  supplier: string;
};

interface DataContextType {
  patients: Patient[];
  appointments: Appointment[];
  labResults: LabResult[];
  pharmacyItems: PharmacyItem[];
  prescriptions: Prescription[];
  invoices: Invoice[];
  medicalRecords: MedicalRecord[];
  inventoryItems: InventoryItem[];
  notifications: AppNotification[];
  addPatient: (patient: Omit<Patient, 'id' | 'lastVisit'>) => void;
  updatePatient: (id: string, data: Partial<Patient>) => void;
  deletePatient: (id: string) => void;
  addAppointment: (appointment: Omit<Appointment, 'id'>) => void;
  updateAppointment: (id: string, data: Partial<Appointment>) => void;
  updateLabResult: (id: string, data: Partial<LabResult>) => void;
  addLabResult: (result: Omit<LabResult, 'id'>) => void;
  dispensePrescription: (id: string) => void;
  addPrescription: (prescription: Omit<Prescription, 'id'>) => void;
  payInvoice: (id: string) => void;
  addInvoice: (invoice: Omit<Invoice, 'id'>) => void;
  addMedicalRecord: (record: Omit<MedicalRecord, 'id'>) => void;
  addInventoryItem: (item: Omit<InventoryItem, 'id'>) => void;
  updateInventoryItem: (id: string, data: Partial<InventoryItem>) => void;
  addNotification: (notification: Omit<AppNotification, 'id' | 'createdAt' | 'isRead'>) => void;
  markNotificationRead: (id: string) => void;
}

const initialPatients: Patient[] = [
  { id: 'PT-8901', name: 'Eleanor Pena', dob: '1980-05-04', status: 'Admitted', department: 'Cardiology', lastVisit: 'Today', email: 'eleanor@example.com', phone: '555-0101', bloodGroup: 'O+' },
  { id: 'PT-8902', name: 'Jacob Jones', dob: '1992-11-12', status: 'Discharged', department: 'Neurology', lastVisit: '2 days ago', email: 'jacob@example.com', phone: '555-0102', bloodGroup: 'A-' },
  { id: 'PT-8903', name: 'Kristin Watson', dob: '1975-03-24', status: 'Observation', department: 'Emergency', lastVisit: 'Today', email: 'kristin@example.com', phone: '555-0103', bloodGroup: 'B+' },
  { id: 'PT-8904', name: 'Cody Fisher', dob: '2001-08-09', status: 'Admitted', department: 'Orthopedics', lastVisit: 'Yesterday', email: 'cody@example.com', phone: '555-0104', bloodGroup: 'AB+' },
  { id: 'PT-8905', name: 'Jane Cooper', dob: '1968-12-30', status: 'Outpatient', department: 'Oncology', lastVisit: '1 week ago', email: 'jane@example.com', phone: '555-0105', bloodGroup: 'O-' },
];

const initialAppointments: Appointment[] = [
  { id: 'APT-001', patientId: 'PT-8901', patientName: 'Amina Yusuf', time: '09:00 AM', date: new Date().toISOString().split('T')[0], duration: '30 min', type: 'Checkup', doctor: 'Dr. Smith', room: 'Room 102', status: 'Confirmed' },
  { id: 'APT-002', patientId: 'PT-8902', patientName: 'David Okon', time: '10:30 AM', date: new Date().toISOString().split('T')[0], duration: '45 min', type: 'Consultation', doctor: 'Dr. Chen', room: 'Room 205', status: 'Pending' },
  { id: 'APT-003', patientId: 'PT-8903', patientName: 'Sarah Johnson', time: '11:15 AM', date: new Date().toISOString().split('T')[0], duration: '15 min', type: 'Follow-up', doctor: 'Dr. Smith', room: 'Room 102', status: 'Confirmed' },
  { id: 'APT-004', patientId: 'PT-8904', patientName: 'Michael Brown', time: '01:00 PM', date: new Date().toISOString().split('T')[0], duration: '60 min', type: 'Procedure', doctor: 'Dr. Taylor', room: 'OR 1', status: 'Confirmed' },
  { id: 'APT-005', patientId: 'PT-8905', patientName: 'Emily Davis', time: '02:30 PM', date: new Date().toISOString().split('T')[0], duration: '30 min', type: 'Consultation', doctor: 'Dr. Chen', room: 'Room 205', status: 'Pending' },
];

const initialLabResults: LabResult[] = [
  { id: 'LAB-001', patientId: 'PT-8901', patientName: 'Eleanor Pena', testName: 'Complete Blood Count', requestedDate: '2023-10-25', resultDate: '2023-10-26', status: 'Completed', doctor: 'Dr. Smith', value: 'Normal', referenceRange: 'Normal' },
  { id: 'LAB-002', patientId: 'PT-8902', patientName: 'Jacob Jones', testName: 'Lipid Panel', requestedDate: new Date().toISOString().split('T')[0], status: 'Processing', doctor: 'Dr. Chen' },
  { id: 'LAB-003', patientId: 'PT-8903', patientName: 'Kristin Watson', testName: 'HbA1c', requestedDate: new Date().toISOString().split('T')[0], status: 'Pending', doctor: 'Dr. Taylor' },
];

const initialPharmacyItems: PharmacyItem[] = [
  { id: 'RX-101', name: 'Amoxicillin', category: 'Antibiotic', stock: 150, unit: 'Tablets', price: 15.00 },
  { id: 'RX-102', name: 'Lisinopril', category: 'Cardiovascular', stock: 80, unit: 'Tablets', price: 22.50 },
  { id: 'RX-103', name: 'Metformin', category: 'Antidiabetic', stock: 200, unit: 'Tablets', price: 10.00 },
  { id: 'RX-104', name: 'Ibuprofen', category: 'Analgesic', stock: 50, unit: 'Tablets', price: 5.00 },
];

const initialPrescriptions: Prescription[] = [
  { id: 'PRX-001', patientId: 'PT-8901', patientName: 'Eleanor Pena', medication: 'Lisinopril 10mg', dosage: '1 tablet daily', status: 'Pending', date: new Date().toISOString().split('T')[0] },
  { id: 'PRX-002', patientId: 'PT-8902', patientName: 'Jacob Jones', medication: 'Amoxicillin 500mg', dosage: '1 tablet every 8 hours', status: 'Dispensed', date: '2023-10-25' },
];

const initialInvoices: Invoice[] = [
  { id: 'INV-001', patientId: 'PT-8901', patientName: 'Eleanor Pena', amount: 150.00, status: 'Pending', date: new Date().toISOString().split('T')[0], description: 'Cardiology Consultation' },
  { id: 'INV-002', patientId: 'PT-8902', patientName: 'Jacob Jones', amount: 450.00, status: 'Paid', date: '2023-10-20', description: 'Orthopedic Procedure' },
  { id: 'INV-003', patientId: 'PT-8903', patientName: 'Kristin Watson', amount: 75.00, status: 'Overdue', date: '2023-09-15', description: 'Emergency Visit' },
];

const initialMedicalRecords: MedicalRecord[] = [
  { id: 'MR-001', patientId: 'PT-8901', patientName: 'Eleanor Pena', date: '2023-10-10', doctor: 'Dr. Smith', diagnosis: 'Hypertension', notes: 'Patient advised to reduce sodium intake.' },
  { id: 'MR-002', patientId: 'PT-8902', patientName: 'Jacob Jones', date: '2023-10-15', doctor: 'Dr. Chen', diagnosis: 'Migraine', notes: 'Prescribed medication. Follow up in 2 weeks.' }
];

const initialInventoryItems: InventoryItem[] = [
  { id: 'INV-001', name: 'Surgical Masks', category: 'Supplies', quantity: 500, minQuantity: 100, supplier: 'MedCorp' },
  { id: 'INV-002', name: 'Exam Gloves (M)', category: 'Supplies', quantity: 50, minQuantity: 200, supplier: 'HealthTech' },
  { id: 'INV-003', name: 'Defibrillator Pads', category: 'Equipment', quantity: 15, minQuantity: 10, supplier: 'CardioSys' }
];

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [patients, setPatients] = useState<Patient[]>(initialPatients);
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [labResults, setLabResults] = useState<LabResult[]>(initialLabResults);
  const [pharmacyItems, setPharmacyItems] = useState<PharmacyItem[]>(initialPharmacyItems);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(initialPrescriptions);
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
  const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>(initialMedicalRecords);
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>(initialInventoryItems);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);

  const addPatient = (patient: Omit<Patient, 'id' | 'lastVisit'>) => {
    const newPatient: Patient = {
      ...patient,
      id: `PT-${Math.floor(1000 + Math.random() * 9000)}`,
      lastVisit: 'New Patient',
    };
    setPatients(prev => [newPatient, ...prev]);
  };

  const updatePatient = (id: string, data: Partial<Patient>) => {
    setPatients(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));
  };

  const deletePatient = (id: string) => {
    setPatients(prev => prev.filter(p => p.id !== id));
  };

  const addAppointment = (appointment: Omit<Appointment, 'id'>) => {
    const newAppointment: Appointment = {
      ...appointment,
      id: `APT-${Math.floor(100 + Math.random() * 900)}`,
    };
    setAppointments(prev => [newAppointment, ...prev]);
  };

  const updateAppointment = (id: string, data: Partial<Appointment>) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, ...data } : a));
  };
  
  const updateLabResult = (id: string, data: Partial<LabResult>) => {
    setLabResults(prev => prev.map(l => l.id === id ? { ...l, ...data } : l));
  };
  
  const addLabResult = (result: Omit<LabResult, 'id'>) => {
    const newResult: LabResult = {
      ...result,
      id: `LAB-${Math.floor(100 + Math.random() * 900)}`,
    };
    setLabResults(prev => [newResult, ...prev]);
  };

  const dispensePrescription = (id: string) => {
    setPrescriptions(prev => prev.map(p => p.id === id ? { ...p, status: 'Dispensed' } : p));
  };
  
  const addPrescription = (prescription: Omit<Prescription, 'id'>) => {
    const newPrescription: Prescription = {
      ...prescription,
      id: `PRX-${Math.floor(100 + Math.random() * 900)}`,
    };
    setPrescriptions(prev => [newPrescription, ...prev]);
  };

  const payInvoice = (id: string) => {
    setInvoices(prev => prev.map(i => i.id === id ? { ...i, status: 'Paid' } : i));
  };
  
  const addInvoice = (invoice: Omit<Invoice, 'id'>) => {
    const newInvoice: Invoice = {
      ...invoice,
      id: `INV-${Math.floor(100 + Math.random() * 900)}`,
    };
    setInvoices(prev => [newInvoice, ...prev]);
  };

  const addMedicalRecord = (record: Omit<MedicalRecord, 'id'>) => {
    const newRecord: MedicalRecord = {
      ...record,
      id: `MR-${Math.floor(100 + Math.random() * 900)}`,
    };
    setMedicalRecords(prev => [newRecord, ...prev]);
  };

  const addNotification = (notification: Omit<AppNotification, 'id' | 'createdAt' | 'isRead'>) => {
    const newNotification: AppNotification = {
      ...notification,
      id: `NOTIF-${Math.floor(1000 + Math.random() * 9000)}`,
      isRead: false,
      createdAt: new Date().toISOString(),
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const addInventoryItem = (item: Omit<InventoryItem, 'id'>) => {
    const newItem: InventoryItem = {
      ...item,
      id: `INV-${Math.floor(100 + Math.random() * 900)}`,
    };
    setInventoryItems(prev => [newItem, ...prev]);
  };

  const updateInventoryItem = (id: string, data: Partial<InventoryItem>) => {
    setInventoryItems(prev => prev.map(i => i.id === id ? { ...i, ...data } : i));
  };

  
  const { user } = useAuth();
  
  // Simulated Row Level Security (RLS) and Backend Authorization
  // In a real application, the database (e.g. Supabase RLS policies) enforces this.
  const secureData = useMemo(() => {
    if (!user) {
      return {
        patients: [],
        appointments: [],
        prescriptions: [],
        labResults: [],
        notifications: []
      };
    }
    
    // If patient, only return their own data
    if (user.role === 'patient') {
      const patientId = 'PT-8901'; // Mock mapping for the demo patient
      return {
        patients: patients.filter(p => p.id === patientId),
        appointments: appointments.filter(a => a.patientId === patientId),
        prescriptions: prescriptions.filter(p => p.patientId === patientId),
        labResults: labResults.filter(l => l.patientId === patientId),
        notifications: notifications.filter(n => n.userId === user.id)
      };
    }
    
    // Otherwise return full data for clinical/admin staff
    // (A real app would filter by department/facility here as well)
    return {
      patients,
      appointments,
      prescriptions,
      labResults,
      notifications: notifications.filter(n => n.userId === user.id)
    };
  }, [user, patients, appointments, prescriptions, labResults, notifications]);

  return (
    <DataContext.Provider value={{ 
      patients, appointments, labResults, pharmacyItems, prescriptions, invoices, medicalRecords, inventoryItems,
      addPatient, updatePatient, deletePatient, 
      addAppointment, updateAppointment,
      updateLabResult, addLabResult,
      dispensePrescription, addPrescription,
      payInvoice, addInvoice,
      addMedicalRecord, addInventoryItem, updateInventoryItem,
      notifications, addNotification, markNotificationRead
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
