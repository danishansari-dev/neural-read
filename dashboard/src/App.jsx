import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Vault from './pages/Vault';
import Graph from './pages/Graph';
import Settings from './pages/Settings';
import HealthCheck from './components/HealthCheck';

/**
 * Main application component that handles routing.
 * Auth login is bypassed so the dashboard opens directly to the vault.
 * @returns React Router layout and application routes
 */
function App() {
  return (
    <Router>
      <HealthCheck />
      <Routes>
        {/* Redirect /login directly to vault while auth is disabled */}
        <Route path="/login" element={<Navigate to="/vault" />} />

        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/vault" />} />
          <Route path="vault" element={<Vault />} />
          <Route path="graph" element={<Graph />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;