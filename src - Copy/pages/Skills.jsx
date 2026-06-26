import React, { useContext } from 'react';
import { AppDataContext } from '../context/AppDataContext';
import { CheckCircle } from 'lucide-react';

const Skills = () => {
  const { skills } = useContext(AppDataContext);

  const icons = ['🌟', '📚', '✍️', '🎓', '🕌', '💡', '🌿', '📖'];

  return (
    <div>
      {/* Header Banner */}
      <div style={{
        background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary-main) 100%)',
        padding: '4rem 0',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'radial-gradient(circle, var(--gold-primary) 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.07 }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ color: 'white', fontSize: '2.5rem', marginBottom: '0.75rem' }}>
            مهاراتي وخبراتي
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem' }}>
            ما اكتسبته من علم ومعرفة خلال مسيرتي الأكاديمية والتعليمية
          </p>
        </div>
      </div>

      <div className="container section-padding">
        {skills.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '4rem', maxWidth: '500px', margin: '0 auto' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📝</div>
            <p style={{ color: 'var(--text-muted)', margin: 0 }}>لم تتم إضافة مهارات بعد.</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}>
            {skills.map((skill, index) => (
              <div
                key={skill.id}
                className="card"
                style={{
                  borderRight: '4px solid var(--gold-primary)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1.25rem',
                  transition: 'transform 0.25s ease, box-shadow 0.25s ease'
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{
                  width: '52px', height: '52px', borderRadius: '12px',
                  background: 'linear-gradient(135deg, var(--primary-light), #fff)',
                  display: 'flex', justifyContent: 'center', alignItems: 'center',
                  fontSize: '1.6rem', flexShrink: 0, boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
                }}>
                  {icons[index % icons.length]}
                </div>
                <div>
                  <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem', color: 'var(--primary-dark)' }}>{skill.name}</h3>
                  <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>{skill.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Skills;
