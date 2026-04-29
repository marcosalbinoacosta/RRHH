import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Shell } from './components/Shell.jsx';
import LoginScreen from './screens/LoginScreen.jsx';
import DashboardScreen from './screens/DashboardScreen.jsx';
import EmployeesScreen from './screens/EmployeesScreen.jsx';
import EmployeeDetailScreen from './screens/EmployeeDetailScreen.jsx';
import ClockingsScreen from './screens/ClockingsScreen.jsx';
import CalcScreen from './screens/CalcScreen.jsx';
import ExportScreen from './screens/ExportScreen.jsx';
import VacationsScreen from './screens/VacationsScreen.jsx';
import OrgChartScreen from './screens/OrgChartScreen.jsx';
import FeedScreen from './screens/FeedScreen.jsx';
import OnboardingScreen from './screens/OnboardingScreen.jsx';
import PerformanceScreen from './screens/PerformanceScreen.jsx';
import PermisosScreen from './screens/PermisosScreen.jsx';
import MobilePortal from './screens/mobile/MobilePortal.jsx';
import MobileRequestVacation from './screens/mobile/MobileRequestVacation.jsx';
import { isAuthenticated } from './auth.js';

function RequireAuth({ children }) {
  const location = useLocation();
  if (!isAuthenticated()) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginScreen />} />

        <Route path="/m" element={<MobilePortal />} />
        <Route path="/m/solicitar-vacaciones" element={<MobileRequestVacation />} />

        <Route
          element={
            <RequireAuth>
              <Shell />
            </RequireAuth>
          }
        >
          <Route index element={<DashboardScreen />} />
          <Route path="comunicacion" element={<FeedScreen />} />
          <Route path="empleados" element={<EmployeesScreen />} />
          <Route path="empleados/:id" element={<EmployeeDetailScreen />} />
          <Route path="onboarding" element={<OnboardingScreen />} />
          <Route path="desempeno" element={<PerformanceScreen />} />
          <Route path="marcaciones" element={<ClockingsScreen />} />
          <Route path="calculo" element={<CalcScreen />} />
          <Route path="preliquidacion" element={<ExportScreen />} />
          <Route path="vacaciones" element={<VacationsScreen />} />
          <Route path="permisos" element={<PermisosScreen />} />
          <Route path="organigrama" element={<OrgChartScreen />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
