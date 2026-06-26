import React, { useContext, useState, useRef } from 'react';
import { AppDataContext } from '../../context/AppDataContext';
import { Upload, Image as ImageIcon, Edit2, Trash2, Check, X } from 'lucide-react';

const ImageUploadBox = ({ label, file, setFile, preview, hint }) => {
  const inputRef = useRef(null);
  return (
    <div className="form-group">
      <label className="form-label">{label}</label>
      <div
        onClick={() => inputRef.current?.click()}
        style={{
          border: `2px dashed ${file || preview ? 'var(--primary-main)' : 'var(--gold-primary)'}`,
          borderRadius: '12px', cursor: 'pointer', overflow: 'hidden',
          background: file || preview ? '#fff' : 'linear-gradient(135deg, #fff 0%, var(--primary-light) 100%)',
          minHeight: '160px', display: 'flex', flexDirection: 'column',
          justifyContent: 'center', alignItems: 'center', transition: 'all 0.3s',
          position: 'relative'
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.01)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
      >
        {(preview || file) ? (
          <>
            <img
              src={file ? URL.createObjectURL(file) : preview}
              alt="preview"
              style={{ width: '100%', maxHeight: '220px', objectFit: 'cover' }}
            />
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              background: 'rgba(180,38,92,0.85)', color: 'white',
              padding: '0.4rem', textAlign: 'center', fontSize: '0.85rem'
            }}>
              🖼️ انقري لتغيير الصورة
            </div>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{
              width: '64px', height: '64px', borderRadius: '50%',
              background: 'white', margin: '0 auto 1rem',
              display: 'flex', justifyContent: 'center', alignItems: 'center',
              boxShadow: '0 4px 12px rgba(180,38,92,0.15)'
            }}>
              <ImageIcon size={30} color="var(--primary-main)" />
            </div>
            <p style={{ fontWeight: '700', color: 'var(--primary-dark)', margin: '0 0 0.25rem' }}>{hint || 'انقري لرفع الصورة'}</p>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>PNG, JPG, WEBP</p>
          </div>
        )}
        <input ref={inputRef} type="file" accept="image/*" style={{ display: 'none' }}
          onChange={e => { if (e.target.files[0]) setFile(e.target.files[0]); }} />
      </div>
    </div>
  );
};

const EMPTY = { title: '', description: '', price: '', duration: '', schedule: '', timezone: '', meetingLink: '', meetingPlatform: 'Zoom' };

