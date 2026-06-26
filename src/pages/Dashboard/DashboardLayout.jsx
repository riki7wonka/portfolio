import React from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import { Settings, BookOpen, GraduationCap, Users, ArrowRight, Share2, Home, Award } from 'lucide-react';

const DashboardLayout = () => {
  const navStyle = ({ isActive }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    background: isActive ? 'var(--primary-light)' : 'transparent',
    color: isActive ? 'var(--primary-dark)' : 'var(--text-dark)',
    fontWeight: isActive ? 'bold' : 'normal',
    transition: 'var(--transition)',
    whiteSpace: 'nowrap'
  });

  return (
    <div className="dashboard-layout" style={{ display: 'flex', minHeight: '100vh', background: '#f1f5f9' }}>
      
      {/* Sidebar */}
      <div className="dashboard-sidebar" style={{ width: '280px', background: 'white', padding: '2rem 1.5rem', borderLeft: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' }}>
        <h2 className="dashboard-title" style={{ color: 'var(--primary-dark)', marginBottom: '2.5rem', textAlign: 'center' }}>لوحة التحكم</h2>
        
        <div className="dashboard-nav-list" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
          <NavLink to="/admin" end style={navStyle} className="dashboard-nav-item">
            <Home size={20} />
            الرئيسية
          </NavLink>

          <NavLink to="/admin/skills" style={navStyle}>
            <Settings size={20} />
            إدارة المهارات
          </NavLink>
          
          <NavLink to="/admin/novels" style={navStyle}>
            <BookOpen size={20} />
            إدارة الروايات
          </NavLink>

          <NavLink to="/admin/courses" style={navStyle}>
            <GraduationCap size={20} />
            إدارة الدروس
          </NavLink>

          <NavLink to="/admin/registrations" style={navStyle}>
            <Users size={20} />
            طلبات التسجيل
          </NavLink>

          <NavLink to="/admin/certificates" style={navStyle}>
            <Award size={20} />
            إدارة الشهادات
          </NavLink>

          <NavLink to="/admin/socials" style={navStyle} className="dashboard-nav-item">
            <Settings size={20} />
            الإعدادات والملف الشخصي
          </NavLink>
        </div>

        <div className="dashboard-footer" style={{ marginTop: 'auto', paddingTop: '2rem', borderTop: '1px solid #e2e8f0' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', justifyContent: 'center' }}>
            العودة للموقع
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <Outlet />
        </div>
      </div>

    </div>
  );
};

export default DashboardLayout;
