import React, { createContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

export const AppDataContext = createContext();

const CURRENCIES = [
  { code: 'DZD', symbol: 'دج', label: 'دينار جزائري (DZD)' },
  { code: 'USD', symbol: '$', label: 'دولار أمريكي (USD)' },
  { code: 'EUR', symbol: '€', label: 'يورو (EUR)' },
  { code: 'GBP', symbol: '£', label: 'جنيه إسترليني (GBP)' },
  { code: 'SAR', symbol: 'ر.س', label: 'ريال سعودي (SAR)' },
];

export { CURRENCIES };

export const AppDataProvider = ({ children }) => {
  const [skills, setSkills] = useState([]);
  const [courses, setCourses] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [novels, setNovels] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [socialLinks, setSocialLinks] = useState({ facebook: '', telegram: '', whatsapp: '', email: 'contact@radia-hamdaoui.com' });
  const [profile, setProfile] = useState({ 
    name: 'راضية حمداوي', 
    title: 'معلمة قرآن متخصصة', 
    bio: 'أقدم دروساً متخصصة في أحكام التلاوة والتجويد وحفظ كتاب الله، بأسلوب مبسط ومناسب لجميع المستويات. أهدف إلى مساعدة الطالبات على إتقان قراءة القرآن الكريم بالطريقة الصحيحة وفق أحكام التجويد المعتمدة.', 
    image: null 
  });
  const [currency, setCurrency] = useState('DZD');
  const [pageViews, setPageViews] = useState(0);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isPasswordRecovery, setIsPasswordRecovery] = useState(false);

  // Load from Supabase
  useEffect(() => {
    const loadData = async () => {
      try {
        const [skillsRes, coursesRes, regRes, novelsRes, certsRes, settingsRes] = await Promise.all([
          supabase.from('skills').select('*').order('created_at', { ascending: true }),
          supabase.from('courses').select('*').order('created_at', { ascending: true }),
          supabase.from('registrations').select('*').order('created_at', { ascending: false }),
          supabase.from('novels').select('*').order('created_at', { ascending: true }),
          supabase.from('certificates').select('*').order('created_at', { ascending: true }),
          supabase.from('settings').select('*').eq('id', 1).single()
        ]);

        if (skillsRes.data) setSkills(skillsRes.data);
        if (certsRes.data) setCertificates(certsRes.data);
        
        if (coursesRes.data) {
          setCourses(coursesRes.data.map(c => ({
            ...c, meetingPlatform: c.meeting_platform, meetingLink: c.meeting_link, bannerImage: c.banner_image_url
          })));
        }
        
        if (regRes.data) {
          setRegistrations(regRes.data.map(r => ({
            ...r, courseId: r.course_id, courseTitle: r.course_title, firstName: r.first_name, lastName: r.last_name
          })));
        }
        
        if (novelsRes.data) {
          setNovels(novelsRes.data.map(n => ({
            ...n, coverImage: n.cover_image_url, pdfFile: n.pdf_url
          })));
        }
        
        if (settingsRes.data) {
          const s = settingsRes.data;
          setSocialLinks({ facebook: s.facebook || '', telegram: s.telegram || '', whatsapp: s.whatsapp || '', email: s.email || '' });
          setProfile({ name: s.profile_name || '', title: s.profile_title || '', bio: s.profile_bio || '', image: s.profile_image_url || null });
          setCurrency(s.currency || 'DZD');
          
          // Page views logic
          const newViews = (s.page_views || 0) + 1;
          setPageViews(newViews);
          await supabase.from('settings').update({ page_views: newViews }).eq('id', 1);
        }
      } catch (err) {
        console.error("Error loading Supabase data:", err);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  // Actions - Certificates
  const addCertificate = async (cert) => {
    const { data, error } = await supabase.from('certificates').insert([cert]).select();
    if (data) setCertificates(prev => [...prev, data[0]]);
    if (error) console.error('Error adding certificate', error);
  };
  const deleteCertificate = async (id) => {
    await supabase.from('certificates').delete().eq('id', id);
    setCertificates(prev => prev.filter(c => c.id !== id));
  };
  const updateCertificate = async (id, updated) => {
    const { data, error } = await supabase.from('certificates').update(updated).eq('id', id).select();
    if (data) setCertificates(prev => prev.map(c => c.id === id ? data[0] : c));
    if (error) console.error('Error updating certificate', error);
  };

  // Actions - Skills
  const addSkill = async (skill) => {
    const { data, error } = await supabase.from('skills').insert([{ name: skill.name, description: skill.description }]).select();
    if (data) setSkills(prev => [...prev, data[0]]);
    if (error) console.error("Error adding skill", error);
  };
  const deleteSkill = async (id) => {
    await supabase.from('skills').delete().eq('id', id);
    setSkills(prev => prev.filter(s => s.id !== id));
  };
  const updateSkill = async (id, updated) => {
    const { data, error } = await supabase.from('skills').update({ name: updated.name, description: updated.description }).eq('id', id).select();
    if (data) setSkills(prev => prev.map(s => s.id === id ? data[0] : s));
    if (error) console.error("Error updating skill", error);
  };

  // Actions - Courses
  const addCourse = async (c) => {
    const dbObj = { title: c.title, description: c.description, price: c.price, duration: c.duration, schedule: c.schedule, timezone: c.timezone, meeting_platform: c.meetingPlatform, meeting_link: c.meetingLink, banner_image_url: c.bannerImage };
    const { data, error } = await supabase.from('courses').insert([dbObj]).select();
    if (data) setCourses(prev => [...prev, { ...data[0], meetingPlatform: data[0].meeting_platform, meetingLink: data[0].meeting_link, bannerImage: data[0].banner_image_url }]);
    if (error) console.error("Error adding course", error);
  };
  const deleteCourse = async (id) => {
    await supabase.from('courses').delete().eq('id', id);
    setCourses(prev => prev.filter(c => c.id !== id));
  };
  const updateCourse = async (id, updated) => {
    const dbObj = { title: updated.title, description: updated.description, price: updated.price, duration: updated.duration, schedule: updated.schedule, timezone: updated.timezone, meeting_platform: updated.meetingPlatform, meeting_link: updated.meetingLink, banner_image_url: updated.bannerImage };
    const { data, error } = await supabase.from('courses').update(dbObj).eq('id', id).select();
    if (data) setCourses(prev => prev.map(c => c.id === id ? { ...data[0], meetingPlatform: data[0].meeting_platform, meetingLink: data[0].meeting_link, bannerImage: data[0].banner_image_url } : c));
    if (error) console.error("Error updating course", error);
  };

  // Actions - Registrations
  const addRegistration = async (r) => {
    const dbObj = { course_id: r.courseId, course_title: r.courseTitle, first_name: r.firstName, last_name: r.lastName, country: r.country, city: r.city, age: r.age, gender: r.gender, phone: r.phone, email: r.email };
    const { data, error } = await supabase.from('registrations').insert([dbObj]).select();
    if (data) setRegistrations(prev => [{ ...data[0], courseId: data[0].course_id, courseTitle: data[0].course_title, firstName: data[0].first_name, lastName: data[0].last_name }, ...prev]);
    if (error) console.error("Error adding registration", error);
  };
  const deleteRegistration = async (id) => {
    await supabase.from('registrations').delete().eq('id', id);
    setRegistrations(prev => prev.filter(r => r.id !== id));
  };

  // Actions - Novels
  const addNovel = async (n) => {
    const dbObj = { title: n.title, description: n.description, cover_image_url: n.coverImage, pdf_url: n.pdfFile };
    const { data, error } = await supabase.from('novels').insert([dbObj]).select();
    if (data) setNovels(prev => [...prev, { ...data[0], coverImage: data[0].cover_image_url, pdfFile: data[0].pdf_url }]);
    if (error) console.error("Error adding novel", error);
  };
  const deleteNovel = async (id) => {
    await supabase.from('novels').delete().eq('id', id);
    setNovels(prev => prev.filter(n => n.id !== id));
  };
  const updateNovel = async (id, updated) => {
    const dbObj = { title: updated.title, description: updated.description, cover_image_url: updated.coverImage, pdf_url: updated.pdfFile };
    const { data, error } = await supabase.from('novels').update(dbObj).eq('id', id).select();
    if (data) setNovels(prev => prev.map(n => n.id === id ? { ...data[0], coverImage: data[0].cover_image_url, pdfFile: data[0].pdf_url } : n));
    if (error) console.error("Error updating novel", error);
  };

  // Actions - Settings
  const updateSocialLinks = async (links) => {
    await supabase.from('settings').update({ facebook: links.facebook, telegram: links.telegram, whatsapp: links.whatsapp, email: links.email }).eq('id', 1);
    setSocialLinks(links);
  };
  
  const updateProfile = async (newProfile) => {
    await supabase.from('settings').update({ profile_name: newProfile.name, profile_title: newProfile.title, profile_bio: newProfile.bio, profile_image_url: newProfile.image }).eq('id', 1);
    setProfile(newProfile);
  };
  
  const updateCurrency = async (code) => {
    await supabase.from('settings').update({ currency: code }).eq('id', 1);
    setCurrency(code);
  };

  const getCurrencySymbol = () => CURRENCIES.find(c => c.code === currency)?.symbol || 'دج';

  // Supabase Authentication
  useEffect(() => {
    // Check active session on load
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      const rememberMe = localStorage.getItem('radia_remember_me');
      const sessionActive = sessionStorage.getItem('radia_session_active');

      if (session) {
        if (!rememberMe && !sessionActive) {
          // They didn't want to be remembered, and this is a new browser tab/window
          await supabase.auth.signOut();
          setIsAuthenticated(false);
        } else {
          setIsAuthenticated(true);
          sessionStorage.setItem('radia_session_active', 'true');
        }
      } else {
        setIsAuthenticated(false);
      }
    };
    
    checkSession();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY') {
        setIsPasswordRecovery(true);
      }
      
      if (session) {
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = async (email, password, rememberMe) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { success: false, error: error.message };
    
    if (rememberMe) {
      localStorage.setItem('radia_remember_me', 'true');
    } else {
      localStorage.removeItem('radia_remember_me');
    }
    sessionStorage.setItem('radia_session_active', 'true');
    
    return { success: true };
  };

  const logout = async () => {
    await supabase.auth.signOut();
    localStorage.removeItem('radia_remember_me');
    sessionStorage.removeItem('radia_session_active');
    setIsAuthenticated(false);
  };

  const requestPasswordReset = async (email) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    return { success: !error, error: error?.message };
  };

  const verifyOtpAndLogin = async (email, token) => {
    const { error } = await supabase.auth.verifyOtp({ email, token, type: 'recovery' });
    return { success: !error, error: error?.message };
  };

  const updatePassword = async (newPassword) => {
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    return { success: !error, error: error?.message };
  };

  return (
    <AppDataContext.Provider value={{
      skills, addSkill, deleteSkill, updateSkill,
      courses, addCourse, deleteCourse, updateCourse,
      registrations, addRegistration, deleteRegistration,
      novels, addNovel, deleteNovel, updateNovel,
      certificates, addCertificate, deleteCertificate, updateCertificate,
      socialLinks, updateSocialLinks,
      profile, updateProfile,
      currency, updateCurrency, getCurrencySymbol, CURRENCIES,
      pageViews,
      isAuthenticated, login, logout, requestPasswordReset, verifyOtpAndLogin, updatePassword,
      isPasswordRecovery, setIsPasswordRecovery,
      isLoading
    }}>
      {children}
    </AppDataContext.Provider>
  );
};
