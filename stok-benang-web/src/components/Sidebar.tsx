import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PackagePlus, 
  PackageMinus, 
  FileText, 
  LogOut,
  Box,
  Sun,
  Moon
} from 'lucide-react';

const Sidebar = () => {
  const navigate = useNavigate();
  const [isDark, setIsDark] = React.useState(localStorage.getItem("theme") === "dark");

  React.useEffect(() => {
    if (isDark) {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);
  
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-icon">
          <Box size={20} />
        </div>
        <span className="logo-text">Stok Benang</span>
      </div>
      
      <nav className="sidebar-nav">
        <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>
        
        <NavLink to="/stok-masuk" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <PackagePlus size={20} />
          <span>Stok Masuk</span>
        </NavLink>
        
        <NavLink to="/stok-keluar" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <PackageMinus size={20} />
          <span>Stok Keluar</span>
        </NavLink>
        
        <NavLink to="/laporan" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <FileText size={20} />
          <span>Laporan</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer" style={{ padding: '1rem' }}>
        <button 
          onClick={() => setIsDark(!isDark)} 
          className="nav-link" 
          style={{ width: '100%', border: 'none', background: 'none', cursor: 'pointer', marginBottom: '0.5rem' }}
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
          <span>{isDark ? 'Mode Terang' : 'Mode Gelap'}</span>
        </button>
        
        <button onClick={handleLogout} className="nav-link" style={{ width: '100%', border: 'none', background: 'none', cursor: 'pointer' }}>
          <LogOut size={20} />
          <span>Keluar</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
