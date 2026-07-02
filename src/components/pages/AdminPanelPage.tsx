import React, { useState, useEffect, FormEvent, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, Shield, Users, Calendar, FileText, HelpCircle, Image as ImageIcon, 
  Plus, Edit2, Trash2, Check, X, Search, Sparkles, Filter, TrendingUp, 
  Clock, Award, Activity, Upload, CheckCircle, ChevronRight, UserPlus, FileEdit,
  Save, AlertCircle
} from 'lucide-react';
import { CLINIC_CONTACT, BLOG_DATA, FAQ_DATA, GALLERY_DATA } from '../../data';
import { BlogArticle, FAQItem, GalleryItem, Appointment } from '../../types';

// Matching interfaces from PatientPortalPage.tsx
interface ProgressPhoto {
  label: string;
  url: string;
  date: string;
}

interface PortalAppointment {
  id: string;
  date: string;
  time: string;
  status: string;
  purpose: string;
  doctor: string;
}

interface Patient {
  patientId: string;
  pin: string;
  name: string;
  treatmentType: string;
  treatmentProgress: number;
  caseType: string;
  currentTrayOrPhase: string;
  totalTraysOrDuration: string;
  upcomingAppointment: PortalAppointment;
  upcomingAppointments?: PortalAppointment[];
  progressPhotos: ProgressPhoto[];
  clinicalNotes: string;
  doctorNotes: string[];
}

