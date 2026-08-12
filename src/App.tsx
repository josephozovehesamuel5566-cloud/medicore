import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from './components/ui/sonner'
import DesignSystem from './pages/design-system'
import { AppShell } from "@/components/layout/AppShell"
import DashboardPage from "./pages/dashboard"
import DoctorDashboard from "./pages/portals/DoctorDashboard"
import PatientsPage from "./pages/patients"
import PatientDetailsPage from "./pages/patient-details"
import AppointmentsPage from "./pages/appointments"
import LaboratoryPage from "./pages/laboratory"
import PharmacyPage from "./pages/pharmacy"
import BillingPage from "./pages/billing"
import SettingsPage from "./pages/settings"
import InventoryPage from "./pages/inventory"
import MedicalRecordsPage from "./pages/medical-records"
import LoginPage from "./pages/login"
import RegisterPage from "./pages/register"
import LandingPage from "./pages/landing"
import PatientDashboard from "./pages/portals/PatientDashboard"
import { AuthProvider } from "./contexts/AuthContext"
import { DataProvider } from "./contexts/DataContext"
import { ProtectedRoute } from "./components/layout/ProtectedRoute"
import { ThemeProvider } from 'next-themes'

// We will use AppShell as the layout for all portals, it will dynamically adjust its navigation.

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <BrowserRouter>
            <AuthProvider>
              <DataProvider>
                <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/design-system" element={<DesignSystem />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                
                {/* Admin Portal */}
                <Route path="/admin" element={<ProtectedRoute allowedRoles={['super_admin', 'hospital_admin']} />}>
                  <Route element={<AppShell />}>
                    <Route index element={<DashboardPage />} />
                    <Route path="patients" element={<PatientsPage />} />
                    <Route path="patients/:id" element={<PatientDetailsPage />} />
                    <Route path="appointments" element={<AppointmentsPage />} />
                    <Route path="billing" element={<BillingPage />} />
                    <Route path="inventory" element={<InventoryPage />} />
                    <Route path="settings" element={<SettingsPage />} />
                  </Route>
                </Route>

                {/* Doctor Portal */}
                <Route path="/portal/doctor" element={<ProtectedRoute allowedRoles={['doctor', 'super_admin']} />}>
                  <Route element={<AppShell />}>
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="dashboard" element={<DoctorDashboard />} />
                    <Route path="patients" element={<PatientsPage />} />
                    <Route path="patients/:id" element={<PatientDetailsPage />} />
                    <Route path="appointments" element={<AppointmentsPage />} />
                  </Route>
                </Route>

                {/* Laboratory Portal */}
                <Route path="/portal/laboratory" element={<ProtectedRoute allowedRoles={['lab_scientist', 'super_admin']} />}>
                  <Route element={<AppShell />}>
                    <Route index element={<LaboratoryPage />} />
                  </Route>
                </Route>

                {/* Pharmacy Portal */}
                <Route path="/portal/pharmacy" element={<ProtectedRoute allowedRoles={['pharmacist', 'super_admin']} />}>
                  <Route element={<AppShell />}>
                    <Route index element={<PharmacyPage />} />
                  </Route>
                </Route>
                
                {/* Patient Portal */}
                <Route path="/portal/patient" element={<ProtectedRoute allowedRoles={['patient', 'super_admin']} />}>
                  <Route element={<AppShell />}>
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="dashboard" element={<PatientDashboard />} />
                    <Route path="appointments" element={<AppointmentsPage />} />
                  </Route>
                </Route>
                
                {/* Fallbacks */}
                <Route path="/app/*" element={<Navigate to="/login" replace />} />
                <Route path="*" element={<Navigate to="/login" replace />} />
              </Routes>
              <Toaster position="top-right" />
              </DataProvider>
            </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
