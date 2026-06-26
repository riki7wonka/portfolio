import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppDataContext } from '../context/AppDataContext';
import { BookOpen, Download } from 'lucide-react';

const Novels = () => {
  const { novels } = useContext(AppDataContext);

  return (
    <div>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, var(--primary-dark) 100%)',
        padding: '4.5rem 0',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'radial-gradient(circle, var(--gold-primary) 1px, transparent 1px)', backgroundSize: '45px 45px', opacity: 0.07 }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ marginBottom: '1rem' }}>
            <span style={{ background: 'rgba(212,175,55,0.2)', color: 'var(--gold-primary)', padding: '0.35rem 1.25rem', borderRadius: '50px', fontSize: '0.9rem', border: '1px solid rgba(212,175,55,0.3)' }}>
              ✍️ الأعمال الأدبية
            </span>
          </div>
          <h1 style={{ color: 'white', fontSize: '2.8rem', marginBottom: '0.75rem' }}>
            مؤلفاتي <span style={{ color: 'var(--gold-primary)' }}>ورواياتي</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1.1rem', maxWidth: '550px', margin: '0 auto' }}>
            أعمال أدبية تجمع بين الأصالة الفكرية والإبداع الأدبي، اقرأها مباشرة أو حملها
          </p>
        </div>
      </div>

      <div className="container section-padding">
        {novels.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '4rem', maxWidth: '500px', margin: '0 auto' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📚</div>
            <h3 style={{ color: 'var(--text-muted)', fontWeight: '400' }}>لم يتم نشر أي روايات بعد.</h3>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '2.5rem'
          }}>
            {novels.map(novel => (
              <div
                key={novel.id}
                style={{
                  background: 'white', borderRadius: '16px', overflow: 'hidden',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                  display: 'flex', flexDirection: 'column',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  border: '1px solid #f1f5f9'
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.14)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.08)'; }}
              >
                {/* Cover */}
                <div style={{ position: 'relative' }}>
                  {novel.coverImage ? (
                    <img
                      src={novel.coverImage}
                      alt={novel.title}
                      style={{ width: '100%', height: '360px', objectFit: 'cover', display: 'block' }}
                    />
                  ) : (
                    <div style={{ width: '100%', height: '300px', background: 'linear-gradient(135deg, #1a1a2e, var(--primary-dark))', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '5rem' }}>
                      📖
                    </div>
                  )}
                  {/* Gold Badge */}
                  <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'var(--gold-primary)', color: 'white', borderRadius: '6px', padding: '0.2rem 0.6rem', fontSize: '0.75rem', fontWeight: '700' }}>
                    رواية
                  </div>
                </div>

                {/* Info */}
                <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <h3 style={{ margin: '0 0 0.75rem 0', color: 'var(--primary-dark)', fontSize: '1.2rem' }}>{novel.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', flex: 1, lineHeight: 1.7, margin: '0 0 1.5rem 0' }}>
                    {novel.description.length > 120 ? novel.description.substring(0, 120) + '...' : novel.description}
                  </p>

                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <Link
                      to={`/novel/${novel.id}`}
                      className="btn btn-primary"
                      style={{ flex: 1, justifyContent: 'center' }}
                    >
                      <BookOpen size={17} />
                      اقرأ الآن
                    </Link>
                    {novel.pdfData && (
                      <a
                        href={novel.pdfData}
                        download={`${novel.title}.pdf`}
                        className="btn btn-outline"
                        style={{ padding: '0.6rem 0.85rem' }}
                        title="تحميل الرواية"
                      >
                        <Download size={17} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Novels;
