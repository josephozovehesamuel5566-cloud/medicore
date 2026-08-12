const fs = require('fs');
let patients = fs.readFileSync('src/pages/patients.tsx', 'utf-8');
patients = patients.replace(/const \{ patients, addPatient \} = useData\(\);/, "const { patients, addPatient, deletePatient } = useData();");
fs.writeFileSync('src/pages/patients.tsx', patients);
