import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{
      background: 'var(--primary-dark)',
      color: 'rgba(255,255,255,0.8)',
      padding: '3rem 0 1.5rem',
      marginTop: 'auto'
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
          {/* Brand */}
          <div>
            <h3 style={{ color: 'var(--gold-primary)', marginBottom: '0.75rem', fontSize: '1.3rem' }}>راضية حمداوي</h3>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', lineHeight: 1.7 }}>
              معلمة قرآن كريم وكاتبة. خريجة شريعة إسلامية تخصص فقه وأصول.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: 'white', marginBottom: '1rem' }}>روابط سريعة</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {[
                { to: '/', label: 'الرئيسية' },
                { to: '/courses', label: 'الدروس' },
                { to: '/novels', label: 'الروايات' },
                { to: '/contact', label: 'اتصل بي' },
              ].map(l => (
                <Link key={l.to} to={l.to} style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--gold-primary)'}
                  onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.65)'}
                >
                  {l.label}
                </Link>
              ))}
            </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem', textAlign: 'center' }}>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', margin: 0 }}>
            © {new Date().getFullYear()} راضية حمداوي. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
      </div>
    </footer>
  );
};

export default Footer;
