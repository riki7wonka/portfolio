import React, { useContext, useState, useEffect } from 'react';
import { AppDataContext, CURRENCIES } from '../../context/AppDataContext';
import { Save, DollarSign, UploadCloud, Trash2 } from 'lucide-react';

const ManageSocials = () => {
  const { socialLinks, updateSocialLinks, currency, updateCurrency, profile, updateProfile } = useContext(AppDataContext);
  const [formData, setFormData] = useState({ facebook: '', telegram: '', whatsapp: '', email: '' });
  const [profileData, setProfileData] = useState({ name: '', title: '', bio: '', image: null });
  const [isSaved, setIsSaved] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState(currency);

  useEffect(() => { if (socialLinks) setFormData(socialLinks); }, [socialLinks]);
  useEffect(() => { if (profile) setProfileData(profile); }, [profile]);
  useEffect(() => { setSelectedCurrency(currency); }, [currency]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileData({ ...profileData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSocialLinks(formData);
    updateProfile(profileData);
    updateCurrency(selectedCurrency);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div>
      <h2 style={{ marginBottom: '2rem', color: 'var(--primary-dark)' }}>الإعدادات العامة والملف الشخصي</h2>

      <div className="card" style={{ borderTop: '4px solid var(--gold-primary)' }}>
        {isSaved && (
          <div style={{ padding: '1rem', background: 'var(--primary-light)', color: 'var(--primary-dark)', borderRadius: '10px', marginBottom: '2rem', fontWeight: 'bold', textAlign: 'center' }}>
            ✅ تم حفظ جميع الإعدادات بنجاح!
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Currency Section */}
          <div style={{ marginBottom: '2rem', padding: '1.5rem', background: 'linear-gradient(135deg, var(--primary-light), #fff)', borderRadius: '12px', border: '1px solid rgba(180,38,92,0.15)' }}>
            <h3 style={{ color: 'var(--primary-dark)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <DollarSign size={20} color="var(--gold-primary)" />
              عملة الدفع الافتراضية
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.75rem' }}>
              {CURRENCIES.map(c => (
                <label key={c.code} style={{
                  display: 'flex', alignItems: 'center', gap: '0.6rem',
                  padding: '0.85rem 1rem', borderRadius: '10px', cursor: 'pointer',
                  background: selectedCurrency === c.code ? 'var(--primary-main)' : 'white',
                  color: selectedCurrency === c.code ? 'white' : 'var(--text-dark)',
                  border: `2px solid ${selectedCurrency === c.code ? 'var(--primary-main)' : '#e2e8f0'}`,
                  fontWeight: selectedCurrency === c.code ? '700' : '400',
                  transition: 'all 0.2s'
                }}>
                  <input type="radio" name="currency" value={c.code} checked={selectedCurrency === c.code}
                    onChange={() => setSelectedCurrency(c.code)} style={{ display: 'none' }} />
                  <span style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{c.symbol}</span>
                  <span style={{ fontSize: '0.85rem' }}>{c.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Profile About Me */}
          <div style={{ marginBottom: '2rem', padding: '1.5rem', background: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <h3 style={{ color: 'var(--primary-dark)', marginBottom: '1.25rem' }}>👩‍🏫 من هي راضية حمداوي؟</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">الاسم</label>
                <input type="text" className="form-input" value={profileData.name} onChange={e => setProfileData({ ...profileData, name: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">اللقب / التخصص (مثال: معلمة قرآن متخصصة)</label>
                <input type="text" className="form-input" value={profileData.title} onChange={e => setProfileData({ ...profileData, title: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">الوصف الشخصي (Bio)</label>
                <textarea className="form-input" rows="4" value={profileData.bio} onChange={e => setProfileData({ ...profileData, bio: e.target.value })}></textarea>
              </div>
              <div className="form-group">
                <label className="form-label">الصورة الشخصية (اختياري)</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  {profileData.image ? (
                    <img src={profileData.image} alt="Profile Preview" style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--gold-primary)', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                  ) : (
                    <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary-light), #fff)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--primary-main)', fontSize: '2.5rem', border: '1px solid #e2e8f0' }}>
                      👩
                    </div>
                  )}
                  
                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.25rem', background: 'white', border: '1px dashed var(--primary-main)', color: 'var(--primary-dark)', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', transition: 'all 0.2s', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--primary-light)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'white'}
                    >
                      <UploadCloud size={18} color="var(--primary-main)" />
                      {profileData.image ? 'تغيير الصورة' : 'اختيار صورة أنيقة'}
                      <input type="file" accept="image/*" onChange={handleImageChange} style={{ display: 'none' }} />
                    </label>

                    {profileData.image && (
                      <button type="button" onClick={() => setProfileData({...profileData, image: null})} className="btn" style={{ background: '#fee2e2', color: '#b91c1c', padding: '0.75rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600' }}>
                        <Trash2 size={18} /> حذف
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <h3 style={{ color: 'var(--primary-dark)', marginBottom: '1.25rem' }}>🔗 روابط وسائل التواصل</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
            أدخلي روابط حساباتك ليتم عرضها في صفحة التواصل. اتركِ الحقل فارغاً إذا كنتِ لا ترغبين في عرضه.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">📱 رقم الواتساب (WhatsApp)</label>
              <input type="text" className="form-input" placeholder="+213123456789" value={formData.whatsapp || ''} onChange={e => setFormData({ ...formData, whatsapp: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">📘 رابط فيسبوك (Facebook)</label>
              <input type="url" className="form-input" placeholder="https://facebook.com/..." value={formData.facebook || ''} onChange={e => setFormData({ ...formData, facebook: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">✈️ رابط تيليغرام (Telegram)</label>
              <input type="text" className="form-input" placeholder="https://t.me/..." value={formData.telegram || ''} onChange={e => setFormData({ ...formData, telegram: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">📧 البريد الإلكتروني (Email)</label>
              <input type="email" className="form-input" placeholder="contact@..." value={formData.email || ''} onChange={e => setFormData({ ...formData, email: e.target.value })} />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', width: '100%', padding: '1rem', fontSize: '1.05rem', background: 'linear-gradient(90deg, var(--primary-main), var(--primary-dark))', border: 'none' }}>
            <Save size={18} /> حفظ جميع الإعدادات
          </button>
        </form>
      </div>
    </div>
  );
};

export default ManageSocials;
