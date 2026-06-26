import React, { useContext } from 'react';
import { AppDataContext } from '../../context/AppDataContext';
import { Users, BookOpen, GraduationCap, Star, Eye, TrendingUp } from 'lucide-react';

const StatCard = ({ icon, value, label, color }) => (
  <div className="card" style={{
    display: 'flex', alignItems: 'center', gap: '1.5rem',
    borderRight: `4px solid ${color}`, padding: '1.5rem'
  }}>
    <div style={{
      width: '60px', height: '60px', borderRadius: '14px',
      background: `${color}18`, display: 'flex', justifyContent: 'center', alignItems: 'center',
      flexShrink: 0
    }}>
      {React.cloneElement(icon, { size: 28, color })}
    </div>
    <div>
      <div style={{ fontSize: '2rem', fontWeight: '800', color, lineHeight: 1 }}>{value}</div>
      <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>{label}</div>
    </div>
  </div>
);

const DashboardHome = () => {
  const { skills, courses, novels, registrations, pageViews } = useContext(AppDataContext);

  const stats = [
    { icon: <Eye />, value: pageViews.toLocaleString('ar-DZ'), label: 'إجمالي زيارات الموقع', color: '#B4265C' },
    { icon: <Users />, value: registrations.length, label: 'طلبات التسجيل الواردة', color: '#d4af37' },
    { icon: <GraduationCap />, value: courses.length, label: 'دورات منشورة', color: '#7c3aed' },
    { icon: <BookOpen />, value: novels.length, label: 'روايات منشورة', color: '#0891b2' },
    { icon: <Star />, value: skills.length, label: 'مهارات مضافة', color: '#059669' },
    { icon: <TrendingUp />, value: `${registrations.length > 0 ? Math.round((registrations.length / Math.max(pageViews, 1)) * 100) : 0}%`, label: 'معدل التحويل', color: '#ea580c' },
  ];

  // Recent registrations
  const recent = [...registrations].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

  return (
    <div>
      <h2 style={{ color: 'var(--primary-dark)', marginBottom: '0.5rem' }}>مرحباً بكِ، راضية 👋</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>إليكِ ملخص نشاط موقعك اليوم</p>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
        {stats.map((s, i) => <StatCard key={i} {...s} />)}
      </div>

      {/* Recent Registrations */}
      <div className="card">
        <h3 style={{ color: 'var(--primary-dark)', marginBottom: '1.5rem', paddingBottom: '0.75rem', borderBottom: '2px solid var(--primary-light)' }}>
          📋 آخر طلبات التسجيل
        </h3>
        {recent.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem 0' }}>لا توجد طلبات تسجيل بعد.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {recent.map(reg => (
              <div key={reg.id} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '0.9rem 1rem', background: 'var(--bg-secondary)', borderRadius: '10px',
                flexWrap: 'wrap', gap: '0.5rem'
              }}>
                <div>
                  <span style={{ fontWeight: '700', color: 'var(--primary-dark)' }}>{reg.firstName} {reg.lastName}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginRight: '0.75rem' }}>
                    {reg.country} — {reg.courseTitle}
                  </span>
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', direction: 'ltr' }}>
                  {new Date(reg.date).toLocaleDateString('ar-DZ')}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick links */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
        {[
          { label: '➕ إضافة دورة', href: '/admin/courses', bg: 'var(--primary-light)', color: 'var(--primary-dark)' },
          { label: '📖 إضافة رواية', href: '/admin/novels', bg: '#fef9c3', color: '#854d0e' },
          { label: '⚙️ إعداد العملة', href: '/admin/socials', bg: '#ede9fe', color: '#5b21b6' },
          { label: '👥 طلبات التسجيل', href: '/admin/registrations', bg: '#fce7f3', color: '#831843' },
        ].map((q, i) => (
          <a key={i} href={q.href} style={{
            display: 'block', padding: '1.1rem', borderRadius: '12px',
            background: q.bg, color: q.color, fontWeight: '700',
            textAlign: 'center', textDecoration: 'none', fontSize: '0.95rem',
            transition: 'transform 0.2s, box-shadow 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.1)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            {q.label}
          </a>
        ))}
      </div>
    </div>
  );
};

export default DashboardHome;
