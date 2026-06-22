import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import StokMasuk from './pages/StokMasuk';
import StokKeluar from './pages/StokKeluar';
import Laporan from './pages/Laporan';
import Login from './pages/Login';
import Register from './pages/Register';

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const token = localStorage.getItem("token");
  return token ? <>{children}</> : <Navigate to="/login" />;
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Sidebar />
      <main className="main-layout">
        <header className="topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontWeight: 500, color: 'var(--text-muted)' }}>Sistem Manajemen Stok Benang</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>Administrator</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Online</div>
            </div>
            <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>AD</span>
            </div>
          </div>
        </header>
        <div className="content-area">
          {children}
        </div>
      </main>
    </>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={
          <PrivateRoute>
            <Layout><Dashboard /></Layout>
          </PrivateRoute>
        } />
        <Route path="/stok-masuk" element={
          <PrivateRoute>
            <Layout><StokMasuk /></Layout>
          </PrivateRoute>
        } />
        <Route path="/stok-keluar" element={
          <PrivateRoute>
            <Layout><StokKeluar /></Layout>
          </PrivateRoute>
        } />
        <Route path="/laporan" element={
          <PrivateRoute>
            <Layout><Laporan /></Layout>
          </PrivateRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;
