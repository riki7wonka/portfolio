import React, { useContext, useState } from 'react';
import { AppDataContext } from '../../context/AppDataContext';
import { Edit2, Trash2, Check, X } from 'lucide-react';

const ManageSkills = () => {
  const { skills, addSkill, deleteSkill, updateSkill } = useContext(AppDataContext);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.description) {
      addSkill(formData);
      setFormData({ name: '', description: '' });
    }
  };

  const startEdit = (skill) => { setEditingId(skill.id); setEditData({ ...skill }); };
  const cancelEdit = () => { setEditingId(null); setEditData({}); };
  const saveEdit = () => { updateSkill(editingId, editData); cancelEdit(); };

  return (
    <div>
      <h2 style={{ color: 'var(--primary-dark)', marginBottom: '2rem' }}>إضافة مهارة جديدة</h2>

      <div className="card" style={{ marginBottom: '3rem', borderTop: '4px solid var(--gold-primary)' }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">اسم المهارة</label>
            <input type="text" className="form-input" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
          </div>
          <div className="form-group">
            <label className="form-label">الوصف</label>
            <textarea className="form-textarea" rows="3" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} required></textarea>
          </div>
          <button type="submit" className="btn btn-primary">➕ إضافة المهارة</button>
        </form>
      </div>

      <h2 style={{ color: 'var(--primary-dark)', marginBottom: '1.5rem' }}>المهارات الحالية</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {skills.map(skill => (
          <div key={skill.id} className="card" style={{ borderRight: '4px solid var(--primary-main)', padding: '1.25rem' }}>
            {editingId === skill.id ? (
              <div>
                <div className="form-group" style={{ marginBottom: '0.75rem' }}>
                  <label className="form-label" style={{ fontSize: '0.85rem' }}>اسم المهارة</label>
                  <input className="form-input" value={editData.name} onChange={e => setEditData({ ...editData, name: e.target.value })} />
                </div>
                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label" style={{ fontSize: '0.85rem' }}>الوصف</label>
                  <textarea className="form-textarea" rows="2" value={editData.description} onChange={e => setEditData({ ...editData, description: e.target.value })}></textarea>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="btn btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }} onClick={saveEdit}><Check size={14} /> حفظ</button>
                  <button className="btn" style={{ background: '#f1f5f9', color: 'var(--text-dark)', padding: '0.4rem 1rem', fontSize: '0.85rem' }} onClick={cancelEdit}><X size={14} /> إلغاء</button>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                <div>
                  <h4 style={{ margin: '0 0 0.3rem', color: 'var(--primary-dark)' }}>{skill.name}</h4>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>{skill.description}</p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                  <button className="btn" style={{ background: 'var(--primary-light)', color: 'var(--primary-dark)', padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => startEdit(skill)}>
                    <Edit2 size={13} /> تعديل
                  </button>
                  <button className="btn btn-danger" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => deleteSkill(skill.id)}>
                    <Trash2 size={13} /> حذف
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
        {skills.length === 0 && <p style={{ color: 'var(--text-muted)' }}>لا توجد مهارات مضافة.</p>}
      </div>
    </div>
  );
};

export default ManageSkills;
