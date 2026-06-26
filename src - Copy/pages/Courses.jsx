import React, { useContext, useState } from 'react';
import { AppDataContext } from '../context/AppDataContext';
import { Clock, Calendar, Video, ExternalLink } from 'lucide-react';

const COUNTRIES = [
  'الجزائر', 'المغرب', 'تونس', 'مصر', 'ليبيا', 'موريتانيا', 'السودان',
  'السعودية', 'الإمارات', 'الكويت', 'قطر', 'البحرين', 'عُمان', 'اليمن',
  'الأردن', 'فلسطين', 'لبنان', 'سوريا', 'العراق', 'فرنسا', 'بلجيكا', 'ألمانيا', 'أخرى'
];

const Courses = () => {
  const { courses, addRegistration, getCurrencySymbol, socialLinks } = useContext(AppDataContext);
  const currencySymbol = getCurrencySymbol();
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', country: '', city: '',
    age: '', gender: '', phone: '', email: ''
  });
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.phone || !formData.country) {
      alert('يرجى تعبئة الحقول الإلزامية.');
      return;
    }
    setIsSubmitting(true);
    addRegistration({ courseId: selectedCourse.id, courseTitle: selectedCourse.title, ...formData });
    setTimeout(() => {
      setSuccess(true);
      setIsSubmitting(false);
      setFormData({ firstName: '', lastName: '', country: '', city: '', age: '', gender: '', phone: '', email: '' });
      setTimeout(() => { setSuccess(false); setSelectedCourse(null); }, 4000);
    }, 500);
  };

  return (
    <div>
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary-main) 100%)', color: 'white', padding: '4rem 0 6rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div className="islamic-pattern"></div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h1 className="hero-title">
            دروس القرآن الكريم <span style={{ color: 'var(--gold-primary)' }}>عن بُعد</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
            تعلم أحكام التلاوة والتجويد وحفظ كتاب الله مع معلمة متخصصة وشهادة مُعتمدة
          </p>
        </div>
      </div>

      <div className="container overlap-container">
        {!selectedCourse ? (
          <div>
            {/* Courses Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
              {courses.map(course => (
                <div key={course.id} style={{
                  background: 'white', borderRadius: '16px', overflow: 'hidden',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.1)', transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  display: 'flex', flexDirection: 'column'
                }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-6px)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  {/* Banner */}
                  {course.bannerImage ? (
                    <img src={course.bannerImage} alt={course.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                  ) : (
                    <div style={{ width: '100%', height: '140px', background: 'linear-gradient(135deg, var(--primary-dark), var(--gold-primary))', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '3rem' }}>
                      📖
                    </div>
                  )}

                  <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ color: 'var(--primary-dark)', margin: '0 0 0.75rem 0', fontSize: '1.3rem' }}>{course.title}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', margin: '0 0 1.5rem 0', flex: 1 }}>{course.description}</p>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
                      {course.price && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--primary-light)', padding: '0.6rem', borderRadius: '8px' }}>
                          <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--primary-dark)' }}>💰</span>
                          <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--primary-dark)' }}>{course.price} {currencySymbol}</span>
                        </div>
                      )}
                      {course.duration && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#fffbeb', padding: '0.6rem', borderRadius: '8px' }}>
                          <Clock size={16} color="#d97706" />
                          <span style={{ fontSize: '0.85rem', color: '#92400e' }}>{course.duration}</span>
                        </div>
                      )}
                      {course.schedule && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#eff6ff', padding: '0.6rem', borderRadius: '8px', gridColumn: '1 / -1' }}>
                          <Calendar size={16} color="#2563eb" />
                          <span style={{ fontSize: '0.85rem', color: '#1e40af' }}>{course.schedule}</span>
                        </div>
                      )}
                      {course.timezone && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#fdf4ff', padding: '0.6rem', borderRadius: '8px', gridColumn: course.schedule ? '1/-1' : '' }}>
                          <span style={{ fontSize: '0.75rem', color: '#7e22ce' }}>🌍 {course.timezone}</span>
                        </div>
                      )}
                      {course.meetingPlatform && course.meetingLink && (
                        <a href={course.meetingLink} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#f8fafc', padding: '0.6rem', borderRadius: '8px', gridColumn: '1 / -1', textDecoration: 'none' }}>
                          <Video size={16} color="#475569" />
                          <span style={{ fontSize: '0.85rem', color: '#334155' }}>اللقاء عبر {course.meetingPlatform}</span>
                          <ExternalLink size={14} color="#94a3b8" style={{ marginRight: 'auto' }} />
                        </a>
                      )}
                    </div>

                    <button className="btn btn-primary" style={{ width: '100%', padding: '0.85rem' }} onClick={() => setSelectedCourse(course)}>
                      سجل الآن في هذه الدورة
                    </button>
                  </div>
                </div>
              ))}
              {courses.length === 0 && (
                <p style={{ textAlign: 'center', gridColumn: '1 / -1', color: 'var(--text-muted)', padding: '3rem' }}>لم يتم إضافة أي دورات بعد.</p>
              )}
            </div>

            {/* Payment Methods Section */}
            {courses.length > 0 && (
              <div style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}>
                <div style={{ background: 'linear-gradient(135deg, var(--primary-dark), var(--primary-main))', padding: '1.5rem 2rem', position: 'relative', overflow: 'hidden' }}>
                  <div className="islamic-pattern"></div>
                  <h2 style={{ color: 'white', margin: 0, fontSize: '1.4rem', position: 'relative' }}>💳 طرق الدفع المتاحة</h2>
                </div>
                <div style={{ padding: '2rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
                    <div style={{ padding: '1.5rem', borderRadius: '14px', background: 'linear-gradient(135deg, #fef9c3, #fffbeb)', border: '2px solid #f59e0b', textAlign: 'center' }}>
                      <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                        <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line><path d="M7 15h.01"></path><path d="M11 15h2"></path></svg>
                      </div>
                      <h4 style={{ color: '#92400e', margin: '0 0 0.5rem', fontSize: '1.1rem' }}>البطاقة الذهبية</h4>
                      <p style={{ color: '#78350f', fontSize: '0.9rem', margin: 0, lineHeight: 1.6 }}>للمقيمين في <strong>الجزائر</strong></p>
                    </div>
                    <div style={{ padding: '1.5rem', borderRadius: '14px', background: 'linear-gradient(135deg, #ede9fe, #f5f3ff)', border: '2px solid #8b5cf6', textAlign: 'center' }}>
                      <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                        <svg viewBox="0 0 24 24" width="48" height="48" fill="#ef4444"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v12M6 12h12" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>
                      </div>
                      <h4 style={{ color: '#4c1d95', margin: '0 0 0.5rem', fontSize: '1.1rem' }}>RedotPay</h4>
                      <p style={{ color: '#5b21b6', fontSize: '0.9rem', margin: 0, lineHeight: 1.6 }}>للمقيمين <strong>خارج الجزائر</strong></p>
                    </div>
                    <div style={{ padding: '1.5rem', borderRadius: '14px', background: 'linear-gradient(135deg, #e0f2fe, #f0f9ff)', border: '2px solid #38bdf8', textAlign: 'center' }}>
                      <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                        <svg viewBox="0 0 24 24" width="48" height="48" fill="#0284c7"><path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106z"/></svg>
                      </div>
                      <h4 style={{ color: '#075985', margin: '0 0 0.5rem', fontSize: '1.1rem' }}>PayPal</h4>
                      <p style={{ color: '#0c4a6e', fontSize: '0.9rem', margin: 0, lineHeight: 1.6 }}>دفع دولي آمن <strong>حول العالم</strong></p>
                    </div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '1.25rem', background: 'var(--primary-light)', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
                    <p style={{ margin: 0, color: 'var(--primary-dark)', fontWeight: '600' }}>لمزيد من التفاصيل حول طريقة الدفع وخطوات التسجيل 👇</p>
                    {socialLinks?.whatsapp ? (
                      <a href={`https://wa.me/${socialLinks.whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="btn" style={{ background: '#25D366', color: 'white', padding: '0.75rem 2rem', fontSize: '1rem', fontWeight: '700' }}>
                        📲 تواصلي معنا على الواتساب
                      </a>
                    ) : (
                      <a href="/contact" className="btn btn-primary" style={{ padding: '0.75rem 2rem' }}>اتصل بنا</a>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Registration Form */
          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <div className="card" style={{ boxShadow: '0 25px 50px rgba(0,0,0,0.1)', borderTop: '4px solid var(--gold-primary)' }}>
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h2 style={{ color: 'var(--primary-dark)', marginBottom: '0.5rem' }}>استمارة التسجيل</h2>
                <p style={{ color: 'var(--text-muted)' }}>دورة: <strong>{selectedCourse.title}</strong></p>
              </div>

              {success ? (
                <div style={{ padding: '3rem', textAlign: 'center' }}>
                  <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
                  <h3 style={{ color: 'var(--primary-dark)', marginBottom: '0.5rem' }}>تم التسجيل بنجاح!</h3>
                  <p style={{ color: 'var(--text-muted)' }}>سيتم التواصل معك قريباً لتأكيد تسجيلك وإرسال رابط اللقاء.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                    <div className="form-group">
                      <label className="form-label">الاسم *</label>
                      <input type="text" className="form-input" value={formData.firstName} onChange={e => setFormData({ ...formData, firstName: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">اللقب *</label>
                      <input type="text" className="form-input" value={formData.lastName} onChange={e => setFormData({ ...formData, lastName: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">البلد *</label>
                      <select className="form-input" value={formData.country} onChange={e => setFormData({ ...formData, country: e.target.value })} required>
                        <option value="">اختر البلد</option>
                        {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">المدينة *</label>
                      <input type="text" className="form-input" value={formData.city} onChange={e => setFormData({ ...formData, city: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">العمر *</label>
                      <input type="number" min="5" max="100" className="form-input" value={formData.age} onChange={e => setFormData({ ...formData, age: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">الجنس *</label>
                      <select className="form-input" value={formData.gender} onChange={e => setFormData({ ...formData, gender: e.target.value })} required>
                        <option value="">اختر</option>
                        <option value="أنثى">أنثى</option>
                        <option value="ذكر">ذكر</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">رقم الواتساب *</label>
                      <input type="tel" className="form-input" placeholder="+213..." value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">البريد الإلكتروني</label>
                      <input type="email" className="form-input" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                    <button type="submit" className="btn btn-primary" style={{ flex: 1, padding: '0.85rem' }} disabled={isSubmitting}>
                      {isSubmitting ? 'جاري التسجيل...' : 'تأكيد التسجيل'}
                    </button>
                    <button type="button" className="btn btn-outline" onClick={() => setSelectedCourse(null)}>إلغاء</button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;
