import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, BookOpen, Star } from 'lucide-react';
import { AppDataContext } from '../context/AppDataContext';

const Home = () => {
  const { profile } = useContext(AppDataContext);
  return (
    <div>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary-main) 60%, var(--primary-dark) 100%)',
        color: 'white',
        padding: '5rem 0',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Golden dot pattern */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: 'radial-gradient(circle, var(--gold-primary) 1px, transparent 1px)',
          backgroundSize: '50px 50px', opacity: 0.08
        }}></div>

        {/* Gold line decoration */}
        <div style={{ position: 'absolute', top: 0, right: 0, width: '300px', height: '300px', border: '1px solid rgba(212,175,55,0.2)', borderRadius: '50%', transform: 'translate(100px, -100px)' }}></div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: '200px', height: '200px', border: '1px solid rgba(212,175,55,0.15)', borderRadius: '50%', transform: 'translate(-80px, 80px)' }}></div>

        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <span style={{ background: 'rgba(212,175,55,0.2)', color: 'var(--gold-primary)', padding: '0.4rem 1.5rem', borderRadius: '50px', fontSize: '0.95rem', fontWeight: '600', border: '1px solid rgba(212,175,55,0.4)' }}>
              ✨ معلمة قرآن كريم معتمدة
            </span>
          </div>

          <h1 style={{ color: 'white', fontSize: '3.5rem', lineHeight: 1.2, marginBottom: '1.5rem', fontWeight: '800' }}>
            راضية <span style={{ color: 'var(--gold-primary)' }}>حمداوي</span>
          </h1>

          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.3rem', maxWidth: '650px', margin: '0 auto 3rem', lineHeight: 1.8 }}>
            طالبة شريعة إسلامية – تخصص فقه وأصول | معلمة قرآن كريم وكاتبة روايات
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/courses" className="btn" style={{ background: 'var(--gold-primary)', color: '#1a1a1a', fontWeight: '700', padding: '0.9rem 2rem', fontSize: '1.05rem' }}>
              سجل في دروس القرآن
            </Link>
            <Link to="/novels" className="btn" style={{ background: 'transparent', border: '2px solid rgba(255,255,255,0.6)', color: 'white', padding: '0.9rem 2rem', fontSize: '1.05rem' }}>
              اقرأ رواياتي
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section style={{ background: 'white', borderBottom: '1px solid #f1f5f9' }}>
        <div className="container" style={{ padding: '2rem 1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '4rem', flexWrap: 'wrap', textAlign: 'center' }}>
            {[
              { value: '٣+', label: 'سنوات خبرة' },
              { value: '٥٠+', label: 'طالب مُسجَّل' },
              { value: '١٠٠٪', label: 'تسليم عن بعد' },
            ].map((stat, i) => (
              <div key={i}>
                <div style={{ fontSize: '2.2rem', fontWeight: '800', color: 'var(--gold-primary)' }}>{stat.value}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section className="section-padding" style={{ background: '#fafafa', position: 'relative' }}>
        <div className="container">
          <div className="card" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '3rem', padding: '3rem', borderLeft: '4px solid var(--gold-primary)' }}>
            
            {/* Profile Image */}
            <div style={{ flexShrink: 0 }}>
              {profile?.image ? (
                <div style={{ padding: '0.5rem', background: 'linear-gradient(135deg, var(--gold-primary), var(--primary-main))', borderRadius: '50%' }}>
                  <img src={profile.image} alt={profile.name} style={{ width: '220px', height: '220px', borderRadius: '50%', objectFit: 'cover', border: '6px solid white' }} />
                </div>
              ) : (
                <div style={{ width: '220px', height: '220px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--primary-main)', fontSize: '5rem', border: '6px solid white', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
                  👩
                </div>
              )}
            </div>

            {/* Profile Info */}
            <div style={{ flex: 1, textAlign: 'right' }}>
              <h2 style={{ color: 'var(--primary-dark)', fontSize: '2.2rem', marginBottom: '0.5rem' }}>من هي {profile?.name}؟</h2>
              <h4 style={{ color: 'var(--gold-primary)', fontSize: '1.2rem', marginBottom: '1.5rem', fontWeight: '600' }}>{profile?.title}</h4>
              <p style={{ color: 'var(--text-dark)', fontSize: '1.1rem', lineHeight: 1.9, marginBottom: '2rem' }}>
                {profile?.bio}
              </p>
              <Link to="/contact" className="btn btn-outline">
                تواصل معي مباشرة
              </Link>
            </div>
            
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>
            لماذا تختار <span className="text-gold">دروسي</span>؟
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {[
              {
                icon: <GraduationCap size={36} color="var(--primary-main)" />,
                title: 'شهادة أكاديمية معتمدة',
                desc: 'ليسانس في الشريعة الإسلامية تخصص فقه وأصول، وإجازة في تعليم القرآن الكريم برواية ورش.'
              },
              {
                icon: <Star size={36} color="var(--gold-primary)" />,
                title: 'منهجية واضحة ومتدرجة',
                desc: 'خطة دراسية مُنظَّمة تبدأ من أساسيات التلاوة وصولاً إلى حفظ كتاب الله كاملاً.'
              },
              {
                icon: <BookOpen size={36} color="var(--primary-main)" />,
                title: 'دروس مرنة عن بُعد',
                desc: 'تعلم من منزلك على حسب جدولك ومن أي مكان في العالم عبر Zoom أو Google Meet أو Telegram.'
              }
            ].map((f, i) => (
              <div key={i} className="card" style={{ textAlign: 'center', padding: '2.5rem 2rem', borderBottom: '3px solid var(--gold-primary)' }}>
                <div style={{ marginBottom: '1.25rem' }}>{f.icon}</div>
                <h3 style={{ marginBottom: '0.75rem', fontSize: '1.2rem' }}>{f.title}</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'linear-gradient(135deg, #fffbeb 0%, var(--primary-light) 100%)', padding: '4rem 0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ marginBottom: '1rem' }}>هل أنت مستعد لبدء رحلتك؟</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '500px', margin: '0 auto 2rem', lineHeight: 1.8 }}>
            انضم إلى عشرات الطلاب الذين بدأوا رحلتهم مع القرآن الكريم اليوم.
          </p>
          <Link to="/courses" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
            ابدأ الآن — تصفح الدروس
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
