const fs = require('fs');

let content = fs.readFileSync('src/pages/laboratory.tsx', 'utf-8');
content = content.replace(/\\\$/g, "$");
content = content.replace(/\\\`/g, "`");
fs.writeFileSync('src/pages/laboratory.tsx', content);

let content2 = fs.readFileSync('src/pages/portals/DoctorDashboard.tsx', 'utf-8');
content2 = content2.replace(/\\\$/g, "$");
content2 = content2.replace(/\\\`/g, "`");
fs.writeFileSync('src/pages/portals/DoctorDashboard.tsx', content2);
