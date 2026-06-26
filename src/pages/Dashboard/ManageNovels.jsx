import React, { useContext, useState, useRef } from 'react';
import { AppDataContext } from '../../context/AppDataContext';
import { BookOpen, FileText, Image as ImageIcon, Trash2, Edit2, Check, X, Upload } from 'lucide-react';

const ImageUploadBox = ({ label, file, setFile, preview, hint }) => {
  const inputRef = useRef(null);
  return (
    <div
      onClick={() => inputRef.current?.click()}
      style={{
        border: `2px dashed ${file || preview ? 'var(--primary-main)' : 'var(--gold-primary)'}`,
        borderRadius: '14px', cursor: 'pointer', overflow: 'hidden',
        background: file || preview ? '#fff' : 'linear-gradient(135deg, #fff 0%, var(--primary-light) 100%)',
        minHeight: '140px', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center', transition: 'all 0.3s', position: 'relative'
      }}
      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.01)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
    >
      {(preview || file) ? (
        <>
          <img src={file ? URL.createObjectURL(file) : preview} alt="preview"
            style={{ width: '100%', maxHeight: '200px', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(180,38,92,0.85)', color: 'white', padding: '0.35rem', textAlign: 'center', fontSize: '0.8rem' }}>
            🖼️ انقري لتغيير الصورة
          </div>
        </>
      ) : (
        <div style={{ textAlign: 'center', padding: '1.5rem' }}>
          <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'white', margin: '0 auto 0.75rem', display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: '0 4px 12px rgba(180,38,92,0.15)' }}>
            <ImageIcon size={26} color="var(--primary-main)" />
          </div>
          <p style={{ fontWeight: '700', color: 'var(--primary-dark)', margin: '0 0 0.2rem', fontSize: '0.95rem' }}>{hint}</p>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>PNG, JPG, WEBP</p>
        </div>
      )}
      <input ref={inputRef} type="file" accept="image/*" style={{ display: 'none' }}
        onChange={e => { if (e.target.files[0]) setFile(e.target.files[0]); }} />
    </div>
  );
};

const PdfUploadBox = ({ file, setFile }) => {
  const inputRef = useRef(null);
  return (
    <div
      onClick={() => inputRef.current?.click()}
      style={{
        border: '2px solid rgba(180,38,92,0.3)',
        borderRadius: '14px', cursor: 'pointer', overflow: 'hidden',
        background: file ? 'linear-gradient(135deg, var(--primary-dark), #1a1a2e)' : 'linear-gradient(135deg, var(--primary-main), var(--primary-dark))',
        minHeight: '140px', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center', transition: 'all 0.3s',
        position: 'relative'
      }}
      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.01)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
    >
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, var(--gold-primary) 1px, transparent 1px)', backgroundSize: '18px 18px', opacity: 0.12 }}></div>
      <div style={{ zIndex: 1, textAlign: 'center', padding: '1.5rem' }}>
        <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', margin: '0 auto 0.75rem', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <FileText size={26} color={file ? '#fbbf24' : 'var(--gold-primary)'} />
        </div>
        {file ? (
          <>
            <p style={{ fontWeight: '700', color: 'var(--gold-primary)', margin: '0 0 0.2rem', fontSize: '0.9rem' }}>✅ تم اختيار الملف</p>
            <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)', margin: 0 }}>{file.name}</p>
          </>
        ) : (
          <>
            <p style={{ fontWeight: '700', color: 'white', margin: '0 0 0.2rem', fontSize: '0.95rem' }}>ملف الرواية (PDF)</p>
            <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)', margin: 0 }}>انقري لرفع الرواية — للقراءة التفاعلية</p>
          </>
        )}
      </div>
      <input ref={inputRef} type="file" accept="application/pdf" style={{ display: 'none' }}
        onChange={e => { if (e.target.files[0]) setFile(e.target.files[0]); }} />
    </div>
  );
};

