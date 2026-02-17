import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import OrderPage from './pages/OrderPage';
import AssignmentsPage from './pages/AssignmentsPage';
import ProjectsPage from './pages/ProjectsPage';
import EssayPage from './pages/EssayPage';
import ExamPage from './pages/ExamPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import RefundPolicyPage from './pages/RefundPolicyPage';
import WhatsAppChat from './components/WhatsAppChat';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/order" element={<OrderPage />} />
        <Route path="/assignments" element={<AssignmentsPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/essay" element={<EssayPage />} />
        <Route path="/exam" element={<ExamPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/refund-policy" element={<RefundPolicyPage />} />
      </Routes>
      <WhatsAppChat />
    </Router>
  );
}

export default App;
