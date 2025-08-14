import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import BookPriest from './pages/BookPriest';
import AstrologyConsultation from './pages/AstrologyConsultation';
import Store from './pages/Store';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import AdminLogin from './pages/Admin/Login';
import AdminDashboard from './pages/Admin/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        {/* Admin Routes (without main layout) */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        
        {/* Main App Routes (with layout) */}
        <Route path="/*" element={
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/book/priest" element={<BookPriest />} />
              <Route path="/consult/astrology" element={<AstrologyConsultation />} />
              <Route path="/store" element={<Store />} />
              <Route path="/user/orders" element={<Orders />} />
              <Route path="/user/profile" element={<Profile />} />
            </Routes>
          </Layout>
        } />
      </Routes>
    </Router>
  );
}

export default App;