const ManageCourses = () => {
  const { courses, addCourse, deleteCourse, updateCourse, getCurrencySymbol } = useContext(AppDataContext);
  const [formData, setFormData] = useState(EMPTY);
  const [bannerFile, setBannerFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const toBase64 = (file) => new Promise((res, rej) => {
    const r = new FileReader(); r.readAsDataURL(file);
    r.onload = () => res(r.result); r.onerror = rej;
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.price) return alert('يرجى تعبئة الحقول الإلزامية.');
    setIsSubmitting(true);
    try {
      let bannerBase64 = bannerFile ? await toBase64(bannerFile) : null;
      addCourse({ ...formData, bannerImage: bannerBase64 });
      setFormData(EMPTY); setBannerFile(null);
    } catch { alert('حدث خطأ.'); }
    setIsSubmitting(false);
  };

  const startEdit = (course) => { setEditingId(course.id); setEditData({ ...course }); };
  const cancelEdit = () => { setEditingId(null); setEditData({}); };
  const saveEdit = () => { updateCourse(editingId, editData); cancelEdit(); };

  const currencySymbol = getCurrencySymbol();

  return (
    <div>
      <h2 style={{ marginBottom: '2rem', color: 'var(--primary-dark)' }}>إضافة دورة / درس جديد</h2>

      <div className="card" style={{ marginBottom: '3rem', borderTop: '4px solid var(--gold-primary)' }}>
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">عنوان الدورة *</label>
              <input type="text" className="form-input" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">السعر * ({currencySymbol})</label>
              <input type="text" className="form-input" placeholder={`مثال: 1500 ${currencySymbol}`} value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} required />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">وصف الدورة *</label>
            <textarea className="form-textarea" rows="3" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} required></textarea>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">مدة الحصة الواحدة</label>
              <input type="text" className="form-input" placeholder="ساعة / ساعتان" value={formData.duration} onChange={e => setFormData({ ...formData, duration: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">التوقيت / المنطقة الزمنية</label>
              <input type="text" className="form-input" placeholder="GMT+1 (الجزائر)" value={formData.timezone} onChange={e => setFormData({ ...formData, timezone: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">موعد الحصص</label>
              <input type="text" className="form-input" placeholder="اثنين وخميس - 7 مساءً" value={formData.schedule} onChange={e => setFormData({ ...formData, schedule: e.target.value })} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">منصة اللقاء</label>
              <select className="form-input" value={formData.meetingPlatform} onChange={e => setFormData({ ...formData, meetingPlatform: e.target.value })}>
                <option>Zoom</option><option>Google Meet</option><option>Telegram</option><option>Microsoft Teams</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">رابط اللقاء</label>
              <input type="text" className="form-input" placeholder="https://..." value={formData.meetingLink} onChange={e => setFormData({ ...formData, meetingLink: e.target.value })} />
            </div>
          </div>

          <ImageUploadBox label="صورة البانر للدورة (اختياري)" file={bannerFile} setFile={setBannerFile} hint="انقري لرفع صورة البانر" />

          <button type="submit" className="btn btn-primary" disabled={isSubmitting} style={{ width: '100%', padding: '1rem', fontSize: '1.05rem', background: 'linear-gradient(90deg, var(--primary-main), var(--primary-dark))', border: 'none' }}>
            {isSubmitting ? 'جاري الحفظ...' : '✨ نشر الدورة'}
          </button>
        </form>
      </div>

      <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary-dark)' }}>الدورات الحالية</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {courses.map(course => (
          <div key={course.id} className="card" style={{ borderRight: '4px solid var(--gold-primary)', padding: '0', overflow: 'hidden' }}>
            {editingId === course.id ? (
              // Edit Mode
              <div style={{ padding: '1.5rem' }}>
                <h4 style={{ marginBottom: '1rem', color: 'var(--primary-dark)' }}>✏️ تعديل الدورة</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <div><label className="form-label" style={{ fontSize: '0.85rem' }}>العنوان</label><input className="form-input" value={editData.title} onChange={e => setEditData({ ...editData, title: e.target.value })} /></div>
                  <div><label className="form-label" style={{ fontSize: '0.85rem' }}>السعر ({currencySymbol})</label><input className="form-input" value={editData.price} onChange={e => setEditData({ ...editData, price: e.target.value })} /></div>
                  <div><label className="form-label" style={{ fontSize: '0.85rem' }}>مدة الحصة</label><input className="form-input" value={editData.duration || ''} onChange={e => setEditData({ ...editData, duration: e.target.value })} /></div>
                  <div><label className="form-label" style={{ fontSize: '0.85rem' }}>المنطقة الزمنية</label><input className="form-input" value={editData.timezone || ''} onChange={e => setEditData({ ...editData, timezone: e.target.value })} /></div>
                  <div><label className="form-label" style={{ fontSize: '0.85rem' }}>الموعد</label><input className="form-input" value={editData.schedule || ''} onChange={e => setEditData({ ...editData, schedule: e.target.value })} /></div>
                  <div><label className="form-label" style={{ fontSize: '0.85rem' }}>رابط اللقاء</label><input className="form-input" value={editData.meetingLink || ''} onChange={e => setEditData({ ...editData, meetingLink: e.target.value })} /></div>
                </div>
                <div className="form-group">
                  <label className="form-label" style={{ fontSize: '0.85rem' }}>الوصف</label>
                  <textarea className="form-textarea" rows="2" value={editData.description} onChange={e => setEditData({ ...editData, description: e.target.value })}></textarea>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button className="btn btn-primary" style={{ flex: 1 }} onClick={saveEdit}><Check size={16} /> حفظ التعديلات</button>
                  <button className="btn" style={{ background: '#f1f5f9', color: 'var(--text-dark)' }} onClick={cancelEdit}><X size={16} /> إلغاء</button>
                </div>
              </div>
            ) : (
              // View Mode
              <>
                {course.bannerImage && <img src={course.bannerImage} alt="banner" style={{ width: '100%', height: '140px', objectFit: 'cover' }} />}
                <div style={{ padding: '1.25rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
                    <div style={{ flex: 1 }}>
                      <h4 style={{ margin: '0 0 0.4rem', color: 'var(--primary-dark)', fontSize: '1.1rem' }}>{course.title}</h4>
                      <p style={{ margin: '0 0 0.75rem', color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>{course.description}</p>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {course.price && <span style={{ background: 'var(--primary-light)', color: 'var(--primary-dark)', padding: '0.2rem 0.75rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' }}>💰 {course.price} {currencySymbol}</span>}
                        {course.duration && <span style={{ background: '#fef9c3', color: '#854d0e', padding: '0.2rem 0.75rem', borderRadius: '20px', fontSize: '0.85rem' }}>⏱️ {course.duration}</span>}
                        {course.schedule && <span style={{ background: '#ede9fe', color: '#5b21b6', padding: '0.2rem 0.75rem', borderRadius: '20px', fontSize: '0.85rem' }}>📅 {course.schedule}</span>}
                        {course.timezone && <span style={{ background: '#fce7f3', color: '#831843', padding: '0.2rem 0.75rem', borderRadius: '20px', fontSize: '0.85rem' }}>🌍 {course.timezone}</span>}
                        {course.meetingPlatform && <span style={{ background: '#dbeafe', color: '#1e40af', padding: '0.2rem 0.75rem', borderRadius: '20px', fontSize: '0.85rem' }}>📹 {course.meetingPlatform}</span>}
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <button className="btn" style={{ background: 'var(--primary-light)', color: 'var(--primary-dark)', padding: '0.5rem 1rem', fontSize: '0.85rem' }} onClick={() => startEdit(course)}>
                        <Edit2 size={14} /> تعديل
                      </button>
                      <button className="btn btn-danger" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }} onClick={() => deleteCourse(course.id)}>
                        <Trash2 size={14} /> حذف
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
        {courses.length === 0 && <p style={{ color: 'var(--text-muted)' }}>لا توجد دورات مضافة بعد.</p>}
      </div>
    </div>
  );
};

export default ManageCourses;
