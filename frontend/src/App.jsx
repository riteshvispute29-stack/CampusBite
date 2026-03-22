import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import CheckoutBill from './pages/CheckoutBill';
import OrderTracking from './pages/OrderTracking';
import HostDashboard from './pages/HostDashboard';
import CanteenSelection from './pages/CanteenSelection';
import { AuthContext } from './context/AuthContext';
import { useContext } from 'react';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div className="h-screen flex items-center justify-center text-brand-600">Loading...</div>;
  if (!user) return <Navigate text="Redirecting..." to="/login" />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" />;

  return children;
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
        <Toaster position="top-center" />
        <Navbar />
        <main className="flex-grow pt-16">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            
            {/* User Routes */}
            <Route path="/canteens" element={
              <ProtectedRoute allowedRoles={['student', 'teacher', 'guest']}>
                <CanteenSelection />
              </ProtectedRoute>
            } />
            <Route path="/menu" element={
              <ProtectedRoute allowedRoles={['student', 'teacher', 'guest']}>
                <Menu />
              </ProtectedRoute>
            } />
            <Route path="/cart" element={
              <ProtectedRoute allowedRoles={['student', 'teacher', 'guest']}>
                <Cart />
              </ProtectedRoute>
            } />
            <Route path="/checkout/:id" element={
              <ProtectedRoute allowedRoles={['student', 'teacher', 'guest']}>
                <CheckoutBill />
              </ProtectedRoute>
            } />
            <Route path="/tracking" element={
              <ProtectedRoute allowedRoles={['student', 'teacher', 'guest']}>
                <OrderTracking />
              </ProtectedRoute>
            } />

            {/* Host Route */}
            <Route path="/dashboard" element={
              <ProtectedRoute allowedRoles={['host']}>
                <HostDashboard />
              </ProtectedRoute>
            } />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
