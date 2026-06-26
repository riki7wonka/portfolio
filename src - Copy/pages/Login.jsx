import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppDataContext } from '../context/AppDataContext';
import { Lock, Mail, KeyRound, Eye, EyeOff, ArrowRight } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  
  // Reset password states
  const [mode, setMode] = useState('login'); // 'login', 'forgot_email', 'reset_password'
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);

  const { login, requestPasswordReset, updatePassword, isPasswordRecovery, setIsPasswordRecovery } = useContext(AppDataContext);
  const navigate = useNavigate();

  // If the user arrived via a password recovery magic link
  useEffect(() => {
    if (isPasswordRecovery) {
      setMode('reset_password');
      setMessage('تم تسجيل الدخول عبر الرابط بنجاح. يرجى إدخال كلمة المرور الجديدة أدناه.');
    }
  }, [isPasswordRecovery]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    
    const result = await login(email, password, rememberMe);
    if (result.success) {
      navigate('/admin');
    } else {
      setError(result.error === 'Invalid login credentials' ? 'البريد الإلكتروني أو كلمة المرور غير صحيحة' : 'حدث خطأ أثناء تسجيل الدخول: ' + result.error);
    }
  };

  const handleRequestLink = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    
    if (!email) {
      setError('يرجى إدخال البريد الإلكتروني أولاً');
      return;
    }

    // التحقق من أن البريد هو البريد الخاص بالمدير
    if (email.toLowerCase() !== 'hamdaouiradhia022@gmail.com') {
      setError('هذا البريد الإلكتروني غير مسجل في النظام كمسؤول.');
      return;
    }
    
    const result = await requestPasswordReset(email);
    if (result.success) {
      setMessage('تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني. الرجاء تفقد بريدك.');
    } else {
      setError('حدث خطأ: ' + result.error);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    
    if (newPassword !== confirmPassword) {
      setError('كلمات المرور غير متطابقة');
      return;
    }
    
    if (newPassword.length < 6) {
      setError('يجب أن تتكون كلمة المرور من 6 أحرف على الأقل');
      return;
    }

    const updateResult = await updatePassword(newPassword);
    if (updateResult.success) {
      setMessage('تم تغيير كلمة المرور بنجاح! يتم توجيهك الآن...');
      setIsPasswordRecovery(false); // Reset the flag
      setTimeout(() => {
        navigate('/admin');
      }, 2000);
    } else {
      setError('حدث خطأ أثناء تحديث كلمة المرور: ' + updateResult.error);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #1a1a2e 0%, var(--primary-dark) 100%)',
      padding: '2rem'
    }}>
      {/* Decorative Gold pattern overlay */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, var(--gold-primary) 1px, transparent 1px)', backgroundSize: '30px 30px', opacity: 0.1, pointerEvents: 'none' }}></div>

      <div className="card" style={{
        width: '100%',
        maxWidth: '450px',
        padding: '3rem 2.5rem',
        boxShadow: '0 25px 50px rgba(0,0,0,0.25)',
        position: 'relative',
        zIndex: 1,
        borderTop: '6px solid var(--gold-primary)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{
            width: '64px', height: '64px', borderRadius: '50%',
            background: 'var(--primary-light)', color: 'var(--primary-main)',
            display: 'flex', justifyContent: 'center', alignItems: 'center',
            margin: '0 auto 1rem', boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
          }}>
            <Lock size={32} />
          </div>
          <h2 style={{ color: 'var(--primary-dark)', margin: 0, fontSize: '1.8rem' }}>
            {mode === 'login' ? 'تسجيل الدخول' : mode === 'forgot_email' ? 'استعادة كلمة المرور' : 'تعيين كلمة مرور جديدة'}
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>لوحة تحكم المشرف فقط</p>
        </div>

        {error && (
          <div style={{ padding: '1rem', background: '#fef2f2', color: '#b91c1c', borderRadius: '8px', marginBottom: '1.5rem', textAlign: 'center', fontSize: '0.9rem', border: '1px solid #fecaca' }}>
            {error}
          </div>
        )}
        
        {message && (
          <div style={{ padding: '1rem', background: '#f0fdf4', color: '#15803d', borderRadius: '8px', marginBottom: '1.5rem', textAlign: 'center', fontSize: '0.9rem', border: '1px solid #bbf7d0' }}>
            {message}
          </div>
        )}

        {mode === 'login' && (
          <form onSubmit={handleLoginSubmit}>
            <div className="form-group">
              <label className="form-label" style={{ color: 'var(--primary-dark)' }}>البريد الإلكتروني</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} color="var(--text-muted)" style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="email"
                  className="form-input"
                  style={{ paddingRight: '2.5rem' }}
                  placeholder="admin@radia.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  dir="ltr"
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label className="form-label" style={{ color: 'var(--primary-dark)' }}>كلمة المرور</label>
              <div style={{ position: 'relative' }}>
                <KeyRound size={18} color="var(--text-muted)" style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-input"
                  style={{ paddingRight: '2.5rem', paddingLeft: '2.5rem' }}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  dir="ltr"
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                >
                  {showPassword ? <EyeOff size={18} color="var(--text-muted)" /> : <Eye size={18} color="var(--text-muted)" />}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', fontSize: '0.9rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: 'var(--text-muted)' }}>
                <input 
                  type="checkbox" 
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  style={{ accentColor: 'var(--gold-primary)', width: '16px', height: '16px' }}
                />
                تذكرني
              </label>
              
              <button 
                type="button" 
                onClick={() => { setMode('forgot_email'); setError(''); setMessage(''); }}
                style={{ background: 'none', border: 'none', color: 'var(--primary-main)', cursor: 'pointer', textDecoration: 'underline', padding: 0, fontFamily: 'inherit' }}
              >
                نسيت كلمة المرور؟
              </button>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem', background: 'linear-gradient(90deg, var(--primary-main), var(--primary-dark))', border: 'none' }}>
              دخول للوحة التحكم
            </button>
          </form>
        )}

        {mode === 'forgot_email' && (
          <form onSubmit={handleRequestLink}>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', textAlign: 'center', fontSize: '0.95rem' }}>
              أدخل بريدك الإلكتروني المسجل، وسنقوم بإرسال رابط لتغيير كلمة المرور.
            </p>
            
            <div className="form-group" style={{ marginBottom: '2.5rem' }}>
              <label className="form-label" style={{ color: 'var(--primary-dark)' }}>البريد الإلكتروني</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} color="var(--text-muted)" style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="email"
                  className="form-input"
                  style={{ paddingRight: '2.5rem' }}
                  placeholder="admin@radia.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  dir="ltr"
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem', background: 'linear-gradient(90deg, var(--primary-main), var(--primary-dark))', border: 'none', marginBottom: '1rem' }}>
              إرسال الرابط
            </button>
            
            <button 
              type="button" 
              onClick={() => { setMode('login'); setError(''); setMessage(''); }}
              style={{ width: '100%', padding: '1rem', fontSize: '1rem', background: 'transparent', border: '1px solid var(--primary-main)', color: 'var(--primary-main)', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
            >
              <ArrowRight size={18} />
              العودة لتسجيل الدخول
            </button>
          </form>
        )}

        {mode === 'reset_password' && (
          <form onSubmit={handleResetPassword}>
            <div className="form-group">
              <label className="form-label" style={{ color: 'var(--primary-dark)' }}>كلمة المرور الجديدة</label>
              <div style={{ position: 'relative' }}>
                <KeyRound size={18} color="var(--text-muted)" style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type={showNewPassword ? "text" : "password"}
                  className="form-input"
                  style={{ paddingRight: '2.5rem', paddingLeft: '2.5rem' }}
                  placeholder="••••••••"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  dir="ltr"
                />
                <button 
                  type="button" 
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                >
                  {showNewPassword ? <EyeOff size={18} color="var(--text-muted)" /> : <Eye size={18} color="var(--text-muted)" />}
                </button>
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '2.5rem' }}>
              <label className="form-label" style={{ color: 'var(--primary-dark)' }}>تأكيد كلمة المرور</label>
              <div style={{ position: 'relative' }}>
                <KeyRound size={18} color="var(--text-muted)" style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type={showNewPassword ? "text" : "password"}
                  className="form-input"
                  style={{ paddingRight: '2.5rem' }}
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  dir="ltr"
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem', background: 'linear-gradient(90deg, var(--primary-main), var(--primary-dark))', border: 'none', marginBottom: '1rem' }}>
              حفظ الدخول بكلمة المرور الجديدة
            </button>
          </form>
        )}

        {mode === 'login' && (
          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <a href="/" style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textDecoration: 'none' }}>
              العودة للموقع
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
