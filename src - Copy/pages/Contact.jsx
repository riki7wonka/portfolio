import React, { useContext } from 'react';
import { AppDataContext } from '../context/AppDataContext';
import { MessageCircle, Mail, Send, ExternalLink } from 'lucide-react';

// Custom Facebook SVG icon
const FacebookIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="#1877F2" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);


const iconMap = {
  whatsapp: <MessageCircle size={28} color="#25D366" />,
  facebook: <FacebookIcon />,
  telegram: <Send size={28} color="#229ED9" />,
  email: <Mail size={28} color="var(--gold-primary)" />,
};

const labelMap = {
  whatsapp: 'واتساب',
  facebook: 'فيسبوك',
  telegram: 'تيليغرام',
  email: 'البريد الإلكتروني',
};

const buildHref = (key, value) => {
  if (!value) return '#';
  if (key === 'email') return `mailto:${value}`;
  if (key === 'whatsapp') return `https://wa.me/${value.replace(/[^0-9]/g, '')}`;
  return value;
};

const Contact = () => {
  const { socialLinks } = useContext(AppDataContext);
  const [formData, setFormData] = React.useState({ name: '', email: '', message: '' });
  const [isSent, setIsSent] = React.useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.message) {
      setIsSent(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setIsSent(false), 4000);
    }
  };

  const activeSocials = Object.entries(socialLinks || {}).filter(([, v]) => v && v.trim() !== '');

  return (
    <div style={{ background: 'linear-gradient(135deg, var(--primary-light) 0%, #fff7ed 100%)', minHeight: '100vh' }}>
      <div className="container section-padding">
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h1 style={{ fontSize: '2.8rem', marginBottom: '1rem' }}>
            تواصلي <span className="text-gold">معي</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
            يسعدني تواصلكم لأي استفسارات، طلبات تسجيل، أو آراء حول الروايات والدروس.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
          
          {/* Socials & Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h3 style={{ color: 'var(--primary-dark)', marginBottom: '0.5rem' }}>وسائل التواصل</h3>

            {activeSocials.length > 0 ? (
              activeSocials.map(([key, value]) => (
                <a
                  key={key}
                  href={buildHref(key, value)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'none' }}
                >
                  <div className="card" style={{
                    display: 'flex', alignItems: 'center', gap: '1.25rem', cursor: 'pointer',
                    borderRight: '4px solid var(--gold-primary)', transition: 'var(--transition)'
                  }}>
                    <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: '#f8fafc', display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: 'var(--box-shadow)', flexShrink: 0 }}>
                      {iconMap[key] || <Mail size={28} />}
                    </div>
                    <div>
                      <p style={{ margin: 0, fontWeight: '700', color: 'var(--text-dark)' }}>{labelMap[key] || key}</p>
                      <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem', wordBreak: 'break-all' }}>{value}</p>
                    </div>
                  </div>
                </a>
              ))
            ) : (
              <div className="card">
                <p style={{ color: 'var(--text-muted)', margin: 0, textAlign: 'center' }}>
                  لم يتم إضافة وسائل تواصل بعد. يمكن إضافتها من لوحة التحكم.
                </p>
              </div>
            )}

            {/* WhatsApp Big CTA */}
            {socialLinks?.whatsapp && (
              <a
                href={buildHref('whatsapp', socialLinks.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'none', marginTop: '1rem' }}
              >
                <button className="btn" style={{ width: '100%', background: '#25D366', color: 'white', fontSize: '1.1rem', padding: '1rem' }}>
                  <MessageCircle size={22} />
                  تواصل عبر واتساب
                </button>
              </a>
            )}
          </div>

          {/* Contact Form */}
          <div className="card" style={{ boxShadow: '0 20px 40px rgba(0,0,0,0.08)' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>أرسل رسالة مباشرة</h3>
            {isSent ? (
              <div style={{ padding: '2.5rem', background: 'var(--primary-light)', color: 'var(--primary-dark)', borderRadius: '8px', textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
                <h3 style={{ color: 'var(--primary-dark)' }}>تم الإرسال!</h3>
                <p style={{ margin: 0 }}>شكراً لتواصلك معي، سأرد عليك في أقرب وقت.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">الاسم الكامل *</label>
                  <input type="text" className="form-input" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">البريد الإلكتروني</label>
                  <input type="email" className="form-input" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">الرسالة *</label>
                  <textarea className="form-textarea" rows="5" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} required></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.9rem' }}>
                  <Mail size={18} />
                  إرسال الرسالة
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
