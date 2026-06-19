import { useState } from 'react';
import { DataProvider } from './context/DataContext';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Contacts from './pages/Contacts';
import Pipelines from './pages/Pipelines';
import ClosedDeals from './pages/ClosedDeals';
import Campaigns from './pages/Campaigns';
import Settings from './pages/Settings';

const PAGES = {
  dashboard: Dashboard,
  contacts: Contacts,
  pipelines: Pipelines,
  'closed-deals': ClosedDeals,
  campaigns: Campaigns,
  settings: Settings,
};

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const PageComponent = PAGES[currentPage] || Dashboard;

  return (
    <DataProvider>
      <div className="min-h-screen flex flex-col bg-white">
        <Header currentPage={currentPage} onNavigate={setCurrentPage} />
        <main className="flex-1">
          <PageComponent />
        </main>
      </div>
    </DataProvider>
  );
}

export default App;
