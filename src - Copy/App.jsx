import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import { AppDataProvider, AppDataContext } from './context/AppDataContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Skills from './pages/Skills';
import Certificates from './pages/Certificates';
import Courses from './pages/Courses';
import Novels from './pages/Novels';
import ReadNovel from './pages/ReadNovel';
import Contact from './pages/Contact';
import Login from './pages/Login';

// Admin Pages
import DashboardLayout from './pages/Dashboard/DashboardLayout';
import ManageSkills from './pages/Dashboard/ManageSkills';
import ManageCourses from './pages/Dashboard/ManageCourses';
import ManageNovels from './pages/Dashboard/ManageNovels';
import ManageSocials from './pages/Dashboard/ManageSocials';
import Registrations from './pages/Dashboard/Registrations';
import DashboardHome from './pages/Dashboard/DashboardHome';
import ManageCertificates from './pages/Dashboard/ManageCertificates';

// Wrapper for public pages that includes Navbar
const PublicLayout = () => (
  <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
    <Navbar />
    <main style={{ flex: 1 }}>
      <Outlet />
    </main>
    <Footer />
  </div>
);

// Protected Route Wrapper for Admin
const PrivateRoute = () => {
  const { isAuthenticated, isLoading } = React.useContext(AppDataContext);
  
  if (isLoading) return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>جاري التحميل...</div>;
  
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

function App() {
  return (
    <AppDataProvider>
      <Router>
        <Routes>
          {/* Public Routes with Navbar */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/certificates" element={<Certificates />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/novels" element={<Novels />} />
            <Route path="/novel/:id" element={<ReadNovel />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
          </Route>

          {/* Isolated Admin Routes (No public Navbar) */}
          <Route element={<PrivateRoute />}>
            <Route path="/admin" element={<DashboardLayout />}>
              <Route index element={<DashboardHome />} />
              <Route path="skills" element={<ManageSkills />} />
            <Route path="courses" element={<ManageCourses />} />
            <Route path="novels" element={<ManageNovels />} />
            <Route path="registrations" element={<Registrations />} />
            <Route path="socials" element={<ManageSocials />} />
            <Route path="certificates" element={<ManageCertificates />} />
            </Route>
          </Route>
        </Routes>
      </Router>
    </AppDataProvider>
  );
}

export default App;
