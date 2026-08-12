const fs = require('fs');
let appt = fs.readFileSync('src/pages/appointments.tsx', 'utf-8');
if (!appt.includes('useNavigate')) {
  appt = appt.replace(/import \{ useState \} from 'react';/, "import { useState } from 'react';\nimport { useNavigate } from 'react-router-dom';");
  appt = appt.replace(/const \{ appointments, patients, addAppointment \} = useData\(\);/, "const { appointments, patients, addAppointment } = useData();\n  const navigate = useNavigate();");
  appt = appt.replace(/console\.log\('navigate', /g, "navigate(");
  fs.writeFileSync('src/pages/appointments.tsx', appt);
}
