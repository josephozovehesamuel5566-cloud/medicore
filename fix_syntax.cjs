const fs = require('fs');

let content = fs.readFileSync('src/pages/portals/DoctorDashboard.tsx', 'utf-8');
content = content.replace(/className=\{\\\`p-4/g, "className={`p-4");
content = content.replace(/: ''\}\\\`/g, ": ''}`");
fs.writeFileSync('src/pages/portals/DoctorDashboard.tsx', content);

let content2 = fs.readFileSync('src/pages/laboratory.tsx', 'utf-8');
content2 = content2.replace(/aria-label=\{\\\`View/g, "aria-label={`View");
content2 = content2.replace(/patientName\}\\\`/g, "patientName}`");
fs.writeFileSync('src/pages/laboratory.tsx', content2);
