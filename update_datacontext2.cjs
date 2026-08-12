const fs = require('fs');
let content = fs.readFileSync('src/contexts/DataContext.tsx', 'utf-8');

// Replace LabResult type
const oldLabResultRegex = /export type LabResult = \{[\s\S]*?\};/;
const newLabResult = `export type LabResult = {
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
};`;
content = content.replace(oldLabResultRegex, newLabResult);

// Add Notification type
const oldNotificationRegex = /export type Patient = \{/;
const newNotification = `export type AppNotification = {
  id: string;
  userId: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  link?: string;
};

export type Patient = {`;
if (!content.includes('export type AppNotification =')) {
  content = content.replace(oldNotificationRegex, newNotification);
}

// Add deletePatient to DataContextType
if (!content.includes('deletePatient: (id: string) => void;')) {
  content = content.replace(/updatePatient: \(id: string, data: Partial<Patient>\) => void;/, `updatePatient: (id: string, data: Partial<Patient>) => void;
  deletePatient: (id: string) => void;`);
}

// Add deletePatient function to DataProvider
if (!content.includes('const deletePatient = (id: string) => {')) {
  content = content.replace(/const updatePatient =[\s\S]*?\};/, `$&
  const deletePatient = (id: string) => {
    setPatients(prev => prev.filter(p => p.id !== id));
  };`);
}

fs.writeFileSync('src/contexts/DataContext.tsx', content);
