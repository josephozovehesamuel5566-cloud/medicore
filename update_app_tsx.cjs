const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf-8');

// Add import
const oldImport = /import DashboardPage from "\.\/pages\/dashboard"/;
const newImport = `import DashboardPage from "./pages/dashboard"
import DoctorDashboard from "./pages/portals/DoctorDashboard"`;
content = content.replace(oldImport, newImport);

// Replace placeholder
const oldPlaceholder = /<Route path="dashboard" element=\{<div>Doctor Dashboard Coming Soon \(Requires Custom File\)<\/div>\} \/>/;
const newPlaceholder = `<Route path="dashboard" element={<DoctorDashboard />} />`;
content = content.replace(oldPlaceholder, newPlaceholder);

fs.writeFileSync('src/App.tsx', content);
