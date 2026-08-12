const fs = require('fs');

// 1. Fix Patient type to include address
let dataContext = fs.readFileSync('src/contexts/DataContext.tsx', 'utf-8');
dataContext = dataContext.replace(/bloodGroup: string;/g, "bloodGroup: string;\n  address?: string;");
fs.writeFileSync('src/contexts/DataContext.tsx', dataContext);

// 2. Fix useNavigate in appointments.tsx
let appt = fs.readFileSync('src/pages/appointments.tsx', 'utf-8');
if (!appt.includes("import { useNavigate }")) {
    appt = `import { useNavigate } from 'react-router-dom';\n` + appt;
}
fs.writeFileSync('src/pages/appointments.tsx', appt);

// 3. Fix deletePatient in patients.tsx
let patients = fs.readFileSync('src/pages/patients.tsx', 'utf-8');
patients = patients.replace(/const \{ patients \} = useData\(\);/, "const { patients, deletePatient } = useData();");
fs.writeFileSync('src/pages/patients.tsx', patients);

// 4. Also fix patient.address in patient-details.tsx if we replaced it weirdly earlier
let pd = fs.readFileSync('src/pages/patient-details.tsx', 'utf-8');
pd = pd.replace(/'';/g, "patient.address || 'N/A';");
fs.writeFileSync('src/pages/patient-details.tsx', pd);

