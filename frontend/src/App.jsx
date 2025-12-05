import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import EmployeeDashboard from './pages/EmployeeDashboard';
import RestaurantDashboard from './pages/RestaurantDashboard';
import HrDashboard from './pages/HrDashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/employee" element={<EmployeeDashboard />} />
        <Route path="/restaurant" element={<RestaurantDashboard />} />
        <Route path="/hr" element={<HrDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
