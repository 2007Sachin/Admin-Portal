import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Shell } from './components/Shell';
import Login from './screens/Login';
import Dashboard from './screens/Dashboard';
import Departments from './screens/Departments';
import DepartmentDetail from './screens/DepartmentDetail';
import StudentsRisk from './screens/StudentsRisk';
import FacultyWorkload from './screens/FacultyWorkload';
import AcademicOps from './screens/AcademicOps';
import CareerReadiness from './screens/CareerReadiness';
import Reports from './screens/Reports';
import ReportPreview from './screens/ReportPreview';
import ActionBoard from './screens/ActionBoard';
import Announcements from './screens/Announcements';
import Settings from './screens/Settings';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* App Shell Routes */}
        <Route element={<Shell />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/departments/:id" element={<DepartmentDetail />} />
          <Route path="/students" element={<StudentsRisk />} />
          <Route path="/faculty" element={<FacultyWorkload />} />
          <Route path="/academics" element={<AcademicOps />} />
          <Route path="/career" element={<CareerReadiness />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/reports/preview" element={<ReportPreview />} />
          <Route path="/actions" element={<ActionBoard />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
