import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Home, Sparkles, Award, BookOpen, GraduationCap } from 'lucide-react';
import '../index.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const linkStyle = {
    color: 'var(--text-dark)',
    fontWeight: '500',
    padding: '0.4rem 0.5rem',
    borderRadius: '6px',
    transition: 'color 0.2s',
    fontSize: '0.95rem'
  };

  return (
    <>
      <nav style={{
        background: 'rgba(255,255,255,0.97)',
        backdropFilter: 'blur(10px)',
        padding: '0.85rem 0',
        boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        borderBottom: '2px solid var(--gold-primary)',
      }}>
        <div className="container flex-between" style={{ flexWrap: 'nowrap', gap: '1rem', position: 'relative' }}>
          {/* Logo */}
          <Link to="/" style={{
            fontSize: '1.45rem',
            fontWeight: '800',
            color: 'var(--primary-dark)',
            textDecoration: 'none',
            whiteSpace: 'nowrap',
            letterSpacing: '-0.5px'
          }}>
            راضية <span style={{ color: 'var(--gold-primary)' }}>حمداوي</span>
          </Link>

          {/* Desktop Nav */}
          <div className="nav-links-desktop" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            {[
              { to: '/', label: 'الرئيسية' },
              { to: '/skills', label: 'المهارات' },
              { to: '/certificates', label: 'الشهادات' },
              { to: '/novels', label: 'الروايات' },
              { to: '/courses', label: 'الدروس' },
            ].map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                style={({ isActive }) => ({
                  ...linkStyle,
                  color: isActive ? 'var(--primary-main)' : 'var(--text-dark)',
                  fontWeight: isActive ? '700' : '500',
                })}
              >
                {link.label}
              </NavLink>
            ))}

            <Link
              to="/contact"
              className="btn btn-primary"
              style={{ padding: '0.5rem 1.1rem', marginRight: '0.5rem', fontSize: '0.95rem' }}
            >
              اتصل بي
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="mobile-toggle"
            style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: '0.25rem' }}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen
              ? <X size={26} color="var(--primary-dark)" />
              : <Menu size={26} color="var(--primary-dark)" />
            }
          </button>

          {/* Mobile Dropdown Menu */}
          {isOpen && (
            <div style={{
              position: 'absolute', top: '100%', left: 0, right: 0,
              background: 'white', zIndex: 2000, boxShadow: '0 10px 30px rgba(0,0,0,0.12)',
              display: 'flex', flexDirection: 'column', padding: '1.5rem',
              borderBottom: '3px solid var(--gold-primary)',
              borderTop: '1px solid #f1f5f9',
              borderRadius: '0 0 16px 16px'
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                {[
                  { to: '/', label: 'الرئيسية', icon: <Home size={18} /> },
                  { to: '/skills', label: 'المهارات', icon: <Sparkles size={18} /> },
                  { to: '/certificates', label: 'الشهادات', icon: <Award size={18} /> },
                  { to: '/novels', label: 'الروايات', icon: <BookOpen size={18} /> },
                  { to: '/courses', label: 'الدروس', icon: <GraduationCap size={18} /> },
                ].map(link => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setIsOpen(false)}
                    style={({ isActive }) => ({
                      display: 'flex', alignItems: 'center', gap: '0.75rem',
                      padding: '0.85rem 1rem',
                      borderRadius: '10px',
                      background: isActive ? 'var(--primary-light)' : 'transparent',
                      color: isActive ? 'var(--primary-dark)' : 'var(--text-dark)',
                      fontWeight: isActive ? '700' : '600',
                      textDecoration: 'none',
                      fontSize: '1rem',
                      transition: 'all 0.2s'
                    })}
                  >
                    <span style={{ color: 'var(--gold-primary)' }}>{link.icon}</span>
                    {link.label}
                  </NavLink>
                ))}
              </div>

              <div style={{ borderTop: '1px solid #f1f5f9', marginTop: '1rem', paddingTop: '1rem' }}>
                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="btn btn-primary"
                  style={{ textAlign: 'center', padding: '0.85rem', fontSize: '1rem', display: 'block' }}
                >
                  اتصل بي
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
