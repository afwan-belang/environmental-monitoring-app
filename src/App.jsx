import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/templates/MainLayout';
import Home from './pages/Home';
import InteractiveMap from './pages/InteractiveMap';
import Dashboard from './pages/Dashboard';
import SubmitReport from './pages/SubmitReport';
import RecentReports from './pages/RecentReports';

// Import Provider yang baru kita buat
import { ReportProvider } from './context/ReportContext';

export default function App() {
  return (
    // Bungkus seluruh aplikasi dengan ReportProvider
    <ReportProvider>
      <Router>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/map" element={<InteractiveMap />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/submit" element={<SubmitReport />} />
            <Route path="/reports" element={<RecentReports />} />
          </Routes>
        </MainLayout>
      </Router>
    </ReportProvider>
  );
}