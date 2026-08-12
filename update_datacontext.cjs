const fs = require('fs');
let content = fs.readFileSync('src/contexts/DataContext.tsx', 'utf-8');

// Replace LabResult interface
const oldLabResultRegex = /export interface LabResult \{[\s\S]*?\}/;
const newLabResult = `export interface LabResult {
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
}`;
content = content.replace(oldLabResultRegex, newLabResult);

// Add Notification interface
const oldNotificationRegex = /export interface Patient \{/;
const newNotification = `export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  link?: string;
}

export interface Patient {`;
if (!content.includes('interface AppNotification')) {
  content = content.replace(oldNotificationRegex, newNotification);
}

// Add notifications array to DataContextType
content = content.replace(/inventoryItems: InventoryItem\[\];/, `inventoryItems: InventoryItem[];
  notifications: AppNotification[];`);

// Add addNotification to DataContextType
content = content.replace(/updateInventoryItem: \(id: string, data: Partial<InventoryItem>\) => void;/, `updateInventoryItem: (id: string, data: Partial<InventoryItem>) => void;
  addNotification: (notification: Omit<AppNotification, 'id' | 'createdAt' | 'isRead'>) => void;
  markNotificationRead: (id: string) => void;`);

// Add state for notifications in DataProvider
content = content.replace(/const \[inventoryItems, setInventoryItems\] = useState<InventoryItem\[\]>\(initialInventoryItems\);/, `const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>(initialInventoryItems);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);`);

// Add functions to DataProvider
const addMedicalRecordRegex = /const addInventoryItem = \(item: Omit<InventoryItem, 'id'>\) => \{/;
const notificationFunctions = `const addNotification = (notification: Omit<AppNotification, 'id' | 'createdAt' | 'isRead'>) => {
    const newNotification: AppNotification = {
      ...notification,
      id: \`NOTIF-\${Math.floor(1000 + Math.random() * 9000)}\`,
      isRead: false,
      createdAt: new Date().toISOString(),
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const addInventoryItem = (item: Omit<InventoryItem, 'id'>) => {`;
if (!content.includes('addNotification =')) {
  content = content.replace(addMedicalRecordRegex, notificationFunctions);
}

// Add to context provider value
content = content.replace(/addMedicalRecord, addInventoryItem, updateInventoryItem/, `addMedicalRecord, addInventoryItem, updateInventoryItem,
      notifications, addNotification, markNotificationRead`);

fs.writeFileSync('src/contexts/DataContext.tsx', content);