export default function AdminPanelPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Active admin tab selection
  const [activeTab, setActiveTab] = useState<'overview' | 'patients' | 'bookings' | 'blogs' | 'faqs' | 'gallery'>('overview');

  // --- Dynamic Databases State ---
  const [patients, setPatients] = useState<Patient[]>([]);
  const [generalBookings, setGeneralBookings] = useState<Appointment[]>([]);
  const [blogs, setBlogs] = useState<BlogArticle[]>([]);
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');

  // Selected Item details/edit states
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  
  // Create / Edit modal states
  const [isPatientModalOpen, setIsPatientModalOpen] = useState(false);
  const [isNewPatient, setIsNewPatient] = useState(true);
  const [patientForm, setPatientForm] = useState({
    patientId: '',
    pin: '1234',
    name: '',
    treatmentType: 'Clear Aligners (Invisalign)',
    treatmentProgress: 10,
    caseType: 'Class I Crowding & Minor Rotation',
    currentTrayOrPhase: 'Aligner Tray 1',
    totalTraysOrDuration: '24 Trays',
    clinicalNotes: 'Initial aligner fit and evaluation.',
    upcomingDate: '',
    upcomingTime: '05:00 PM',
    upcomingPurpose: 'First Aligner Fitting & Progress Review',
  });

  // Adding doctor notes & photos
  const [newDoctorNote, setNewDoctorNote] = useState('');
  const [newPhotoLabel, setNewPhotoLabel] = useState('');
  const [newPhotoUrl, setNewPhotoUrl] = useState('');

  // General Booking edit states
  const [selectedBooking, setSelectedBooking] = useState<Appointment | null>(null);
  const [isManualBookingModalOpen, setIsManualBookingModalOpen] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    name: '',
    phone: '',
    email: '',
    treatment: 'Clear Aligners (Invisalign)',
    preferredDate: '',
    preferredTime: '17:30',
    message: '',
    bookingType: 'Appointment' as 'Booking' | 'Reservation' | 'Appointment',
    createdBy: 'Receptionist' as 'Doctor' | 'Compounder' | 'Receptionist',
    status: 'Confirmed' as 'Pending' | 'Confirmed'
  });

  // Blogs form state
  const [isBlogModalOpen, setIsBlogModalOpen] = useState(false);
  const [blogForm, setBlogForm] = useState<Partial<BlogArticle>>({
    id: '',
    title: '',
    summary: '',
    content: '',
    category: 'Tips',
    readTime: '5 min read',
    date: '',
    author: 'Dr. Abdul Jabbar',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600'
  });

  // FAQs form state
  const [isFaqModalOpen, setIsFaqModalOpen] = useState(false);
  const [faqForm, setFaqForm] = useState<Partial<FAQItem>>({
    id: '',
    question: '',
    answer: '',
    category: 'General'
  });

  // Gallery form state
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  const [galleryForm, setGalleryForm] = useState<Partial<GalleryItem>>({
    id: '',
    title: '',
    category: 'clinic',
    image: '',
    description: ''
  });

  // Load everything from localStorage or fallbacks
  useEffect(() => {
    // 1. Patients
    const savedPatients = localStorage.getItem('dr_jabbar_patients_db');
    if (savedPatients) {
      try {
        setPatients(JSON.parse(savedPatients));
      } catch (e) {
        console.error(e);
      }
    }

    // 2. Bookings
    const savedBookings = localStorage.getItem('dr_jabbar_bookings');
    if (savedBookings) {
      try {
        setGeneralBookings(JSON.parse(savedBookings));
      } catch (e) {
        console.error(e);
      }
    }

    // 3. Blogs
    const savedBlogs = localStorage.getItem('dr_jabbar_blog_data');
    if (savedBlogs) {
      try {
        setBlogs(JSON.parse(savedBlogs));
      } catch (e) {
        setBlogs(BLOG_DATA);
        localStorage.setItem('dr_jabbar_blog_data', JSON.stringify(BLOG_DATA));
      }
    } else {
      setBlogs(BLOG_DATA);
      localStorage.setItem('dr_jabbar_blog_data', JSON.stringify(BLOG_DATA));
    }

    // 4. FAQs
    const savedFaqs = localStorage.getItem('dr_jabbar_faq_data');
    if (savedFaqs) {
      try {
        setFaqs(JSON.parse(savedFaqs));
      } catch (e) {
        setFaqs(FAQ_DATA);
        localStorage.setItem('dr_jabbar_faq_data', JSON.stringify(FAQ_DATA));
      }
    } else {
      setFaqs(FAQ_DATA);
      localStorage.setItem('dr_jabbar_faq_data', JSON.stringify(FAQ_DATA));
    }

    // 5. Gallery
    const savedGallery = localStorage.getItem('dr_jabbar_gallery_data');
    if (savedGallery) {
      try {
        setGallery(JSON.parse(savedGallery));
      } catch (e) {
        setGallery(GALLERY_DATA);
        localStorage.setItem('dr_jabbar_gallery_data', JSON.stringify(GALLERY_DATA));
      }
    } else {
      setGallery(GALLERY_DATA);
      localStorage.setItem('dr_jabbar_gallery_data', JSON.stringify(GALLERY_DATA));
    }

    // Check existing authentication session
    const adminSession = sessionStorage.getItem('dr_jabbar_admin_authenticated');
    if (adminSession === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  // Sync state functions with local storage
  const syncPatients = (updatedList: Patient[]) => {
    setPatients(updatedList);
    localStorage.setItem('dr_jabbar_patients_db', JSON.stringify(updatedList));
  };

  const syncBookings = (updatedList: Appointment[]) => {
    setGeneralBookings(updatedList);
    localStorage.setItem('dr_jabbar_bookings', JSON.stringify(updatedList));
  };

  const syncBlogs = (updatedList: BlogArticle[]) => {
    setBlogs(updatedList);
    localStorage.setItem('dr_jabbar_blog_data', JSON.stringify(updatedList));
  };

  const syncFaqs = (updatedList: FAQItem[]) => {
    setFaqs(updatedList);
    localStorage.setItem('dr_jabbar_faq_data', JSON.stringify(updatedList));
  };

  const syncGallery = (updatedList: GalleryItem[]) => {
    setGallery(updatedList);
    localStorage.setItem('dr_jabbar_gallery_data', JSON.stringify(updatedList));
  };

  // Login verification
  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setLoginError('');

    // Default simple developer/admin password
    if (adminPassword === 'admin' || adminPassword === 'admin123' || adminPassword === '1234') {
      setIsAuthenticated(true);
      sessionStorage.setItem('dr_jabbar_admin_authenticated', 'true');
    } else {
      setLoginError('Incorrect Administrator Password. Please use "admin" to log in.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('dr_jabbar_admin_authenticated');
  };

  // --- Patients Logic ---
  const openNewPatientModal = () => {
    setIsNewPatient(true);
    setPatientForm({
      patientId: `P-${1000 + patients.length + 1}`,
      pin: '1234',
      name: '',
      treatmentType: 'Clear Aligners (Invisalign)',
      treatmentProgress: 10,
      caseType: 'Class I Crowding & Minor Rotation',
      currentTrayOrPhase: 'Aligner Tray 1',
      totalTraysOrDuration: '24 Trays',
      clinicalNotes: 'Initial aligner fit and assessment.',
      upcomingDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      upcomingTime: '05:00 PM',
      upcomingPurpose: 'First Aligner Fitting & Progress Review',
    });
    setIsPatientModalOpen(true);
  };

  const openEditPatientModal = (patient: Patient) => {
    setIsNewPatient(false);
    const dateFormatted = patient.upcomingAppointment?.date 
      ? new Date(patient.upcomingAppointment.date).toISOString().split('T')[0]
      : '';
    setPatientForm({
      patientId: patient.patientId,
      pin: patient.pin,
      name: patient.name,
      treatmentType: patient.treatmentType,
      treatmentProgress: patient.treatmentProgress,
      caseType: patient.caseType,
      currentTrayOrPhase: patient.currentTrayOrPhase,
      totalTraysOrDuration: patient.totalTraysOrDuration,
      clinicalNotes: patient.clinicalNotes,
      upcomingDate: dateFormatted,
      upcomingTime: patient.upcomingAppointment?.time || '05:00 PM',
      upcomingPurpose: patient.upcomingAppointment?.purpose || 'Routine Alignment Audit',
    });
    setIsPatientModalOpen(true);
  };

  const handlePatientSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!patientForm.name.trim() || !patientForm.pin.trim()) return;

    const formattedDate = patientForm.upcomingDate
      ? new Date(patientForm.upcomingDate).toLocaleDateString('en-US', {
          year: 'numeric', month: 'long', day: 'numeric'
        })
      : 'TBD';

    const upcomingApt: PortalAppointment = {
      id: 'apt-' + Math.random().toString(36).substring(2, 9),
      date: formattedDate,
      time: patientForm.upcomingTime,
      status: 'Confirmed',
      purpose: patientForm.upcomingPurpose,
      doctor: 'Dr. Abdul Jabbar'
    };

    if (isNewPatient) {
      const newRecord: Patient = {
        patientId: patientForm.patientId,
        pin: patientForm.pin,
        name: patientForm.name,
        treatmentType: patientForm.treatmentType,
        treatmentProgress: Number(patientForm.treatmentProgress),
        caseType: patientForm.caseType,
        currentTrayOrPhase: patientForm.currentTrayOrPhase,
        totalTraysOrDuration: patientForm.totalTraysOrDuration,
        upcomingAppointment: upcomingApt,
        upcomingAppointments: [upcomingApt],
        progressPhotos: [
          {
            label: 'Initial Setup (Month 0)',
            url: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600',
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
          }
        ],
        clinicalNotes: patientForm.clinicalNotes,
        doctorNotes: [
          'Brush twice daily with fluoridated toothpaste to establish solid gum health.',
          'Avoid sugary sodas and hard items that challenge orthodontic attachment surfaces.'
        ]
      };
      const updated = [...patients, newRecord];
      syncPatients(updated);
    } else {
      const updated = patients.map(p => {
        if (p.patientId === patientForm.patientId) {
          return {
            ...p,
            pin: patientForm.pin,
            name: patientForm.name,
            treatmentType: patientForm.treatmentType,
            treatmentProgress: Number(patientForm.treatmentProgress),
            caseType: patientForm.caseType,
            currentTrayOrPhase: patientForm.currentTrayOrPhase,
            totalTraysOrDuration: patientForm.totalTraysOrDuration,
            clinicalNotes: patientForm.clinicalNotes,
            upcomingAppointment: upcomingApt,
            upcomingAppointments: p.upcomingAppointments?.map((apt, index) => 
              index === 0 ? upcomingApt : apt
            ) || [upcomingApt]
          };
        }
        return p;
      });
      syncPatients(updated);
      
      // Update selected patient state
      const refreshedSelected = updated.find(p => p.patientId === patientForm.patientId);
      if (refreshedSelected) setSelectedPatient(refreshedSelected);
    }

    setIsPatientModalOpen(false);
  };

  const handleDeletePatient = (patientId: string) => {
    if (confirm(`Are you absolutely sure you want to remove patient record ${patientId}?`)) {
      const updated = patients.filter(p => p.patientId !== patientId);
      syncPatients(updated);
      if (selectedPatient?.patientId === patientId) {
        setSelectedPatient(null);
      }
    }
  };

  // Add notes / Photos to selected patient
  const handleAddDoctorNote = () => {
    if (!selectedPatient || !newDoctorNote.trim()) return;
    const updated = {
      ...selectedPatient,
      doctorNotes: [...selectedPatient.doctorNotes, newDoctorNote.trim()]
    };
    updateSelectedPatientInDb(updated);
    setNewDoctorNote('');
  };

  const handleAddProgressPhoto = () => {
    if (!selectedPatient || !newPhotoUrl.trim() || !newPhotoLabel.trim()) return;
    const newPhoto: ProgressPhoto = {
      label: newPhotoLabel.trim(),
      url: newPhotoUrl.trim(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    const updated = {
      ...selectedPatient,
      progressPhotos: [...selectedPatient.progressPhotos, newPhoto]
    };
    updateSelectedPatientInDb(updated);
    setNewPhotoLabel('');
    setNewPhotoUrl('');
  };

  const updateSelectedPatientInDb = (updated: Patient) => {
    setSelectedPatient(updated);
    const list = patients.map(p => p.patientId === updated.patientId ? updated : p);
    syncPatients(list);
  };

  // --- General Bookings Logic ---
  const handleStatusChange = (bookingId: string, newStatus: 'Pending' | 'Confirmed') => {
    const updated = generalBookings.map(b => b.id === bookingId ? { ...b, status: newStatus } : b);
    syncBookings(updated);
  };

  const handleDeleteBooking = (bookingId: string) => {
    if (confirm('Delete this booking record permanently?')) {
      const updated = generalBookings.filter(b => b.id !== bookingId);
      syncBookings(updated);
    }
  };

  const handleManualBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newBooking: Appointment = {
      id: 'APT-' + Math.floor(100000 + Math.random() * 900000),
      name: bookingForm.name,
      phone: bookingForm.phone,
      email: bookingForm.email || 'walkin@gmail.com',
      treatment: bookingForm.treatment,
      preferredDate: bookingForm.preferredDate || new Date().toISOString().split('T')[0],
      preferredTime: bookingForm.preferredTime,
      message: bookingForm.message,
      bookingType: bookingForm.bookingType,
      createdBy: bookingForm.createdBy,
      status: bookingForm.status,
      createdAt: new Date().toLocaleDateString('en-US')
    };
    syncBookings([newBooking, ...generalBookings]);
    setIsManualBookingModalOpen(false);
    // Reset form
    setBookingForm({
      name: '',
      phone: '',
      email: '',
      treatment: 'Clear Aligners (Invisalign)',
      preferredDate: '',
      preferredTime: '17:30',
      message: '',
      bookingType: 'Appointment',
      createdBy: 'Receptionist',
      status: 'Confirmed'
    });
  };

  // --- Rescheduling Portal Appointments Logic ---
  const handleApproveReschedule = (patientId: string, appointmentId: string) => {
    const updated = patients.map(p => {
      if (p.patientId === patientId) {
        const list = p.upcomingAppointments || [p.upcomingAppointment];
        const updatedAppointments = list.map(apt => {
          if (apt.id === appointmentId) {
            return { ...apt, status: 'Confirmed' };
          }
          return apt;
        });
        const primary = updatedAppointments.find(apt => apt.id === appointmentId) || p.upcomingAppointment;
        return {
          ...p,
          upcomingAppointment: { ...primary, status: 'Confirmed' },
          upcomingAppointments: updatedAppointments
        };
      }
      return p;
    });
    syncPatients(updated);
    if (selectedPatient?.patientId === patientId) {
      const updatedSel = updated.find(p => p.patientId === patientId);
      if (updatedSel) setSelectedPatient(updatedSel);
    }
  };

  // --- Blogs Content Management Logic ---
  const openNewBlogModal = () => {
    setBlogForm({
      id: 'blog-' + Math.floor(1000 + Math.random() * 9000),
      title: '',
      summary: '',
      content: '',
      category: 'Tips',
      readTime: '4 min read',
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      author: 'Dr. Abdul Jabbar',
      image: 'https://images.unsplash.com/photo-1512223792601-592a9809eed4?auto=format&fit=crop&q=80&w=600'
    });
    setIsBlogModalOpen(true);
  };

  const openEditBlogModal = (blog: BlogArticle) => {
    setBlogForm(blog);
    setIsBlogModalOpen(true);
  };

  const handleBlogSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!blogForm.title || !blogForm.content) return;

    const exists = blogs.some(b => b.id === blogForm.id);
    let updatedList: BlogArticle[] = [];
    if (exists) {
      updatedList = blogs.map(b => b.id === blogForm.id ? (blogForm as BlogArticle) : b);
    } else {
      updatedList = [blogForm as BlogArticle, ...blogs];
    }

    syncBlogs(updatedList);
    setIsBlogModalOpen(false);
  };

  const handleDeleteBlog = (blogId: string) => {
    if (confirm('Are you sure you want to delete this blog article?')) {
      const updated = blogs.filter(b => b.id !== blogId);
      syncBlogs(updated);
    }
  };

  // --- FAQs Logic ---
  const openNewFaqModal = () => {
    setFaqForm({
      id: 'faq-' + Math.floor(100 + Math.random() * 900),
      question: '',
      answer: '',
      category: 'General'
    });
    setIsFaqModalOpen(true);
  };

  const openEditFaqModal = (faq: FAQItem) => {
    setFaqForm(faq);
    setIsFaqModalOpen(true);
  };

  const handleFaqSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!faqForm.question || !faqForm.answer) return;

    const exists = faqs.some(f => f.id === faqForm.id);
    let updatedList: FAQItem[] = [];
    if (exists) {
      updatedList = faqs.map(f => f.id === faqForm.id ? (faqForm as FAQItem) : f);
    } else {
      updatedList = [...faqs, faqForm as FAQItem];
    }

    syncFaqs(updatedList);
    setIsFaqModalOpen(false);
  };

  const handleDeleteFaq = (faqId: string) => {
    if (confirm('Delete this FAQ entry?')) {
      const updated = faqs.filter(f => f.id !== faqId);
      syncFaqs(updated);
    }
  };

  // --- Gallery Logic ---
  const openNewGalleryModal = () => {
    setGalleryForm({
      id: 'g-' + Math.floor(100 + Math.random() * 900),
      title: '',
      category: 'clinic',
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600',
      description: ''
    });
    setIsGalleryModalOpen(true);
  };

  const openEditGalleryModal = (item: GalleryItem) => {
    setGalleryForm(item);
    setIsGalleryModalOpen(true);
  };

  const handleGallerySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!galleryForm.title || !galleryForm.image) return;

    const exists = gallery.some(g => g.id === galleryForm.id);
    let updatedList: GalleryItem[] = [];
    if (exists) {
      updatedList = gallery.map(g => g.id === galleryForm.id ? (galleryForm as GalleryItem) : g);
    } else {
      updatedList = [...gallery, galleryForm as GalleryItem];
    }

    syncGallery(updatedList);
    setIsGalleryModalOpen(false);
  };

  const handleDeleteGallery = (itemId: string) => {
    if (confirm('Are you sure you want to remove this image from the gallery?')) {
      const updated = gallery.filter(g => g.id !== itemId);
      syncGallery(updated);
    }
  };

  // Helper for stats counts
  const alignersCount = patients.filter(p => p.treatmentType.toLowerCase().includes('aligner')).length;
  const bracesCount = patients.filter(p => p.treatmentType.toLowerCase().includes('brace') || p.treatmentType.toLowerCase().includes('wire')).length;
  const pendingGeneralCount = generalBookings.filter(b => b.status === 'Pending').length;
  
  // Rescheduling portal requests count
  const portalRequests = patients.filter(p => 
    p.upcomingAppointments?.some(apt => apt.status === 'Rescheduling Requested') ||
    p.upcomingAppointment?.status === 'Rescheduling Requested'
  );

  // Return non-authenticated UI
  if (!isAuthenticated) {
    return (
      <div className="py-24 bg-slate-50 dark:bg-slate-950 min-h-screen flex items-center justify-center px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 sm:p-10 rounded-3xl shadow-2xl max-w-md w-full space-y-6"
        >
          <div className="text-center space-y-2">
            <div className="inline-flex p-4 bg-[#0F4C81]/10 text-[#0F4C81] dark:text-[#1DA1F2] rounded-2xl mb-2">
              <Shield className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-display font-black text-slate-900 dark:text-white uppercase tracking-tight">
              Clinic Admin Gate
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-sans max-w-xs mx-auto leading-relaxed">
              Assalam-o-Alaikum, Dr. Sahib! Access the management terminal to update patient metrics, review bookings and edit blogs.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-wider">
                Administrator Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="Enter passcode (e.g. admin)"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="w-full p-3.5 pl-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-semibold focus:outline-none focus:border-[#0F4C81] dark:text-white transition-colors"
                  required
                />
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {loginError && (
              <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-[11px] leading-relaxed flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full p-4 rounded-2xl bg-[#0F4C81] hover:bg-[#1DA1F2] text-white text-xs font-black uppercase tracking-wider transition-colors shadow-lg cursor-pointer"
            >
              Authenticate & Enter
            </button>
          </form>

          <div className="pt-2 text-center">
            <span className="text-[10px] text-slate-400 bg-slate-100 dark:bg-slate-800/60 px-3 py-1.5 rounded-full font-bold">
              🔑 Quick access code: <span className="text-emerald-500">admin</span>
            </span>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-slate-50 dark:bg-slate-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Admin Page Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 rounded-3xl shadow-sm">
          <div className="space-y-1">
            <span className="text-[10px] bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider inline-block">
              Clinic Controller Panel
            </span>
            <h1 className="text-xl sm:text-2xl font-display font-black text-slate-900 dark:text-white uppercase tracking-tight flex items-center gap-2">
              <Shield className="w-6 h-6 text-[#1DA1F2]" />
              <span>Dr. Abdul Jabbar's Desk</span>
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Update orthodontics metrics, schedule patient visits, and manage live website directory assets.
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-slate-100 hover:bg-red-500/10 hover:text-red-500 dark:bg-slate-800 dark:hover:bg-red-500/20 text-xs font-bold text-slate-600 dark:text-slate-300 rounded-xl transition-all cursor-pointer"
          >
            Lock Controller
          </button>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap gap-2 pb-1 overflow-x-auto border-b border-slate-200 dark:border-slate-800">
          {[
            { id: 'overview', name: 'Overview Stats', icon: TrendingUp },
            { id: 'patients', name: 'Patient Portals', icon: Users, badge: patients.length },
            { id: 'bookings', name: 'Clinic Bookings', icon: Calendar, badge: pendingGeneralCount ? pendingGeneralCount : undefined },
            { id: 'blogs', name: 'Web Articles', icon: FileText, badge: blogs.length },
            { id: 'faqs', name: 'Website FAQs', icon: HelpCircle, badge: faqs.length },
            { id: 'gallery', name: 'Photo Gallery', icon: ImageIcon, badge: gallery.length },
          ].map(t => (
            <button
              key={t.id}
              onClick={() => {
                setActiveTab(t.id as any);
                setSearchTerm('');
              }}
              className={`flex items-center gap-2 px-4 py-3 text-xs font-extrabold rounded-2xl transition-all cursor-pointer whitespace-nowrap ${
                activeTab === t.id
                  ? 'bg-[#0F4C81] text-white shadow-md'
                  : 'bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <t.icon className="w-4 h-4 shrink-0" />
              <span>{t.name}</span>
              {t.badge !== undefined && (
                <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-md ${
                  activeTab === t.id ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'
                }`}>
                  {t.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* --- TAB CONTENT AREA --- */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            
            {/* 1. OVERVIEW STATS TAB */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Stats row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 p-5 rounded-3xl shadow-sm flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block">Registered Portals</span>
                      <span className="text-2xl font-black text-slate-900 dark:text-white">{patients.length}</span>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 block">Active treatment profiles</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-blue-500/10 text-blue-500">
                      <Users className="w-6 h-6" />
                    </div>
                  </div>

                  <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 p-5 rounded-3xl shadow-sm flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block">Clear Aligners Cases</span>
                      <span className="text-2xl font-black text-emerald-500">{alignersCount}</span>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 block">Invisalign & Premium brands</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-emerald-500/10 text-emerald-500">
                      <Sparkles className="w-6 h-6" />
                    </div>
                  </div>

                  <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 p-5 rounded-3xl shadow-sm flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block">Braces & Wire Cases</span>
                      <span className="text-2xl font-black text-[#1DA1F2]">{bracesCount}</span>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 block">Ceramic & metal brackets</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-sky-500/10 text-sky-500">
                      <Award className="w-6 h-6" />
                    </div>
                  </div>

                  <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 p-5 rounded-3xl shadow-sm flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block">Pending Bookings</span>
                      <span className="text-2xl font-black text-amber-500">{generalBookings.filter(b => b.status === 'Pending').length}</span>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 block">General form submissions</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-amber-500/10 text-amber-500">
                      <Calendar className="w-6 h-6" />
                    </div>
                  </div>
                </div>

                {/* Main section: Rescheduling Alerts + Action logs */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Left Column: Urgent Alerts (Rescheduling requests from Patient Portal) */}
                  <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 p-6 rounded-3xl space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-amber-500 animate-pulse" />
                        <span>Portal Rescheduling Alerts</span>
                      </h2>
                      <span className="text-[9px] bg-amber-500/10 text-amber-600 dark:text-amber-400 font-extrabold px-2 py-0.5 rounded uppercase">
                        Requires Approval
                      </span>
                    </div>

                    <div className="space-y-3">
                      {portalRequests.length === 0 ? (
                        <div className="py-12 text-center text-xs text-slate-400 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
                          No pending patient reschedule requests in system. Everything matches timings!
                        </div>
                      ) : (
                        portalRequests.map(p => {
                          const list = p.upcomingAppointments || [p.upcomingAppointment];
                          const requested = list.filter(apt => apt.status === 'Rescheduling Requested');
                          return requested.map(apt => (
                            <div 
                              key={apt.id}
                              className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-semibold text-slate-700 dark:text-slate-300"
                            >
                              <div className="space-y-1">
                                <span className="font-extrabold text-slate-900 dark:text-white">{p.name} <span className="text-[10px] text-slate-400 font-normal">({p.patientId})</span></span>
                                <div className="text-[11px] text-slate-500 font-normal">
                                  <span>Requested: <strong className="text-amber-600">{apt.date}</strong> at <strong className="text-amber-600">{apt.time}</strong></span>
                                  <span className="block italic text-[10px] mt-0.5">Purpose: "{apt.purpose}"</span>
                                </div>
                              </div>
                              <div className="flex gap-1.5 shrink-0">
                                <button
                                  onClick={() => handleApproveReschedule(p.patientId, apt.id)}
                                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[10px] rounded-lg transition-colors cursor-pointer"
                                >
                                  Confirm Slot
                                </button>
                              </div>
                            </div>
                          ));
                        })
                      )}
                    </div>
                  </div>

                  {/* Right Column: Mini Guidelines list */}
                  <div className="bg-[#0F4C81] text-white p-6 rounded-3xl relative overflow-hidden flex flex-col justify-between">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#1DA1F2]/10 rounded-full blur-xl pointer-events-none" />
                    <div className="space-y-4">
                      <h3 className="font-display font-bold text-base uppercase tracking-tight flex items-center gap-2">
                        <Activity className="w-5 h-5 text-[#00C9A7]" />
                        <span>Dr. Sahib's Assistant</span>
                      </h3>
                      <p className="text-[11px] text-slate-200 leading-relaxed font-sans">
                        Any updates you make to patient indices, alignment metrics, clinical comments, or custom tips will instantly reflect on their dashboard once they enter their Patient ID and PIN.
                      </p>
                      <div className="space-y-2 text-[10px] font-semibold text-slate-200">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-[#00C9A7] shrink-0" />
                          <span>Assign unique Patient IDs (P-100X)</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-[#00C9A7] shrink-0" />
                          <span>Change statuses to "Confirmed" to clear alerts</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-[#00C9A7] shrink-0" />
                          <span>Publish clinical results or equipment tours</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-white/10 mt-6 flex justify-between items-center text-[10px] font-bold text-[#00C9A7]">
                      <span>SYSTEM OPERATING ON LOCAL CACHE</span>
                      <span className="animate-pulse">● READY</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. PATIENTS PORTALS MANAGEMENT TAB */}
            {activeTab === 'patients' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Left Side: Patient records search and directory list */}
                <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 p-5 rounded-3xl space-y-4 flex flex-col">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xs font-black uppercase tracking-wider text-slate-400">
                      Portals Directory
                    </h2>
                    <button
                      onClick={openNewPatientModal}
                      className="p-1.5 bg-[#0F4C81] hover:bg-[#1DA1F2] text-white rounded-lg transition-colors flex items-center gap-1 text-[10px] font-bold uppercase cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Register Patient</span>
                    </button>
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search patient name or ID..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full p-2.5 pl-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-semibold focus:outline-none focus:border-[#0F4C81] dark:text-white"
                    />
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  </div>

                  <div className="space-y-1.5 overflow-y-auto max-h-[500px] flex-1 pr-1">
                    {patients
                      .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.patientId.toLowerCase().includes(searchTerm.toLowerCase()))
                      .map(p => (
                        <button
                          key={p.patientId}
                          onClick={() => {
                            setSelectedPatient(p);
                            setNewDoctorNote('');
                            setNewPhotoLabel('');
                            setNewPhotoUrl('');
                          }}
                          className={`w-full p-3.5 rounded-2xl text-left border flex items-center justify-between transition-all cursor-pointer ${
                            selectedPatient?.patientId === p.patientId
                              ? 'bg-[#0F4C81]/10 border-[#0F4C81]/30 dark:bg-[#1DA1F2]/10 dark:border-[#1DA1F2]/30 text-slate-900 dark:text-white'
                              : 'bg-white dark:bg-slate-950 border-slate-100 dark:border-slate-800/80 hover:bg-slate-50 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          <div className="space-y-0.5">
                            <span className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest block">{p.patientId} &bull; PIN: {p.pin}</span>
                            <span className="text-xs font-extrabold block">{p.name}</span>
                            <span className="text-[10px] text-[#00C9A7] font-bold block">{p.treatmentType}</span>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="text-xs font-black block text-[#1DA1F2]">{p.treatmentProgress}%</span>
                            <span className="text-[8px] bg-slate-100 dark:bg-slate-800 text-slate-500 px-1 py-0.5 rounded font-black block mt-1 uppercase">
                              {p.currentTrayOrPhase.split(' ').slice(0, 2).join(' ')}
                            </span>
                          </div>
                        </button>
                      ))}
                  </div>
                </div>

                {/* Right Side: Detailed View of Selected Patient */}
                <div className="lg:col-span-8">
                  {selectedPatient ? (
                    <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 p-6 sm:p-8 rounded-3xl space-y-6">
                      
                      {/* Patient profile snapshot */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800/80">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-500 px-2.5 py-1 rounded-md font-bold uppercase tracking-wider">
                              ID: {selectedPatient.patientId}
                            </span>
                            <span className="text-xs bg-emerald-500/10 text-emerald-600 px-2.5 py-1 rounded-md font-bold">
                              PIN: {selectedPatient.pin}
                            </span>
                          </div>
                          <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white uppercase">
                            {selectedPatient.name}
                          </h2>
                          <p className="text-xs text-slate-400 font-sans leading-relaxed">
                            Case Type: <span className="text-slate-600 dark:text-slate-300 font-bold">{selectedPatient.caseType}</span>
                          </p>
                        </div>

                        <div className="flex gap-2 shrink-0">
                          <button
                            onClick={() => openEditPatientModal(selectedPatient)}
                            className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-white rounded-xl transition-colors flex items-center gap-1 text-[11px] font-extrabold cursor-pointer"
                          >
                            <FileEdit className="w-3.5 h-3.5" />
                            <span>Edit Index</span>
                          </button>
                          <button
                            onClick={() => handleDeletePatient(selectedPatient.patientId)}
                            className="p-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-xl transition-colors cursor-pointer"
                            title="Delete patient"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Diagnostic Alignment indices info cards */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/60 text-xs space-y-1">
                          <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider block">Aligner Treatment Type</span>
                          <span className="font-extrabold text-slate-800 dark:text-white block leading-snug">{selectedPatient.treatmentType}</span>
                        </div>
                        <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/60 text-xs space-y-1">
                          <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider block">Current Phase & Step</span>
                          <span className="font-extrabold text-[#00C9A7] block">{selectedPatient.currentTrayOrPhase}</span>
                          <span className="text-[9px] text-slate-400 block font-sans">Total limit: {selectedPatient.totalTraysOrDuration}</span>
                        </div>
                        <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/60 text-xs space-y-1">
                          <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider block">Aligner Progress Progress</span>
                          <span className="text-base font-black text-[#1DA1F2] block">{selectedPatient.treatmentProgress}%</span>
                          <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-[#1DA1F2] h-full" style={{ width: `${selectedPatient.treatmentProgress}%` }} />
                          </div>
                        </div>
                      </div>

                      {/* Clinical Internal Diagnostic Notes */}
                      <div className="space-y-2 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 p-5 rounded-2xl">
                        <h4 className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                          Clinical & Diagnostic Notes (Internal Team)
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans font-medium">
                          {selectedPatient.clinicalNotes || 'No clinical notes recorded yet.'}
                        </p>
                      </div>

                      {/* Doctor Notes & Tips manager (User visible) */}
                      <div className="space-y-4">
                        <h4 className="text-xs font-black uppercase tracking-tight text-slate-900 dark:text-white">
                          Doctor Notes & Guidance (Visible to Patient)
                        </h4>
                        <div className="space-y-2">
                          {selectedPatient.doctorNotes?.map((note, index) => (
                            <div 
                              key={index} 
                              className="p-3 bg-white dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 flex justify-between items-start gap-3"
                            >
                              <div className="flex gap-2">
                                <span className="text-[#00C9A7] shrink-0 font-bold">0{index + 1}.</span>
                                <p className="font-sans font-medium leading-relaxed">{note}</p>
                              </div>
                              <button
                                onClick={() => {
                                  const updatedNotes = selectedPatient.doctorNotes.filter((_, idx) => idx !== index);
                                  updateSelectedPatientInDb({ ...selectedPatient, doctorNotes: updatedNotes });
                                }}
                                className="text-slate-300 hover:text-red-500 transition-colors shrink-0 p-0.5"
                                title="Remove note"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>

                        {/* Note Adder Input */}
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Add new clinical guidance bullet for patient..."
                            value={newDoctorNote}
                            onChange={(e) => setNewDoctorNote(e.target.value)}
                            className="flex-1 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-semibold focus:outline-none focus:border-[#0F4C81] dark:text-white"
                          />
                          <button
                            onClick={handleAddDoctorNote}
                            className="px-4 py-3 bg-[#00C9A7] hover:bg-emerald-600 text-white font-extrabold text-xs rounded-xl transition-colors cursor-pointer"
                          >
                            Add Note
                          </button>
                        </div>
                      </div>

                      {/* Progress Photos Uploader / Tracker */}
                      <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-850">
                        <h4 className="text-xs font-black uppercase tracking-tight text-slate-900 dark:text-white">
                          Treatment Progress Photos
                        </h4>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {selectedPatient.progressPhotos?.map((photo, i) => (
                            <div key={i} className="relative rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 group h-32">
                              <img
                                src={photo.url}
                                alt={photo.label}
                                className="w-full h-full object-cover"
                                referrerPolicy="referrer"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-2.5 flex flex-col justify-end">
                                <span className="text-[9px] font-black uppercase tracking-wider text-[#00C9A7] block">{photo.label}</span>
                                <span className="text-[8px] text-slate-300 block">{photo.date}</span>
                              </div>
                              <button
                                onClick={() => {
                                  const updatedPhotos = selectedPatient.progressPhotos.filter((_, idx) => idx !== i);
                                  updateSelectedPatientInDb({ ...selectedPatient, progressPhotos: updatedPhotos });
                                }}
                                className="absolute top-1.5 right-1.5 p-1 bg-black/60 hover:bg-red-600 rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                                title="Remove photo"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>

                        {/* Add Progress Photo inputs */}
                        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 space-y-3">
                          <span className="text-[10px] font-black text-slate-400 block uppercase tracking-wider">Add Patient Progress Photo</span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <input
                              type="text"
                              placeholder="Photo Label (e.g. Month 9 Alignment)"
                              value={newPhotoLabel}
                              onChange={(e) => setNewPhotoLabel(e.target.value)}
                              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold focus:outline-none focus:border-[#0F4C81]"
                            />
                            <input
                              type="text"
                              placeholder="Image URL (Unsplash/Imgur)"
                              value={newPhotoUrl}
                              onChange={(e) => setNewPhotoUrl(e.target.value)}
                              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold focus:outline-none focus:border-[#0F4C81]"
                            />
                          </div>
                          <div className="flex justify-end">
                            <button
                              onClick={handleAddProgressPhoto}
                              className="px-4 py-2 bg-[#0F4C81] hover:bg-[#1DA1F2] text-white text-[10px] font-black uppercase rounded-lg transition-colors cursor-pointer"
                            >
                              Add Progress Photo
                            </button>
                          </div>
                        </div>
                      </div>

                    </div>
                  ) : (
                    <div className="py-24 text-center text-slate-400 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-3xl shadow-sm">
                      <Users className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
                      <h3 className="font-display font-bold text-sm text-slate-700 dark:text-white uppercase mb-1">No Patient Selected</h3>
                      <p className="text-xs text-slate-400 max-w-xs mx-auto">
                        Please choose an orthodontic patient profile from the directory on the left to adjust, verify parameters or view history.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 3. CLINIC BOOKINGS TAB */}
            {activeTab === 'bookings' && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 p-6 sm:p-8 rounded-3xl space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h2 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight">
                      General Clinic Bookings Database
                    </h2>
                    <p className="text-xs text-slate-400">
                      These are the direct appointment and assessment bookings made by public visitors using the main forms.
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setIsManualBookingModalOpen(true);
                      }}
                      className="px-3.5 py-2 bg-[#0F4C81] hover:bg-[#1DA1F2] text-white text-xs font-black uppercase rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shadow-md"
                    >
                      <Plus className="w-4 h-4" />
                      <span>+ Add Clinical Booking</span>
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  {generalBookings.length === 0 ? (
                    <div className="py-16 text-center text-xs text-slate-400 border border-dashed border-slate-200 dark:border-slate-850 rounded-2xl">
                      No general bookings submitted on the website yet. Check again later!
                    </div>
                  ) : (
                    <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300 font-semibold border-collapse">
                      <thead>
                        <tr className="border-b border-slate-100 dark:border-slate-800 text-[10px] uppercase text-slate-400 tracking-wider">
                          <th className="py-3 px-4">Patient details</th>
                          <th className="py-3 px-4">Treatment</th>
                          <th className="py-3 px-4">Slot Scheduled</th>
                          <th className="py-3 px-4">Submitted At</th>
                          <th className="py-3 px-4">Booking Status</th>
                          <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {generalBookings.map((b) => (
                          <tr key={b.id} className="border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-500/5">
                            <td className="py-4 px-4 space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-black text-slate-900 dark:text-white block">{b.name}</span>
                                {b.bookingType && (
                                  <span className={`px-1.5 py-0.5 rounded text-[8px] font-black uppercase ${
                                    b.bookingType === 'Appointment'
                                      ? 'bg-sky-500/10 text-sky-600'
                                      : b.bookingType === 'Reservation'
                                      ? 'bg-amber-500/10 text-amber-600'
                                      : 'bg-indigo-500/10 text-indigo-600'
                                  }`}>
                                    {b.bookingType}
                                  </span>
                                )}
                              </div>
                              <span className="text-[10px] text-slate-400 block">{b.phone} &bull; {b.email}</span>
                              {b.createdBy && (
                                <span className="text-[9px] text-slate-400 dark:text-slate-500 block font-normal">
                                  Entered by: <strong className="text-slate-600 dark:text-slate-400">{b.createdBy}</strong>
                                </span>
                              )}
                              {b.message && (
                                <span className="block italic text-[10px] text-slate-400 dark:text-slate-500 font-normal mt-1 leading-snug">
                                  "{b.message}"
                                </span>
                              )}
                            </td>
                            <td className="py-4 px-4 font-bold text-emerald-500">
                              {b.treatment}
                            </td>
                            <td className="py-4 px-4 space-y-0.5">
                              <span className="text-slate-800 dark:text-slate-200 block font-black">{b.preferredDate}</span>
                              <span className="text-[10px] text-slate-400 block font-normal flex items-center gap-1">
                                <Clock className="w-3 h-3 text-slate-400" />
                                <span>{b.preferredTime}</span>
                              </span>
                            </td>
                            <td className="py-4 px-4 text-slate-400 font-normal">
                              {b.createdAt}
                            </td>
                            <td className="py-4 px-4">
                              <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-black uppercase ${
                                b.status === 'Confirmed'
                                  ? 'bg-emerald-500/10 text-emerald-600'
                                  : 'bg-amber-500/10 text-amber-600'
                              }`}>
                                {b.status}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-right">
                              <div className="flex justify-end gap-1.5">
                                {b.status === 'Pending' && (
                                  <button
                                    onClick={() => handleStatusChange(b.id, 'Confirmed')}
                                    className="p-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-all cursor-pointer"
                                    title="Confirm"
                                  >
                                    <Check className="w-3.5 h-3.5" />
                                  </button>
                                )}
                                <button
                                  onClick={() => handleDeleteBooking(b.id)}
                                  className="p-1.5 bg-slate-100 hover:bg-red-500/20 hover:text-red-500 text-slate-500 rounded-lg transition-all cursor-pointer"
                                  title="Delete"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            )}

            {/* 4. WEB ARTICLES TAB */}
            {activeTab === 'blogs' && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 p-6 sm:p-8 rounded-3xl space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h2 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight">
                      Dental Health Blogs & Articles Manager
                    </h2>
                    <p className="text-xs text-slate-400">
                      Manage content, categories, reading times, and guidelines displayed on the live "Blog" tab.
                    </p>
                  </div>
                  <button
                    onClick={openNewBlogModal}
                    className="px-4 py-2.5 bg-[#0F4C81] hover:bg-[#1DA1F2] text-white text-xs font-black uppercase rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Create New Article</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {blogs.map(b => (
                    <div key={b.id} className="p-5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/30 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-[10px] font-black uppercase">
                          <span className="text-[#00C9A7]">{b.category}</span>
                          <span className="text-slate-400">{b.readTime}</span>
                        </div>
                        <h3 className="font-display font-bold text-xs sm:text-sm text-slate-900 dark:text-white leading-snug">
                          {b.title}
                        </h3>
                        <p className="text-[11px] text-slate-500 leading-relaxed font-sans line-clamp-2">
                          {b.summary}
                        </p>
                        <span className="text-[9px] text-slate-400 block font-normal">
                          By {b.author} &bull; {b.date}
                        </span>
                      </div>

                      <div className="flex justify-end gap-1.5 pt-3 border-t border-slate-100 dark:border-slate-800/60">
                        <button
                          onClick={() => openEditBlogModal(b)}
                          className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-700 dark:text-white font-extrabold text-[10px] rounded-lg transition-all cursor-pointer flex items-center gap-1"
                        >
                          <Edit2 className="w-3 h-3" />
                          <span>Edit Article</span>
                        </button>
                        <button
                          onClick={() => handleDeleteBlog(b.id)}
                          className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg transition-all cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. WEBSITE FAQS TAB */}
            {activeTab === 'faqs' && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 p-6 sm:p-8 rounded-3xl space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h2 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight">
                      FAQs & Pricing Guidelines Manager
                    </h2>
                    <p className="text-xs text-slate-400">
                      Edit, create, or update the dynamic accordion items shown on the patient FAQ directories.
                    </p>
                  </div>
                  <button
                    onClick={openNewFaqModal}
                    className="px-4 py-2.5 bg-[#0F4C81] hover:bg-[#1DA1F2] text-white text-xs font-black uppercase rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Create New FAQ</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {faqs.map(f => (
                    <div key={f.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] bg-[#00C9A7]/15 text-[#00C9A7] font-black px-2 py-0.5 rounded uppercase">
                            {f.category}
                          </span>
                          <span className="text-[9px] text-slate-400 font-mono">ID: {f.id}</span>
                        </div>
                        <h4 className="font-extrabold text-slate-900 dark:text-white leading-snug">{f.question}</h4>
                        <p className="text-[11px] text-slate-500 leading-relaxed font-sans max-w-3xl">{f.answer}</p>
                      </div>

                      <div className="flex gap-1.5 shrink-0 self-end sm:self-center">
                        <button
                          onClick={() => openEditFaqModal(f)}
                          className="p-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-600 dark:text-white rounded-lg transition-all cursor-pointer"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteFaq(f.id)}
                          className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg transition-all cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 6. PHOTO GALLERY TAB */}
            {activeTab === 'gallery' && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 p-6 sm:p-8 rounded-3xl space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h2 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight">
                      Clinic Tour & Gallery Items Manager
                    </h2>
                    <p className="text-xs text-slate-400">
                      Add clinical workspace rooms, modern sterilization assets, or patient smile result pictures.
                    </p>
                  </div>
                  <button
                    onClick={openNewGalleryModal}
                    className="px-4 py-2.5 bg-[#0F4C81] hover:bg-[#1DA1F2] text-white text-xs font-black uppercase rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Upload Gallery Image</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {gallery.map(g => (
                    <div key={g.id} className="bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/60 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
                      <div className="h-40 overflow-hidden relative">
                        <img
                          src={g.image}
                          alt={g.title}
                          className="w-full h-full object-cover"
                          referrerPolicy="referrer"
                        />
                        <span className="absolute top-2 left-2 text-[9px] bg-black/60 text-white font-extrabold px-2 py-0.5 rounded uppercase">
                          {g.category}
                        </span>
                      </div>
                      <div className="p-3.5 space-y-1.5 flex-1 flex flex-col justify-between">
                        <div className="space-y-1">
                          <h4 className="font-extrabold text-xs text-slate-900 dark:text-white leading-snug line-clamp-1">{g.title}</h4>
                          <p className="text-[10px] text-slate-500 font-sans line-clamp-2 leading-relaxed">{g.description}</p>
                        </div>

                        <div className="flex gap-1 justify-end pt-3 border-t border-slate-100 dark:border-slate-800/60 mt-3">
                          <button
                            onClick={() => openEditGalleryModal(g)}
                            className="p-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-600 dark:text-white rounded-md transition-all cursor-pointer"
                          >
                            <Edit2 className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => handleDeleteGallery(g.id)}
                            className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-md transition-all cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </motion.div>
        </AnimatePresence>

      </div>

      {/* --- FLOATING PATIENT MODAL FORM --- */}
      <AnimatePresence>
        {isPatientModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPatientModalOpen(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl p-6 sm:p-8 max-w-2xl w-full max-h-[85vh] overflow-y-auto z-10 space-y-6"
            >
              <button
                onClick={() => setIsPatientModalOpen(false)}
                className="absolute top-5 right-5 p-1 text-slate-400 hover:text-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1">
                <span className="text-[10px] text-[#00C9A7] font-black uppercase tracking-wider block">Orthodontist File manager</span>
                <h3 className="text-base sm:text-lg font-display font-black text-slate-900 dark:text-white uppercase">
                  {isNewPatient ? 'Register New Orthodontics Case' : 'Edit Case File Index'}
                </h3>
              </div>

              <form onSubmit={handlePatientSubmit} className="space-y-4 text-xs font-semibold">
                
                {/* Identification & Pin codes */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Patient Identification Code</label>
                    <input
                      type="text"
                      value={patientForm.patientId}
                      onChange={(e) => setPatientForm({ ...patientForm, patientId: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 font-bold"
                      required
                      disabled={!isNewPatient}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">4-Digit Access PIN</label>
                    <input
                      type="text"
                      maxLength={4}
                      value={patientForm.pin}
                      onChange={(e) => setPatientForm({ ...patientForm, pin: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 font-bold"
                      required
                    />
                  </div>
                </div>

                {/* Patient Name */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Patient Full Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Zainab Ahmed"
                    value={patientForm.name}
                    onChange={(e) => setPatientForm({ ...patientForm, name: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                    required
                  />
                </div>

                {/* Case Type details */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Case Diagnosis (Malocclusion Class)</label>
                  <input
                    type="text"
                    placeholder="e.g. Class II Malocclusion & Anterior Crowding"
                    value={patientForm.caseType}
                    onChange={(e) => setPatientForm({ ...patientForm, caseType: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                  />
                </div>

                {/* Treatment Type dropdown */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Orthodontic Category</label>
                    <select
                      value={patientForm.treatmentType}
                      onChange={(e) => setPatientForm({ ...patientForm, treatmentType: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 font-extrabold"
                    >
                      <option value="Clear Aligners (Invisalign)">Clear Aligners (Invisalign)</option>
                      <option value="Clear Aligners (Standard Line)">Clear Aligners (Standard Line)</option>
                      <option value="Premium Ceramic Braces">Premium Ceramic Braces</option>
                      <option value="Aesthetic Sapphire Braces">Aesthetic Sapphire Braces</option>
                      <option value="Advanced Metal Braces">Advanced Metal Braces</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Treatment Progress (%)</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={patientForm.treatmentProgress}
                        onChange={(e) => setPatientForm({ ...patientForm, treatmentProgress: Number(e.target.value) })}
                        className="flex-1 accent-[#0F4C81]"
                      />
                      <span className="w-8 font-black text-right text-[#0F4C81]">{patientForm.treatmentProgress}%</span>
                    </div>
                  </div>
                </div>

                {/* Tray and duration parameters */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Current active phase/tray</label>
                    <input
                      type="text"
                      placeholder="e.g. Aligner Tray 14 or Wire Phase 2"
                      value={patientForm.currentTrayOrPhase}
                      onChange={(e) => setPatientForm({ ...patientForm, currentTrayOrPhase: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Total duration/tray limits</label>
                    <input
                      type="text"
                      placeholder="e.g. 28 Trays or 18 Months"
                      value={patientForm.totalTraysOrDuration}
                      onChange={(e) => setPatientForm({ ...patientForm, totalTraysOrDuration: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                    />
                  </div>
                </div>

                {/* Internal diagnostic comments */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Internal Clinical assessment notes</label>
                  <textarea
                    rows={2}
                    placeholder="Internal observations regarding biological movement or compliance..."
                    value={patientForm.clinicalNotes}
                    onChange={(e) => setPatientForm({ ...patientForm, clinicalNotes: e.target.value })}
                    className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 resize-none font-sans"
                  />
                </div>

                {/* Next Appointment Slots parameters */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 space-y-3">
                  <span className="text-[10px] font-black text-[#00C9A7] block uppercase tracking-wider">Schedule Upcoming Patient Visit</span>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-400">Preferred Date</label>
                      <input
                        type="date"
                        value={patientForm.upcomingDate}
                        onChange={(e) => setPatientForm({ ...patientForm, upcomingDate: e.target.value })}
                        className="w-full p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 font-extrabold"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-400">Timings Slot</label>
                      <input
                        type="text"
                        placeholder="e.g. 05:30 PM"
                        value={patientForm.upcomingTime}
                        onChange={(e) => setPatientForm({ ...patientForm, upcomingTime: e.target.value })}
                        className="w-full p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-400">Specific Clinical task (Purpose)</label>
                    <input
                      type="text"
                      placeholder="e.g. IPR Adjustment & Wire Alignment update"
                      value={patientForm.upcomingPurpose}
                      onChange={(e) => setPatientForm({ ...patientForm, upcomingPurpose: e.target.value })}
                      className="w-full p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                    />
                  </div>
                </div>

                <div className="pt-2 flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 p-4 bg-[#0F4C81] hover:bg-[#1DA1F2] text-white font-black text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer shadow-md"
                  >
                    Save File & Schedule
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPatientModalOpen(false)}
                    className="px-5 py-4 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl font-extrabold cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>

              </form>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- FLOATING BLOG MODAL FORM --- */}
      <AnimatePresence>
        {isBlogModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsBlogModalOpen(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl p-6 sm:p-8 max-w-2xl w-full max-h-[85vh] overflow-y-auto z-10 space-y-6"
            >
              <button
                onClick={() => setIsBlogModalOpen(false)}
                className="absolute top-5 right-5 p-1 text-slate-400 hover:text-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-base sm:text-lg font-display font-black text-slate-900 dark:text-white uppercase">
                Write / Edit Blog Article
              </h3>

              <form onSubmit={handleBlogSubmit} className="space-y-4 text-xs font-semibold">
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Article Title</label>
                  <input
                    type="text"
                    placeholder="e.g. 5 Secrets to Maintain Your Sparkle"
                    value={blogForm.title || ''}
                    onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Short SEO Summary</label>
                  <input
                    type="text"
                    placeholder="Catchy tagline or core biological finding..."
                    value={blogForm.summary || ''}
                    onChange={(e) => setBlogForm({ ...blogForm, summary: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Category</label>
                    <select
                      value={blogForm.category || 'Tips'}
                      onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value as any })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 font-bold"
                    >
                      <option value="Tips">Tips</option>
                      <option value="Braces">Braces</option>
                      <option value="Aligners">Aligners</option>
                      <option value="Hygiene">Hygiene</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Read Time duration</label>
                    <input
                      type="text"
                      value={blogForm.readTime || '5 min read'}
                      onChange={(e) => setBlogForm({ ...blogForm, readTime: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Author Name</label>
                    <input
                      type="text"
                      value={blogForm.author || 'Dr. Abdul Jabbar'}
                      onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Cover Image URL</label>
                  <input
                    type="text"
                    value={blogForm.image || ''}
                    onChange={(e) => setBlogForm({ ...blogForm, image: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Full Content (Markdown supported)</label>
                  <textarea
                    rows={8}
                    placeholder="Write detailed advice or treatment instructions here..."
                    value={blogForm.content || ''}
                    onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                    className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 font-sans resize-none"
                    required
                  />
                </div>

                <div className="pt-2 flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 p-3.5 bg-[#0F4C81] hover:bg-[#1DA1F2] text-white font-black text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
                  >
                    Save & Publish Article
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsBlogModalOpen(false)}
                    className="px-4 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl font-extrabold cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- FLOATING FAQ MODAL FORM --- */}
      <AnimatePresence>
        {isFaqModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFaqModalOpen(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl p-6 sm:p-8 max-w-lg w-full z-10 space-y-6"
            >
              <button
                onClick={() => setIsFaqModalOpen(false)}
                className="absolute top-5 right-5 p-1 text-slate-400 hover:text-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-base sm:text-lg font-display font-black text-slate-900 dark:text-white uppercase">
                FAQ entry details
              </h3>

              <form onSubmit={handleFaqSubmit} className="space-y-4 text-xs font-semibold">
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">FAQ Category</label>
                  <select
                    value={faqForm.category || 'General'}
                    onChange={(e) => setFaqForm({ ...faqForm, category: e.target.value as any })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 font-bold"
                  >
                    <option value="General">General</option>
                    <option value="Treatment">Treatment</option>
                    <option value="Appointments">Appointments</option>
                    <option value="Insurance">Insurance & Installments</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Question text</label>
                  <input
                    type="text"
                    placeholder="e.g. Is orthodontics painful?"
                    value={faqForm.question || ''}
                    onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Polite clinical answer</label>
                  <textarea
                    rows={4}
                    placeholder="Provide clear, reassuring advice on costs, timers, or feelings..."
                    value={faqForm.answer || ''}
                    onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
                    className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 font-sans resize-none"
                    required
                  />
                </div>

                <div className="pt-2 flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 p-3.5 bg-[#0F4C81] hover:bg-[#1DA1F2] text-white font-black text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
                  >
                    Save FAQ
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsFaqModalOpen(false)}
                    className="px-4 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl font-extrabold cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- FLOATING MANUAL CLINICAL BOOKING MODAL FORM --- */}
      <AnimatePresence>
        {isManualBookingModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsManualBookingModalOpen(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl p-6 sm:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto z-10 space-y-6"
            >
              <button
                onClick={() => setIsManualBookingModalOpen(false)}
                className="absolute top-5 right-5 p-1 text-slate-400 hover:text-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div>
                <h3 className="text-base sm:text-lg font-display font-black text-slate-900 dark:text-white uppercase tracking-tight flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#1DA1F2]" />
                  <span>New Clinical Booking / Appointment Entry</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Add offline walk-in patients, reservations, or slot allocations directly into the database.
                </p>
              </div>

              <form onSubmit={handleManualBookingSubmit} className="space-y-4 text-xs font-semibold">
                
                {/* Core categorization */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-slate-50 dark:bg-slate-950/50 rounded-2xl border border-slate-100 dark:border-slate-800/60">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Classification Option</label>
                    <select
                      value={bookingForm.bookingType}
                      onChange={(e) => setBookingForm({ ...bookingForm, bookingType: e.target.value as any })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 font-extrabold"
                    >
                      <option value="Appointment">Confirmed Appointment</option>
                      <option value="Reservation">Pending Reservation</option>
                      <option value="Booking">Free 3D Scan Booking</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Created By (Operator)</label>
                    <select
                      value={bookingForm.createdBy}
                      onChange={(e) => setBookingForm({ ...bookingForm, createdBy: e.target.value as any })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 font-extrabold"
                    >
                      <option value="Receptionist">Receptionist Desk</option>
                      <option value="Compounder">Compounder / Assistant</option>
                      <option value="Doctor">Doctor (Abdul Jabbar / Feroze)</option>
                    </select>
                  </div>
                </div>

                {/* Patient basics */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Patient Full Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Zainab Ahmed"
                    value={bookingForm.name}
                    onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Phone Number (Pakistan)</label>
                    <input
                      type="text"
                      placeholder="e.g. 03332652250"
                      value={bookingForm.phone}
                      onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 font-mono"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Email (Optional)</label>
                    <input
                      type="email"
                      placeholder="patient@gmail.com"
                      value={bookingForm.email}
                      onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                    />
                  </div>
                </div>

                {/* Treatment category */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Requested Orthodontic Treatment</label>
                  <select
                    value={bookingForm.treatment}
                    onChange={(e) => setBookingForm({ ...bookingForm, treatment: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 font-extrabold"
                  >
                    <option value="Clear Aligners (Invisalign)">Clear Aligners (Invisalign)</option>
                    <option value="Clear Aligners (Standard Line)">Clear Aligners (Standard Line)</option>
                    <option value="Premium Ceramic Braces">Premium Ceramic Braces</option>
                    <option value="Aesthetic Sapphire Braces">Aesthetic Sapphire Braces</option>
                    <option value="Advanced Metal Braces">Advanced Metal Braces</option>
                    <option value="General Consultation & Diagnosis">General Consultation & Diagnosis</option>
                  </select>
                </div>

                {/* Date & Time slots */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Scheduled Date</label>
                    <input
                      type="date"
                      value={bookingForm.preferredDate}
                      onChange={(e) => setBookingForm({ ...bookingForm, preferredDate: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 font-extrabold"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Timing Slot</label>
                    <input
                      type="text"
                      placeholder="e.g. 05:30 PM"
                      value={bookingForm.preferredTime}
                      onChange={(e) => setBookingForm({ ...bookingForm, preferredTime: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Initial Booking Status</label>
                    <select
                      value={bookingForm.status}
                      onChange={(e) => setBookingForm({ ...bookingForm, status: e.target.value as any })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 font-extrabold"
                    >
                      <option value="Confirmed">Confirmed (Approved)</option>
                      <option value="Pending">Pending Validation</option>
                    </select>
                  </div>
                </div>

                {/* Message / clinical notes */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">Clinical Description / Notes</label>
                  <textarea
                    rows={3}
                    placeholder="Describe any skeletal considerations, pain indicators, or diagnostic messages..."
                    value={bookingForm.message}
                    onChange={(e) => setBookingForm({ ...bookingForm, message: e.target.value })}
                    className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 font-sans resize-none"
                  />
                </div>

                <div className="pt-2 flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 p-4 bg-[#0F4C81] hover:bg-[#1DA1F2] text-white font-black text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer shadow-md"
                  >
                    Add Record to Ledger
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsManualBookingModalOpen(false)}
                    className="px-5 py-4 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl font-extrabold cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
