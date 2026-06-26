import React, { useContext } from 'react';
import { Award, BookOpen, GraduationCap, Star } from 'lucide-react';
import { AppDataContext } from '../context/AppDataContext';

const TYPE_COLORS = {
  academic: { bg: 'var(--primary-light)', text: 'var(--primary-dark)', strip: 'linear-gradient(180deg, var(--primary-main), var(--primary-dark))' },
  quran: { bg: 'var(--gold-light)', text: 'var(--gold-secondary)', strip: 'linear-gradient(180deg, var(--gold-primary), var(--gold-secondary))' },
  honor: { bg: '#f0fdf4', text: '#166534', strip: 'linear-gradient(180deg, #22c55e, #166534)' },
};

const TYPE_ICONS = {
  academic: <GraduationCap size={36} />,
  quran: <BookOpen size={36} />,
  honor: <Star size={36} />,
};

const Certificates = () => {
  const { certificates, isLoading } = useContext(AppDataContext);

  return (
    <div>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, var(--primary-dark) 100%)',
        padding: '4rem 0',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'radial-gradient(circle, var(--gold-primary) 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.07 }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ color: 'white', fontSize: '2.5rem', marginBottom: '0.75rem' }}>
            شهاداتي وإجازاتي
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem' }}>
            مؤهلاتي الأكاديمية وشهاداتي العلمية المعتمدة
          </p>
        </div>
      </div>

      <div className="container section-padding">
        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>

          {isLoading ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>جاري التحميل...</div>
          ) : certificates.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
              <Award size={52} style={{ opacity: 0.3, display: 'block', margin: '0 auto 1rem' }} />
              <p>لم تُضَف شهادات بعد.</p>
            </div>
          ) : (
            certificates.map(cert => {
              const colors = TYPE_COLORS[cert.certificate_type] || TYPE_COLORS.academic;
              const icon = TYPE_ICONS[cert.certificate_type] || TYPE_ICONS.academic;
              return (
                <div key={cert.id} style={{
                  background: 'white', borderRadius: '16px', overflow: 'hidden',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.08)', border: '1px solid #f1f5f9'
                }}>
                  {/* Top color bar */}
                  <div style={{ height: '5px', background: colors.strip }} />

                  <div style={{ padding: '1.75rem' }}>
                    {/* Icon + type badge row */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                      <div style={{
                        width: '56px', height: '56px', borderRadius: '14px',
                        background: colors.bg, display: 'flex', justifyContent: 'center',
                        alignItems: 'center', color: colors.text, flexShrink: 0
                      }}>
                        {icon}
                      </div>
                      <div>
                        {cert.date && (
                          <span style={{
                            background: colors.bg, color: colors.text,
                            padding: '0.25rem 0.85rem', borderRadius: '20px',
                            fontWeight: '700', fontSize: '0.82rem', display: 'inline-block', marginBottom: '0.3rem'
                          }}>
                            {new Date(cert.date).toLocaleDateString('ar-DZ', { year: 'numeric', month: 'long' })}
                          </span>
                        )}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                          <Award size={13} color="var(--gold-primary)" /> شهادة معتمدة
                        </div>
                      </div>
                    </div>

                    {/* Text info — fully stacked vertically */}
                    {cert.title && (
                      <h3 style={{ margin: '0 0 0.4rem', fontSize: '1.2rem', color: colors.text, lineHeight: 1.4 }}>
                        {cert.title}
                      </h3>
                    )}
                    {cert.issuer && (
                      <p style={{ margin: '0 0 0.3rem', color: 'var(--text-dark)', fontWeight: '600', fontSize: '0.95rem' }}>
                        {cert.issuer}
                      </p>
                    )}
                    {cert.specialty && (
                      <p style={{ margin: '0 0 0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        {cert.specialty}
                      </p>
                    )}
                    {cert.description && (
                      <p style={{ margin: '0 0 0.75rem', color: 'var(--text-muted)', fontSize: '0.88rem', fontStyle: 'italic', borderRight: '3px solid var(--gold-primary)', paddingRight: '0.75rem' }}>
                        {cert.description}
                      </p>
                    )}
                    {cert.image_url && (
                      <div style={{ marginTop: '1rem' }}>
                        <img
                          src={cert.image_url}
                          alt={cert.title || 'شهادة'}
                          style={{ width: '100%', maxWidth: '380px', borderRadius: '10px', border: '2px solid var(--gold-primary)', display: 'block' }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}

          {/* Decorative Quote */}
          <div style={{
            background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary-main) 100%)',
            borderRadius: '16px',
            padding: '2.5rem',
            textAlign: 'center',
            color: 'white',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'radial-gradient(circle, var(--gold-primary) 1px, transparent 1px)', backgroundSize: '30px 30px', opacity: 0.07 }}></div>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ fontSize: '2.5rem', color: 'var(--gold-primary)', marginBottom: '1rem' }}>❝</div>
              <p style={{ fontSize: '1.2rem', lineHeight: 1.8, fontStyle: 'italic', margin: 0 }}>
                «خيركم من تعلَّم القرآنَ وعلَّمه» — صحيح البخاري
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certificates;
