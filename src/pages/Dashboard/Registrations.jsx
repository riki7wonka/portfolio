import React, { useContext } from 'react';
import { AppDataContext } from '../../context/AppDataContext';
import { Trash2 } from 'lucide-react';

const Registrations = () => {
  const { registrations, deleteRegistration } = useContext(AppDataContext);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ margin: 0 }}>طلبات التسجيل</h2>
        <span style={{ background: 'var(--primary-light)', color: 'var(--primary-dark)', padding: '0.3rem 0.9rem', borderRadius: '20px', fontWeight: 'bold', fontSize: '0.9rem' }}>
          {registrations.length} طلب
        </span>
      </div>

      {registrations.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📋</div>
          <p style={{ color: 'var(--text-muted)', margin: 0 }}>لا توجد طلبات تسجيل بعد.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {registrations.map(reg => (
            <div key={reg.id} className="card" style={{ borderRight: '4px solid var(--gold-primary)', padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', color: 'var(--primary-dark)', fontSize: '1.1rem', flexShrink: 0 }}>
                      {reg.firstName?.[0] || '؟'}
                    </div>
                    <div>
                      <h4 style={{ margin: 0, color: 'var(--primary-dark)' }}>
                        {reg.firstName} {reg.lastName}
                      </h4>
                      <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        {reg.courseTitle}
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '0.5rem' }}>
                    {reg.country && <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>🌍 {reg.country} {reg.city ? `- ${reg.city}` : ''}</span>}
                    {reg.age && <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>🎂 العمر: {reg.age}</span>}
                    {reg.gender && <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>👤 {reg.gender}</span>}
                    {reg.phone && (
                      <a href={`https://wa.me/${reg.phone.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.9rem', color: '#25D366', fontWeight: 'bold', textDecoration: 'none' }}>
                        📱 {reg.phone}
                      </a>
                    )}
                    {reg.email && (
                      <a href={`mailto:${reg.email}`} style={{ fontSize: '0.9rem', color: 'var(--primary-main)', textDecoration: 'none' }}>
                        ✉️ {reg.email}
                      </a>
                    )}
                  </div>
                  <small style={{ color: '#94a3b8', display: 'block', marginTop: '0.75rem', fontSize: '0.8rem' }}>
                    تاريخ التسجيل: {new Date(reg.date).toLocaleString('ar-EG')}
                  </small>
                </div>

                <button className="btn btn-danger" style={{ padding: '0.5rem 0.75rem', flexShrink: 0 }} onClick={() => deleteRegistration(reg.id)}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Registrations;
