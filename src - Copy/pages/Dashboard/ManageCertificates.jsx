import React, { useState, useContext, useRef } from 'react';
import { Plus, Trash2, Award, Edit3, X, Save, GraduationCap, BookOpen, Star, UploadCloud, Image } from 'lucide-react';
import { AppDataContext } from '../../context/AppDataContext';
import { supabase } from '../../lib/supabaseClient';

const CERT_TYPES = [
  { value: 'academic', label: 'شهادة أكاديمية', icon: <GraduationCap size={16}/> },
  { value: 'quran', label: 'إجازة قرآنية', icon: <BookOpen size={16}/> },
  { value: 'honor', label: 'وسام / تكريم', icon: <Star size={16}/> },
];

const EMPTY = { title: '', issuer: '', specialty: '', date: '', description: '', certificate_type: 'academic', image_url: '' };

const ManageCertificates = () => {
  const { certificates, addCertificate, deleteCertificate, updateCertificate } = useContext(AppDataContext);
  const [formData, setFormData] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const imageInputRef = useRef();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const uploadImage = async () => {
    if (!imageFile) return formData.image_url;
    setUploadingImage(true);
    const ext = imageFile.name.split('.').pop();
    const fileName = `certificates/${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from('portfolio_media').upload(fileName, imageFile, { upsert: true });
    setUploadingImage(false);
    if (error) { console.error('Upload error', error); return formData.image_url; }
    const { data } = supabase.storage.from('portfolio_media').getPublicUrl(fileName);
    return data.publicUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const imageUrl = await uploadImage();
    const payload = { ...formData, image_url: imageUrl };
    if (editingId) {
      await updateCertificate(editingId, payload);
    } else {
      await addCertificate(payload);
    }
    setFormData(EMPTY);
    setImageFile(null);
    setImagePreview(null);
    setEditingId(null);
    setShowForm(false);
    setIsSubmitting(false);
  };

  const startEdit = (cert) => {
    setFormData({
      title: cert.title || '',
      issuer: cert.issuer || '',
      specialty: cert.specialty || '',
      date: cert.date || '',
      description: cert.description || '',
      certificate_type: cert.certificate_type || 'academic',
      image_url: cert.image_url || '',
    });
    setImagePreview(cert.image_url || null);
    setImageFile(null);
    setEditingId(cert.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelForm = () => {
    setFormData(EMPTY);
    setImageFile(null);
    setImagePreview(null);
    setEditingId(null);
    setShowForm(false);
  };

  const typeInfo = (type) => CERT_TYPES.find(t => t.value === type) || CERT_TYPES[0];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ margin: 0, color: 'var(--primary-dark)' }}>إدارة الشهادات والإجازات</h2>
          <p style={{ margin: '0.25rem 0 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {certificates.length} شهادة مضافة
          </p>
        </div>
        {!showForm && (
          <button className="btn btn-primary" onClick={() => setShowForm(true)}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Plus size={18} /> إضافة شهادة
          </button>
        )}
      </div>

      {/* Form */}
      {showForm && (
        <div className="card" style={{ marginBottom: '2rem', border: '2px solid var(--gold-primary)', padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ margin: 0, color: 'var(--primary-dark)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {editingId ? <Edit3 size={20}/> : <Plus size={20}/>}
              {editingId ? 'تعديل الشهادة' : 'إضافة شهادة جديدة'}
            </h3>
            <button onClick={cancelForm} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
              <X size={22} />
            </button>
          </div>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

              {/* نوع الشهادة */}
              <div>
                <label className="form-label">نوع الشهادة</label>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  {CERT_TYPES.map(t => (
                    <button
                      key={t.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, certificate_type: t.value })}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '0.5rem',
                        padding: '0.6rem 1.2rem', borderRadius: '8px', cursor: 'pointer',
                        border: formData.certificate_type === t.value ? '2px solid var(--primary-dark)' : '2px solid #e2e8f0',
                        background: formData.certificate_type === t.value ? 'var(--primary-light)' : 'white',
                        color: formData.certificate_type === t.value ? 'var(--primary-dark)' : 'var(--text-muted)',
                        fontWeight: formData.certificate_type === t.value ? '700' : '500',
                        transition: 'all 0.2s', fontSize: '0.9rem'
                      }}
                    >
                      {t.icon} {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="form-label">عنوان الشهادة</label>
                <input className="form-input" placeholder="مثال: ليسانس في الشريعة الإسلامية"
                  value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} />
              </div>

              <div>
                <label className="form-label">الجهة المانحة</label>
                <input className="form-input" placeholder="مثال: جامعة الجزائر"
                  value={formData.issuer} onChange={e => setFormData({ ...formData, issuer: e.target.value })} />
              </div>

              <div>
                <label className="form-label">التخصص / الرواية</label>
                <input className="form-input" placeholder="مثال: تخصص فقه وأصول"
                  value={formData.specialty} onChange={e => setFormData({ ...formData, specialty: e.target.value })} />
              </div>

              <div>
                <label className="form-label">تاريخ الحصول عليها</label>
                <input type="date" className="form-input"
                  value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} />
              </div>

              <div>
                <label className="form-label">وصف إضافي</label>
                <textarea className="form-textarea" rows="3" placeholder="أي تفاصيل إضافية..."
                  value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
              </div>

              {/* Image Upload */}
              <div>
                <label className="form-label">صورة الشهادة (اختياري)</label>
                <input ref={imageInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImageChange} />
                {!imagePreview ? (
                  <button type="button" onClick={() => imageInputRef.current.click()}
                    style={{
                      width: '100%', padding: '2rem', border: '2px dashed #e2e8f0',
                      borderRadius: '12px', background: '#f8fafc', cursor: 'pointer',
                      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem',
                      color: 'var(--text-muted)', transition: 'all 0.2s'
                    }}
                    onMouseOver={e => e.currentTarget.style.borderColor = 'var(--gold-primary)'}
                    onMouseOut={e => e.currentTarget.style.borderColor = '#e2e8f0'}
                  >
                    <UploadCloud size={32} style={{ color: 'var(--gold-primary)' }} />
                    <span style={{ fontWeight: '600' }}>انقر لرفع صورة الشهادة</span>
                    <span style={{ fontSize: '0.8rem' }}>PNG, JPG, WEBP</span>
                  </button>
                ) : (
                  <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', maxWidth: '320px' }}>
                    <img src={imagePreview} alt="preview" style={{ width: '100%', display: 'block', borderRadius: '12px', border: '2px solid var(--gold-primary)' }} />
                    <div style={{ position: 'absolute', top: '0.5rem', left: '0.5rem', display: 'flex', gap: '0.5rem' }}>
                      <button type="button" onClick={() => imageInputRef.current.click()}
                        style={{ background: 'white', border: 'none', borderRadius: '8px', padding: '0.4rem 0.75rem', cursor: 'pointer', fontWeight: '700', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--primary-dark)', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
                        <Image size={14}/> تغيير
                      </button>
                      <button type="button" onClick={() => { setImageFile(null); setImagePreview(null); setFormData({...formData, image_url: ''}); }}
                        style={{ background: '#fee2e2', border: 'none', borderRadius: '8px', padding: '0.4rem', cursor: 'pointer', display: 'flex', alignItems: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
                        <X size={14} color="#dc2626"/>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <button type="submit" className="btn btn-primary" disabled={isSubmitting || uploadingImage}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Save size={16} />
                {isSubmitting ? 'جاري الحفظ...' : editingId ? 'حفظ التعديلات' : 'إضافة الشهادة'}
              </button>
              <button type="button" onClick={cancelForm} className="btn"
                style={{ background: '#f1f5f9', color: 'var(--text-dark)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <X size={16}/> إلغاء
              </button>
            </div>
          </form>
        </div>
      )}

      {/* List */}
      {certificates.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          <Award size={52} style={{ opacity: 0.3, marginBottom: '1rem' }} />
          <p>لا توجد شهادات بعد. ابدئي بإضافة شهاداتك الحقيقية!</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {certificates.map(cert => {
            const type = typeInfo(cert.certificate_type);
            return (
              <div key={cert.id} className="card"
                style={{ padding: '1.25rem 1.5rem', borderRight: '4px solid var(--gold-primary)' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                  {/* Icon */}
                  <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: 'var(--primary-light)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'var(--primary-dark)' }}>
                    <Award size={20} />
                  </div>
                  {/* Info */}
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.3rem' }}>
                      <span style={{ background: 'var(--primary-light)', color: 'var(--primary-dark)', padding: '0.15rem 0.65rem',
                        borderRadius: '20px', fontSize: '0.78rem', fontWeight: '700',
                        display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        {type.icon} {type.label}
                      </span>
                      {cert.date && (
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                          {new Date(cert.date).toLocaleDateString('ar-DZ', { year: 'numeric', month: 'long' })}
                        </span>
                      )}
                    </div>
                    {cert.title && <h4 style={{ margin: '0 0 0.15rem', color: 'var(--primary-dark)', fontSize: '1rem' }}>{cert.title}</h4>}
                    {cert.issuer && <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.88rem' }}>{cert.issuer}{cert.specialty ? ` — ${cert.specialty}` : ''}</p>}
                  </div>
                  {/* Actions */}
                  <div style={{ display: 'flex', gap: '0.4rem', flexShrink: 0 }}>
                    <button onClick={() => startEdit(cert)}
                      style={{ background: 'var(--primary-light)', border: 'none', borderRadius: '8px', padding: '0.5rem', cursor: 'pointer', color: 'var(--primary-dark)' }}>
                      <Edit3 size={15} />
                    </button>
                    <button onClick={() => { if (window.confirm('هل تريدين حذف هذه الشهادة؟')) deleteCertificate(cert.id); }}
                      style={{ background: '#fee2e2', border: 'none', borderRadius: '8px', padding: '0.5rem', cursor: 'pointer', color: '#dc2626' }}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ManageCertificates;
