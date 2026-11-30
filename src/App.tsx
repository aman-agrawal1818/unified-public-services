import { HashRouter, Route, Routes } from 'react-router-dom';
import { AppProvider } from '@/state/AppContext';
import Layout from '@/components/Layout';
import HomePage from '@/pages/HomePage';
import ExplorePage from '@/pages/ExplorePage';
import InstitutionDetailPage from '@/pages/InstitutionDetailPage';
import GetHelpPage from '@/pages/GetHelpPage';
import ComplaintPage from '@/pages/ComplaintPage';
import AssistantPage from '@/pages/AssistantPage';
import DashboardPage from '@/pages/DashboardPage';
import AboutPage from '@/pages/AboutPage';

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/explore/:id" element={<InstitutionDetailPage />} />
            <Route path="/get-help" element={<GetHelpPage />} />
            <Route path="/complaint" element={<ComplaintPage />} />
            <Route path="/assistant" element={<AssistantPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<HomePage />} />
          </Route>
        </Routes>
      </HashRouter>
    </AppProvider>
  );
}