const ManageNovels = () => {
  const { novels, addNovel, deleteNovel, updateNovel } = useContext(AppDataContext);
  const [formData, setFormData] = useState({ title: '', description: '' });
  const [coverFile, setCoverFile] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const toBase64 = (file) => new Promise((res, rej) => {
    const r = new FileReader(); r.readAsDataURL(file);
    r.onload = () => res(r.result); r.onerror = rej;
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description) return;
    setIsSubmitting(true);
    try {
      const coverBase64 = coverFile ? await toBase64(coverFile) : null;
      const pdfBase64 = pdfFile ? await toBase64(pdfFile) : null;
      addNovel({ ...formData, coverImage: coverBase64, pdfData: pdfBase64 });
      setFormData({ title: '', description: '' });
      setCoverFile(null); setPdfFile(null);
    } catch { alert('حدث خطأ أثناء رفع الملفات'); }
    setIsSubmitting(false);
  };

  const startEdit = (novel) => { setEditingId(novel.id); setEditData({ ...novel }); };
  const cancelEdit = () => { setEditingId(null); setEditData({}); };
  const saveEdit = () => { updateNovel(editingId, editData); cancelEdit(); };

  return (
    <div>
      <h2 style={{ marginBottom: '2rem', color: 'var(--primary-dark)' }}>إضافة رواية جديدة</h2>

      <div className="card" style={{ marginBottom: '3rem', borderTop: '4px solid var(--gold-primary)' }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">عنوان الرواية</label>
            <input type="text" className="form-input" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} required />
          </div>
          <div className="form-group">
            <label className="form-label">نبذة عن الرواية</label>
            <textarea className="form-textarea" rows="4" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} required></textarea>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
            <ImageUploadBox file={coverFile} setFile={setCoverFile} hint="رفع صورة الغلاف" />
            <PdfUploadBox file={pdfFile} setFile={setPdfFile} />
          </div>

          <button type="submit" className="btn" disabled={isSubmitting} style={{ width: '100%', padding: '1rem', fontSize: '1.05rem', background: 'var(--gold-primary)', color: 'var(--primary-dark)', border: 'none', fontWeight: '800' }}>
            {isSubmitting ? 'جاري الحفظ...' : '📖 نشر الرواية'}
            <Upload size={18} />
          </button>
        </form>
      </div>

      <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary-dark)' }}>الروايات المنشورة</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {novels.map(novel => (
          <div key={novel.id} className="card" style={{ borderRight: '4px solid var(--primary-main)', padding: '0', overflow: 'hidden' }}>
            {editingId === novel.id ? (
              <div style={{ padding: '1.25rem' }}>
                <h4 style={{ marginBottom: '0.75rem', color: 'var(--primary-dark)' }}>✏️ تعديل الرواية</h4>
                <div className="form-group" style={{ marginBottom: '0.75rem' }}>
                  <label className="form-label" style={{ fontSize: '0.85rem' }}>العنوان</label>
                  <input className="form-input" value={editData.title} onChange={e => setEditData({ ...editData, title: e.target.value })} />
                </div>
                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label" style={{ fontSize: '0.85rem' }}>الوصف</label>
                  <textarea className="form-textarea" rows="3" value={editData.description} onChange={e => setEditData({ ...editData, description: e.target.value })}></textarea>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="btn btn-primary" style={{ padding: '0.5rem 1.2rem', fontSize: '0.9rem' }} onClick={saveEdit}><Check size={14} /> حفظ</button>
                  <button className="btn" style={{ background: '#f1f5f9', color: 'var(--text-dark)', padding: '0.5rem 1.2rem', fontSize: '0.9rem' }} onClick={cancelEdit}><X size={14} /> إلغاء</button>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '1rem', padding: '1.25rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
                {novel.coverImage && (
                  <img src={novel.coverImage} alt={novel.title} style={{ width: '80px', height: '110px', objectFit: 'cover', borderRadius: '8px', flexShrink: 0 }} />
                )}
                <div style={{ flex: 1, minWidth: '150px' }}>
                  <h4 style={{ margin: '0 0 0.4rem', color: 'var(--primary-dark)' }}>{novel.title}</h4>
                  <p style={{ margin: '0 0 0.75rem', color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.6 }}>{novel.description}</p>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <span style={{ background: novel.pdfData ? '#dcfce7' : '#fee2e2', color: novel.pdfData ? '#166534' : '#991b1b', padding: '0.15rem 0.6rem', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 'bold' }}>
                      {novel.pdfData ? '✅ PDF مرفق' : '❌ بدون PDF'}
                    </span>
                    <span style={{ background: novel.coverImage ? '#dbeafe' : '#f1f5f9', color: novel.coverImage ? '#1e40af' : '#64748b', padding: '0.15rem 0.6rem', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 'bold' }}>
                      {novel.coverImage ? '✅ غلاف مرفق' : '❌ بدون غلاف'}
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flexShrink: 0 }}>
                  <button className="btn" style={{ background: 'var(--primary-light)', color: 'var(--primary-dark)', padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => startEdit(novel)}>
                    <Edit2 size={13} /> تعديل
                  </button>
                  <button className="btn btn-danger" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => deleteNovel(novel.id)}>
                    <Trash2 size={13} /> حذف
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
        {novels.length === 0 && <p style={{ color: 'var(--text-muted)' }}>لا توجد روايات مضافة بعد.</p>}
      </div>
    </div>
  );
};

export default ManageNovels;
