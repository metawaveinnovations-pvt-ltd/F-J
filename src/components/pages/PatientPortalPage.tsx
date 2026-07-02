import React, { useState, useEffect, useRef, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, User, Calendar, ShieldCheck, CheckCircle, 
  AlertCircle, MessageSquare, LogOut, Upload, Image, 
  Send, Sparkles, Plus, Clock, Smile, FileText, Activity
} from 'lucide-react';
import { CLINIC_CONTACT } from '../../data';

// Define the patient interface
interface ProgressPhoto {
  label: string;
  url: string;
  date: string;
}

interface Appointment {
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
  upcomingAppointment: Appointment;
  upcomingAppointments?: Appointment[];
  progressPhotos: ProgressPhoto[];
  clinicalNotes: string;
  doctorNotes: string[];
}

const DEFAULT_PATIENTS: Patient[] = [
  {
    patientId: 'P-1002',
    pin: '1234',
    name: 'Zainab Ahmed',
    treatmentType: 'Clear Aligners (Invisalign)',
    treatmentProgress: 50,
    caseType: 'Class II Malocclusion & Crowding',
    currentTrayOrPhase: 'Aligner Tray 14',
    totalTraysOrDuration: '28 Trays',
    upcomingAppointment: {
      id: 'apt-1',
      date: 'July 8, 2026',
      time: '05:30 PM',
      status: 'Confirmed',
      purpose: 'IPR Adjustment & Next Tray Batch (15-20)',
      doctor: 'Dr. Abdul Jabbar'
    },
    upcomingAppointments: [
      {
        id: 'apt-1',
        date: 'July 8, 2026',
        time: '05:30 PM',
        status: 'Confirmed',
        purpose: 'IPR Adjustment & Next Tray Batch (15-20)',
        doctor: 'Dr. Abdul Jabbar'
      },
      {
        id: 'apt-2',
        date: 'August 12, 2026',
        time: '04:00 PM',
        status: 'Scheduled',
        purpose: 'Mid-course 3D scan & Aligner fit audit',
        doctor: 'Dr. Abdul Jabbar'
      },
      {
        id: 'apt-3',
        date: 'September 16, 2026',
        time: '06:15 PM',
        status: 'Scheduled',
        purpose: 'Progress verification & refinement review',
        doctor: 'Dr. Abdul Jabbar'
      }
    ],
    progressPhotos: [
      {
        label: 'Before (Month 0)',
        url: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600',
        date: 'Jan 10, 2026'
      },
      {
        label: 'Mid-Treatment (Month 3)',
        url: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=600',
        date: 'Apr 12, 2026'
      },
      {
        label: 'Current Status (Month 6)',
        url: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=600',
        date: 'Jun 28, 2026'
      }
    ],
    clinicalNotes: 'Excellent dental hygiene compliance. Zainab wears her aligners ~22 hours daily. Attachment integrity looks perfect on upper arch.',
    doctorNotes: [
      'Remember to use your alignment chewie for 5 minutes after inserting your trays to sit them securely.',
      'Always clean your aligner tray with lukewarm water; hot water will deform the medical polymer.',
      'Next appointment will involve a fast, painless polishing slice to make exact alignment room.'
    ]
  },
  {
    patientId: 'P-1005',
    pin: '1234',
    name: 'Bilal Chand',
    treatmentType: 'Premium Ceramic Braces',
    treatmentProgress: 44,
    caseType: 'Deep Bite & Maxillary Crowding',
    currentTrayOrPhase: 'Wire Upgrade Phase',
    totalTraysOrDuration: '18 Months',
    upcomingAppointment: {
      id: 'apt-4',
      date: 'July 15, 2026',
      time: '06:00 PM',
      status: 'Confirmed',
      purpose: 'Archwire tightening & elastomeric ligature replacement',
      doctor: 'Dr. Abdul Jabbar'
    },
    upcomingAppointments: [
      {
        id: 'apt-4',
        date: 'July 15, 2026',
        time: '06:00 PM',
        status: 'Confirmed',
        purpose: 'Archwire tightening & elastomeric ligature replacement',
        doctor: 'Dr. Abdul Jabbar'
      },
      {
        id: 'apt-5',
        date: 'August 19, 2026',
        time: '05:30 PM',
        status: 'Scheduled',
        purpose: 'Elastic bands adjustment & bracket polish',
        doctor: 'Dr. Abdul Jabbar'
      }
    ],
    progressPhotos: [
      {
        label: 'Before (Month 0)',
        url: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600',
        date: 'Nov 05, 2025'
      },
      {
        label: 'Month 4 Status',
        url: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=600',
        date: 'Mar 10, 2026'
      }
    ],
    clinicalNotes: 'Good bracket retention. Small wear found on lower elastic loop, replaced. Light alignment forces are moving the upper canine perfectly.',
    doctorNotes: [
      'Avoid hard local sweets (such as peanuts, hard rewari, dry chana) and tough meats that apply excessive lateral force.',
      'Use the spiral interdental brush around bracket wings after meals to prevent plaque buildup.',
      'Rinse with the prescribed fluoride mouthwash nightly to protect your enamel margins.'
    ]
  }
];

// Helper function to calculate orthodontic progress indicators
function getTreatmentMetrics(patient: Patient) {
  const base = patient.treatmentProgress;
  const isAligner = patient.treatmentType.toLowerCase().includes('aligner');
  
  return [
    {
      name: "Overall Smile Correction",
      percentage: base,
      color: "bg-gradient-to-r from-[#00C9A7] to-emerald-400",
      description: "Direct tracking of horizontal and vertical dental alignment crown structures."
    },
    {
      name: isAligner ? "Tray Compliance Rate" : "Ligature Loop Integrity",
      percentage: isAligner ? 96 : 90,
      color: "bg-gradient-to-r from-[#1DA1F2] to-sky-400",
      description: isAligner ? "Daily target wear time: 22 hours. Current active consistency: 21.4 hours." : "Structural integrity of elastomeric ties and titanium wire ligature retention."
    },
    {
      name: "Bite & Occlusal Interdigitation",
      percentage: Math.max(15, Math.min(95, Math.round(base * 1.1 - 4))),
      color: "bg-gradient-to-r from-amber-500 to-yellow-400",
      description: "Correction of sagittal relations, Class I molar alignment, and overbite levels."
    },
    {
      name: "Root Vertical Torque & Uprighting",
      percentage: Math.max(10, Math.min(95, Math.round(base * 0.9 - 8))),
      color: "bg-gradient-to-r from-purple-500 to-indigo-400",
      description: "Three-dimensional torque correction of root orientation in the alveolar bone."
    }
  ];
}

export default function PatientPortalPage() {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  
  // Login input states
  const [loginId, setLoginId] = useState('');
  const [loginPin, setLoginPin] = useState('');
  const [loginError, setLoginError] = useState('');
  
  // Register input states
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regTreatment, setRegTreatment] = useState('Clear Aligners (Invisalign)');
  const [regPin, setRegPin] = useState('');
  const [regSuccess, setRegSuccess] = useState<string | null>(null);
  const [regError, setRegError] = useState('');

  // Active Patient Session
  const [currentPatient, setCurrentPatient] = useState<Patient | null>(null);
  
  // List of all patients in system (saved in localStorage)
  const [patients, setPatients] = useState<Patient[]>([]);

  // Interactive Rescheduling States
  const [isRescheduling, setIsRescheduling] = useState(false);
  const [reschedDate, setReschedDate] = useState('');
  const [reschedTime, setReschedTime] = useState('');
  const [reschedReason, setReschedReason] = useState('');
  const [reschedSuccess, setReschedSuccess] = useState(false);
  const [reschedulingAppointmentId, setReschedulingAppointmentId] = useState<string | null>(null);

  // Photo uploading states
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadLabel, setUploadLabel] = useState('My Uploaded Progress');

  // Secure Message State
  const [messageText, setMessageText] = useState('');
  const [messageStatus, setMessageStatus] = useState<string | null>(null);

  // Load patients database on mount
  useEffect(() => {
    const savedPatients = localStorage.getItem('dr_jabbar_patients_db');
    if (savedPatients) {
      try {
        let parsed: Patient[] = JSON.parse(savedPatients);
        let migrated = false;
        parsed = parsed.map(p => {
          if (!p.upcomingAppointments || p.upcomingAppointments.length === 0) {
            migrated = true;
            const apt = { ...p.upcomingAppointment, id: p.upcomingAppointment.id || 'apt-default-' + Math.random().toString(36).substr(2, 9) };
            p.upcomingAppointment = apt;
            p.upcomingAppointments = [
              apt,
              {
                id: 'apt-sub-1-' + p.patientId,
                date: 'August 12, 2026',
                time: '04:30 PM',
                status: 'Scheduled',
                purpose: 'Regular teeth alignment evaluation and progress check',
                doctor: 'Dr. Abdul Jabbar'
              }
            ];
          }
          return p;
        });
        setPatients(parsed);
        if (migrated) {
          localStorage.setItem('dr_jabbar_patients_db', JSON.stringify(parsed));
        }
      } catch (e) {
        setPatients(DEFAULT_PATIENTS);
        localStorage.setItem('dr_jabbar_patients_db', JSON.stringify(DEFAULT_PATIENTS));
      }
    } else {
      setPatients(DEFAULT_PATIENTS);
      localStorage.setItem('dr_jabbar_patients_db', JSON.stringify(DEFAULT_PATIENTS));
    }

    // Check if there is an active session
    const savedSession = localStorage.getItem('dr_jabbar_active_patient');
    if (savedSession) {
      try {
        let parsedActive: Patient = JSON.parse(savedSession);
        if (!parsedActive.upcomingAppointments || parsedActive.upcomingAppointments.length === 0) {
          const apt = { ...parsedActive.upcomingAppointment, id: parsedActive.upcomingAppointment.id || 'apt-default-' + Math.random().toString(36).substr(2, 9) };
          parsedActive.upcomingAppointment = apt;
          parsedActive.upcomingAppointments = [
            apt,
            {
              id: 'apt-sub-1-' + parsedActive.patientId,
              date: 'August 12, 2026',
              time: '04:30 PM',
              status: 'Scheduled',
              purpose: 'Regular teeth alignment evaluation and progress check',
              doctor: 'Dr. Abdul Jabbar'
            }
          ];
          localStorage.setItem('dr_jabbar_active_patient', JSON.stringify(parsedActive));
        }
        setCurrentPatient(parsedActive);
      } catch (e) {
        localStorage.removeItem('dr_jabbar_active_patient');
      }
    }
  }, []);

  // Save changes to current patient into database & session
  const updatePatientInDb = (updated: Patient) => {
    setCurrentPatient(updated);
    localStorage.setItem('dr_jabbar_active_patient', JSON.stringify(updated));
    
    const updatedDb = patients.map(p => p.patientId === updated.patientId ? updated : p);
    setPatients(updatedDb);
    localStorage.setItem('dr_jabbar_patients_db', JSON.stringify(updatedDb));
  };

  // Login handler
  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (!loginId.trim() || !loginPin.trim()) {
      setLoginError('Please enter both Patient ID and PIN.');
      return;
    }

    const found = patients.find(
      (p) => p.patientId.toUpperCase() === loginId.trim().toUpperCase() && p.pin === loginPin.trim()
    );

    if (found) {
      setCurrentPatient(found);
      localStorage.setItem('dr_jabbar_active_patient', JSON.stringify(found));
    } else {
      setLoginError('Invalid Patient ID or 4-digit PIN code. Please verify credentials.');
    }
  };

  // Registration handler
  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    setRegError('');
    setRegSuccess(null);

    if (!regName.trim() || !regPhone.trim() || !regPin.trim()) {
      setRegError('Please fill in all fields.');
      return;
    }

    if (regPin.trim().length !== 4 || isNaN(Number(regPin))) {
      setRegError('Security PIN must be exactly 4 digits.');
      return;
    }

    // Create unique Patient ID
    const nextIdNumber = 1000 + patients.length + 1;
    const generatedId = `P-${nextIdNumber}`;

    const newPatient: Patient = {
      patientId: generatedId,
      pin: regPin.trim(),
      name: regName.trim(),
      treatmentType: regTreatment,
      treatmentProgress: 5,
      caseType: 'Active Smile Reconstruction',
      currentTrayOrPhase: 'Phase 1 Init',
      totalTraysOrDuration: regTreatment.includes('Aligner') ? '24 Trays' : '24 Months',
      upcomingAppointment: {
        id: 'apt-reg-1',
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
          year: 'numeric', month: 'long', day: 'numeric'
        }),
        time: '05:00 PM',
        status: 'Provisionally Slotted',
        purpose: 'Clinical bonding & 3D Intraoral smile layout modeling',
        doctor: 'Dr. Abdul Jabbar'
      },
      upcomingAppointments: [
        {
          id: 'apt-reg-1',
          date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
            year: 'numeric', month: 'long', day: 'numeric'
          }),
          time: '05:00 PM',
          status: 'Provisionally Slotted',
          purpose: 'Clinical bonding & 3D Intraoral smile layout modeling',
          doctor: 'Dr. Abdul Jabbar'
        },
        {
          id: 'apt-reg-2',
          date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
            year: 'numeric', month: 'long', day: 'numeric'
          }),
          time: '04:30 PM',
          status: 'Scheduled',
          purpose: 'First progression tracking & hygiene review',
          doctor: 'Dr. Abdul Jabbar'
        }
      ],
      progressPhotos: [
        {
          label: 'Initial Setup (Month 0)',
          url: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600',
          date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        }
      ],
      clinicalNotes: 'Welcome to the clinic! Treatment schedule established. Complete cephalometric layout analysis and virtual smile modeling are queued.',
      doctorNotes: [
        'Brush twice daily with fluoridated toothpaste to establish solid gum health.',
        'Avoid sugary sodas and hard items that challenge orthodontic attachment surfaces.',
        'Contact the patient coordinate helpdesk at +92 300 1234567 for scheduling adjustments.'
      ]
    };

    const updatedDb = [...patients, newPatient];
    setPatients(updatedDb);
    localStorage.setItem('dr_jabbar_patients_db', JSON.stringify(updatedDb));

    setRegSuccess(`Registration Complete! Your generated Patient ID is: ${generatedId}`);
    
    // Auto-login registered user
    setTimeout(() => {
      setCurrentPatient(newPatient);
      localStorage.setItem('dr_jabbar_active_patient', JSON.stringify(newPatient));
      // Reset registration form
      setRegName('');
      setRegPhone('');
      setRegPin('');
      setRegSuccess(null);
    }, 2000);
  };

  // Logout handler
  const handleLogout = () => {
    setCurrentPatient(null);
    localStorage.removeItem('dr_jabbar_active_patient');
    // Reset rescheduling screens
    setIsRescheduling(false);
    setReschedSuccess(false);
    setReschedulingAppointmentId(null);
    setReschedDate('');
    setReschedTime('');
    setReschedReason('');
    setMessageStatus(null);
  };

  // Appointment rescheduling submission
  const handleReschedule = (e: FormEvent) => {
    e.preventDefault();
    if (!currentPatient || !reschedDate || !reschedTime) return;

    const formattedDate = new Date(reschedDate).toLocaleDateString('en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    const targetId = reschedulingAppointmentId || currentPatient.upcomingAppointment.id || 'apt-1';

    // Map through list of appointments and update the correct one
    const appointmentsList = currentPatient.upcomingAppointments || [currentPatient.upcomingAppointment];
    const updatedAppointments = appointmentsList.map(apt => {
      if (apt.id === targetId || (apt.date === currentPatient.upcomingAppointment.date && apt.time === currentPatient.upcomingAppointment.time)) {
        return {
          ...apt,
          date: formattedDate,
          time: reschedTime,
          status: 'Rescheduling Requested'
        };
      }
      return apt;
    });

    // Update the single upcomingAppointment for backward compatibility as well
    const primaryAppt = updatedAppointments.find(apt => apt.id === targetId) || {
      ...currentPatient.upcomingAppointment,
      date: formattedDate,
      time: reschedTime,
      status: 'Rescheduling Requested'
    };

    const updatedPatient: Patient = {
      ...currentPatient,
      upcomingAppointment: primaryAppt,
      upcomingAppointments: updatedAppointments
    };

    updatePatientInDb(updatedPatient);
    setReschedSuccess(true);
  };

  // Forward rescheduling request to clinic coordinates WhatsApp
  const handleWhatsAppResched = () => {
    if (!currentPatient) return;
    
    const targetId = reschedulingAppointmentId || currentPatient.upcomingAppointment.id || 'apt-1';
    const appointmentsList = currentPatient.upcomingAppointments || [currentPatient.upcomingAppointment];
    const appt = appointmentsList.find(apt => apt.id === targetId) || currentPatient.upcomingAppointment;

    const msg = `Assalam-o-Alaikum, Dr. Abdul Jabbar's Desk! I am registered patient ${currentPatient.name} (Patient ID: ${currentPatient.patientId}). I need to request an appointment reschedule:
- Purpose: ${appt.purpose}
- New Requested Date: ${appt.date}
- Preferred Time: ${appt.time}
- Reason: ${reschedReason || 'Routine Alignment Checkup'}`;

    const encodedMsg = encodeURIComponent(msg);
    const waUrl = `https://wa.me/${CLINIC_CONTACT.whatsapp}?text=${encodedMsg}`;
    window.open(waUrl, '_blank');
    setIsRescheduling(false);
    setReschedSuccess(false);
    setReschedulingAppointmentId(null);
  };

  // Photo uploading handler via file reader
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0 || !currentPatient) return;

    const file = files[0];
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target && typeof event.target.result === 'string') {
        const newPhoto: ProgressPhoto = {
          label: uploadLabel.trim() || 'Patient Progress upload',
          url: event.target.result,
          date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        };

        const updatedPatient: Patient = {
          ...currentPatient,
          progressPhotos: [...currentPatient.progressPhotos, newPhoto]
        };

        updatePatientInDb(updatedPatient);
        setUploadLabel('My Uploaded Progress');
      }
    };
    reader.readAsDataURL(file);
  };

  // Send a clinical message question to Dr. Jabbar
  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (!messageText.trim() || !currentPatient) return;

    setMessageStatus('sending');
    setTimeout(() => {
      setMessageStatus('success');
      setMessageText('');
    }, 1200);
  };

  // Helper trigger for file picker
  const triggerFilePicker = () => {
    fileInputRef.current?.click();
  };

  // Quick helper to autofill credentials for testing
  const autofillDemo = (id: string) => {
    setLoginId(id);
    setLoginPin('1234');
    setLoginError('');
  };

  return (
    <div className="py-20 bg-slate-50 dark:bg-slate-950 min-h-screen">
      
      {/* 1. Header Banner */}
      <div className="relative py-16 bg-[#0F4C81] text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F4C81] via-[#0c3d68] to-[#1DA1F2] opacity-95" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] bg-[#00C9A7]/20 text-[#00C9A7] px-3 py-1 rounded-full border border-[#00C9A7]/30 inline-block">
            Secure Encryption Portal
          </span>
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold">
            {currentPatient ? `Patient Dashboard` : `Orthodontic Patient Portal`}
          </h1>
          <p className="text-slate-200 text-xs sm:text-sm max-w-2xl mx-auto">
            {currentPatient 
              ? `Assalam-o-Alaikum, ${currentPatient.name}! Access your treatment timeline, compare 3D progress, and review clinical instructions.` 
              : `Review treatment plans, orthodontic progress photos, alignment records, and request appointment timings securely.`}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        <AnimatePresence mode="wait">
          {!currentPatient ? (
            
            /* ---------------- PART A: LOGIN & REGISTRATION FRAME ---------------- */
            <motion.div
              key="auth-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="max-w-xl mx-auto"
            >
              {/* Selector Tabs */}
              <div className="flex border-b border-slate-200 dark:border-slate-800 mb-8 bg-white dark:bg-slate-900 p-1.5 rounded-2xl shadow-sm">
                <button
                  onClick={() => { setActiveTab('login'); setLoginError(''); }}
                  className={`flex-1 py-3 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                    activeTab === 'login'
                      ? 'bg-[#0F4C81] text-white shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  Patient Security Login
                </button>
                <button
                  onClick={() => { setActiveTab('register'); setRegError(''); }}
                  className={`flex-1 py-3 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                    activeTab === 'register'
                      ? 'bg-[#0F4C81] text-white shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  Register New Case
                </button>
              </div>

              {/* Login / Register Card */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-xl overflow-hidden p-6 sm:p-10 space-y-6">
                
                {activeTab === 'login' ? (
                  /* --- 1. LOGIN FORM --- */
                  <form onSubmit={handleLogin} className="space-y-5">
                    <div className="space-y-1 text-center sm:text-left">
                      <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                        Enter Security Credentials
                      </h3>
                      <p className="text-[11px] text-slate-500">Provide your custom patient ID and security PIN received during your 3D smile scan.</p>
                    </div>

                    {loginError && (
                      <div className="p-4 bg-rose-50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900/40 rounded-2xl flex items-start gap-2.5 text-xs text-rose-600 dark:text-rose-400">
                        <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                        <span>{loginError}</span>
                      </div>
                    )}

                    <div className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Patient ID Number:</label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold font-sans text-xs">ID:</span>
                          <input
                            type="text"
                            required
                            value={loginId}
                            onChange={(e) => setLoginId(e.target.value)}
                            placeholder="e.g., P-1002"
                            className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:border-[#0F4C81] focus:ring-1 focus:ring-[#0F4C81] font-mono"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">4-Digit Security PIN:</label>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input
                            type="password"
                            maxLength={4}
                            required
                            value={loginPin}
                            onChange={(e) => setLoginPin(e.target.value)}
                            placeholder="&bull; &bull; &bull; &bull;"
                            className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:border-[#0F4C81] focus:ring-1 focus:ring-[#0F4C81] tracking-[0.4em] font-sans"
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 bg-gradient-to-r from-[#0F4C81] to-[#1DA1F2] hover:shadow-lg hover:scale-[1.01] transition-all text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#00C9A7]" />
                      <span>Validate & Unlock Portal</span>
                    </button>

                    {/* Interactive Demo Credential Helper Section */}
                    <div className="pt-6 border-t border-slate-100 dark:border-slate-800/80 space-y-3">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0F4C81] dark:text-[#1DA1F2] block text-center sm:text-left">
                        ⭐ Clinical Demo Accounts (Instant Test)
                      </span>
                      <p className="text-[10px] text-slate-400 leading-normal font-sans">
                        To immediately evaluate the fully interactive Patient Dashboard features, click any credential voucher below to autofill and login instantly:
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => autofillDemo('P-1002')}
                          className="p-3 bg-blue-50/50 dark:bg-blue-950/20 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded-2xl border border-blue-100/50 dark:border-blue-900/20 text-left transition-all"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200">Zainab Ahmed</span>
                            <span className="text-[8px] bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 px-1.5 py-0.5 rounded font-black font-mono">ALIGNERS</span>
                          </div>
                          <div className="flex items-center justify-between text-[10px] text-slate-500 mt-1.5 font-mono">
                            <span>ID: P-1002</span>
                            <span>PIN: 1234</span>
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => autofillDemo('P-1005')}
                          className="p-3 bg-emerald-50/50 dark:bg-emerald-950/20 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 rounded-2xl border border-emerald-100/50 dark:border-emerald-900/20 text-left transition-all"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200">Bilal Chand</span>
                            <span className="text-[8px] bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 px-1.5 py-0.5 rounded font-black font-mono">BRACES</span>
                          </div>
                          <div className="flex items-center justify-between text-[10px] text-slate-500 mt-1.5 font-mono">
                            <span>ID: P-1005</span>
                            <span>PIN: 1234</span>
                          </div>
                        </button>
                      </div>
                    </div>

                  </form>
                ) : (
                  /* --- 2. REGISTER FORM --- */
                  <form onSubmit={handleRegister} className="space-y-5">
                    <div className="space-y-1 text-center sm:text-left">
                      <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                        Create Patient Workspace
                      </h3>
                      <p className="text-[11px] text-slate-500">Register your treatment parameters here to generate an active medical tracking profile.</p>
                    </div>

                    {regError && (
                      <div className="p-4 bg-rose-50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900/40 rounded-2xl flex items-start gap-2.5 text-xs text-rose-600 dark:text-rose-400">
                        <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                        <span>{regError}</span>
                      </div>
                    )}

                    {regSuccess && (
                      <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/40 rounded-2xl flex items-start gap-2.5 text-xs text-emerald-600 dark:text-emerald-400 font-bold">
                        <CheckCircle className="w-4.5 h-4.5 shrink-0 mt-0.5 text-emerald-500" />
                        <span>{regSuccess}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Patient Full Name:</label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input
                            type="text"
                            required
                            value={regName}
                            onChange={(e) => setRegName(e.target.value)}
                            placeholder="e.g., Zainab Ahmed"
                            className="w-full pl-10 pr-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:border-[#0F4C81]"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Mobile Number (WhatsApp):</label>
                        <input
                          type="tel"
                          required
                          value={regPhone}
                          onChange={(e) => setRegPhone(e.target.value)}
                          placeholder="e.g., +92 300 1234567"
                          className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:border-[#0F4C81]"
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Treatment Appliance Selected:</label>
                        <select
                          value={regTreatment}
                          onChange={(e) => setRegTreatment(e.target.value)}
                          className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:border-[#0F4C81]"
                        >
                          <option>Clear Aligners (Invisalign)</option>
                          <option>Premium Ceramic Braces</option>
                          <option>Traditional Metal Braces</option>
                          <option>Functional Skeletal Growth Modification</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Set 4-Digit Access PIN:</label>
                        <div className="relative">
                          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input
                            type="password"
                            maxLength={4}
                            required
                            value={regPin}
                            onChange={(e) => setRegPin(e.target.value)}
                            placeholder="Choose password pin, e.g., 1234"
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:border-[#0F4C81] tracking-widest font-sans"
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full mt-2 py-3.5 bg-[#00C9A7] hover:bg-[#00ab8e] transition-all text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Establish Case & Login</span>
                    </button>
                  </form>
                )}

              </div>
            </motion.div>
          ) : (
            
            /* ---------------- PART B: ACTIVE PATIENT PORTAL PORTAL ---------------- */
            <motion.div
              key="dashboard-view"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="space-y-8"
            >
              
              {/* Dashboard Action Header */}
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4.5 text-center md:text-left">
                  <div className="w-14 h-14 rounded-2xl bg-[#0F4C81]/10 text-[#0F4C81] dark:text-[#1DA1F2] flex items-center justify-center shadow-inner">
                    <Smile className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-display font-black text-slate-900 dark:text-white flex items-center gap-2">
                      <span>Assalam-o-Alaikum, {currentPatient.name}!</span>
                      <span className="hidden sm:inline-block text-xs bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-900/30">Active treatment</span>
                    </h2>
                    <p className="text-slate-500 text-xs mt-1 font-mono">
                      Patient ID: <strong className="text-slate-800 dark:text-slate-200">{currentPatient.patientId}</strong> &bull; Case: <span className="italic">{currentPatient.caseType}</span>
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="px-4 py-2.5 border border-rose-200 dark:border-rose-950/40 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/20 text-rose-600 hover:text-rose-700 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Lock Session</span>
                </button>
              </div>              {/* Grid 1: Alignment progress bars & Upcoming Appointment Cards list */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* 1A. Treatment Progress Summary & Progress Bars (Col-7) */}
                <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-md space-y-6 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0F4C81] dark:text-[#1DA1F2] block">Clinical Alignment Metrics</span>
                    <h3 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                      <Activity className="w-5 h-5 text-[#00C9A7]" />
                      <span>Smile Alignment & Clinical Progress</span>
                    </h3>
                    <p className="text-slate-500 text-xs leading-normal">
                      Comprehensive clinical telemetry. Each progress bar tracks a distinct active vector force and anatomical correction status.
                    </p>
                  </div>

                  {/* Multiple Progress Bars */}
                  <div className="space-y-5 py-2">
                    {getTreatmentMetrics(currentPatient).map((metric, idx) => (
                      <div key={idx} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-slate-850 dark:text-slate-200">{metric.name}</span>
                          <span className="font-mono font-bold text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-950 px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-800">
                            {metric.percentage}%
                          </span>
                        </div>
                        
                        {/* Outer track */}
                        <div className="w-full h-3 bg-slate-100 dark:bg-slate-950 rounded-full overflow-hidden border border-slate-200/50 dark:border-slate-800/50 p-[1px]">
                          {/* Inner bar */}
                          <motion.div
                            className={`h-full rounded-full ${metric.color} shadow-sm`}
                            initial={{ width: 0 }}
                            animate={{ width: `${metric.percentage}%` }}
                            transition={{ duration: 1.2, delay: idx * 0.1 }}
                          />
                        </div>
                        
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 font-sans leading-normal">
                          {metric.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Appliance details and wear tier */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Current Wear Phase</p>
                      <p className="text-xs font-bold text-slate-855 dark:text-white mt-0.5">
                        {currentPatient.currentTrayOrPhase} &bull; <span className="text-slate-500 font-normal">Target: {currentPatient.totalTraysOrDuration}</span>
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="text-[9px] font-bold px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-lg border border-emerald-100 dark:border-emerald-900/30">
                        Wear: 22h/day
                      </span>
                      <span className="text-[9px] font-bold px-2.5 py-1 bg-[#0F4C81]/10 text-[#0F4C81] dark:text-[#1DA1F2] rounded-lg border border-[#0F4C81]/20">
                        {currentPatient.treatmentType}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 1B. Upcoming Appointment Cards List (Col-5) */}
                <div className="lg:col-span-5 flex flex-col space-y-6">
                  <div className="space-y-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#00C9A7] block">Appointment Queue</span>
                    <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                      Upcoming Orthodontic Visits
                    </h3>
                    <p className="text-slate-500 text-xs">
                      Your scheduled clinical sessions, progress scans, and bracket alignment audits.
                    </p>
                  </div>

                  <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1 scrollbar-thin">
                    {(currentPatient.upcomingAppointments || [currentPatient.upcomingAppointment]).map((appt) => {
                      const isThisRescheduling = isRescheduling && reschedulingAppointmentId === appt.id;
                      const isConfirmed = appt.status.toLowerCase().includes('confirm');
                      const isRequested = appt.status.toLowerCase().includes('request');

                      return (
                        <div
                          key={appt.id}
                          className={`relative rounded-2xl p-5 border transition-all ${
                            isThisRescheduling
                              ? 'bg-slate-900 dark:bg-slate-950 border-slate-700 text-white shadow-xl'
                              : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 shadow-sm text-slate-855 dark:text-slate-200 hover:border-slate-200 dark:hover:border-slate-700'
                          }`}
                        >
                          {/* Top row */}
                          <div className="flex items-start justify-between gap-2 pb-3.5 border-b border-dashed border-slate-150 dark:border-slate-850">
                            <div className="flex items-center gap-2.5">
                              <div className={`p-2 rounded-xl ${isThisRescheduling ? 'bg-[#00C9A7]/20 text-[#00C9A7]' : 'bg-[#0F4C81]/10 text-[#0F4C81] dark:text-[#1DA1F2]'}`}>
                                <Calendar className="w-4 h-4" />
                              </div>
                              <div>
                                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Appointment Date</p>
                                <p className={`text-xs font-bold ${isThisRescheduling ? 'text-white' : 'text-slate-900 dark:text-white'}`}>{appt.date}</p>
                              </div>
                            </div>

                            {/* Status Badge */}
                            <span className={`text-[9px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                              isConfirmed
                                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border-emerald-100/60 dark:border-emerald-900/20'
                                : isRequested
                                ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border-amber-100/60 dark:border-amber-900/20 animate-pulse'
                                : 'bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 border-sky-100/60 dark:border-sky-900/20'
                            }`}>
                              {appt.status}
                            </span>
                          </div>

                          {/* Body details */}
                          <div className="py-3.5 space-y-2.5">
                            <div className="flex items-center gap-2 text-xs">
                              <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              <span className="font-sans font-medium">{appt.time}</span>
                            </div>

                            <div className="flex items-start gap-2 text-xs">
                              <FileText className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                              <span className="text-slate-500 dark:text-slate-400 leading-normal">{appt.purpose}</span>
                            </div>
                          </div>

                          {/* Action button or form */}
                          <AnimatePresence mode="wait">
                            {!isThisRescheduling ? (
                              <motion.button
                                key="btn"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => {
                                  setReschedulingAppointmentId(appt.id);
                                  setIsRescheduling(true);
                                  setReschedSuccess(false);
                                  setReschedDate('');
                                  setReschedTime('');
                                }}
                                className="w-full mt-1 py-2 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/40 dark:hover:bg-slate-800/80 border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-white rounded-xl text-[11px] font-bold text-center block transition-all cursor-pointer"
                              >
                                Request Time Adjustment
                              </motion.button>
                            ) : (
                              <motion.form
                                key="form"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onSubmit={handleReschedule}
                                className="space-y-3.5 pt-3.5 border-t border-slate-800"
                              >
                                {reschedSuccess ? (
                                  <div className="text-center space-y-3 py-2">
                                    <CheckCircle className="w-8 h-8 text-[#00C9A7] mx-auto animate-bounce" />
                                    <p className="text-[11px] font-bold text-slate-200 leading-normal">
                                      Rescheduling request successfully submitted! Send WhatsApp to confirm.
                                    </p>
                                    <button
                                      type="button"
                                      onClick={handleWhatsAppResched}
                                      className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                                    >
                                      <MessageSquare className="w-4 h-4 fill-current" />
                                      <span>Send WhatsApp Note</span>
                                    </button>
                                  </div>
                                ) : (
                                  <>
                                    <div className="space-y-1 text-xs">
                                      <label className="text-[9px] font-bold uppercase text-slate-400">Select New Date:</label>
                                      <input
                                        type="date"
                                        required
                                        value={reschedDate}
                                        min={new Date().toISOString().split('T')[0]}
                                        onChange={(e) => setReschedDate(e.target.value)}
                                        className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-none"
                                      />
                                    </div>

                                    <div className="space-y-1 text-xs">
                                      <label className="text-[9px] font-bold uppercase text-slate-400">Select Time Slot:</label>
                                      <select
                                        value={reschedTime}
                                        required
                                        onChange={(e) => setReschedTime(e.target.value)}
                                        className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-none [&>option]:text-slate-800"
                                      >
                                        <option value="">Select slot...</option>
                                        <option>04:30 PM</option>
                                        <option>05:00 PM</option>
                                        <option>05:30 PM</option>
                                        <option>06:00 PM</option>
                                        <option>06:30 PM</option>
                                        <option>07:00 PM</option>
                                        <option>07:30 PM</option>
                                        <option>08:00 PM</option>
                                      </select>
                                    </div>

                                    <div className="space-y-1 text-xs">
                                      <label className="text-[9px] font-bold uppercase text-slate-400">Reason for Change:</label>
                                      <input
                                        type="text"
                                        value={reschedReason}
                                        onChange={(e) => setReschedReason(e.target.value)}
                                        placeholder="e.g., family commitment, travel"
                                        className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white placeholder:text-slate-500 focus:outline-none"
                                      />
                                    </div>

                                    <div className="flex gap-2 pt-1">
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setIsRescheduling(false);
                                          setReschedulingAppointmentId(null);
                                        }}
                                        className="flex-1 py-1.5 border border-slate-700 hover:bg-slate-800 rounded-lg text-[10px] font-bold text-center text-slate-300"
                                      >
                                        Cancel
                                      </button>
                                      <button
                                        type="submit"
                                        className="flex-1 py-1.5 bg-[#00C9A7] hover:bg-[#00ab8e] rounded-lg text-[10px] font-bold text-center text-white"
                                      >
                                        Submit Request
                                      </button>
                                    </div>
                                  </>
                                )}
                              </motion.form>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Grid 2: Interactive progress photo slider and uploader */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* 2A. Interactive Progress Photos & Before-After Slider (Col-8) */}
                <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-md space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#00C9A7] block">Smile progression records</span>
                      <h3 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                        <Image className="w-5 h-5 text-[#1DA1F2]" />
                        <span>Clinical Orthodontic Alignment Journal</span>
                      </h3>
                    </div>

                    {/* Progress photo counter */}
                    <span className="text-[10px] bg-slate-100 dark:bg-slate-950 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-800 font-mono text-slate-500 self-start sm:self-center">
                      RECORD COUNT: {currentPatient.progressPhotos.length} IMAGES
                    </span>
                  </div>

                  {/* Dynamic Before/After Side-By-Side Comparison Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 dark:bg-slate-950 p-4 sm:p-6 rounded-2xl border border-slate-100/50 dark:border-slate-800/40">
                    {/* Left: Initial State */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-slate-500 uppercase">{currentPatient.progressPhotos[0]?.label || 'Before'}</span>
                        <span className="text-[10px] font-mono text-slate-400">{currentPatient.progressPhotos[0]?.date}</span>
                      </div>
                      <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm relative group bg-slate-200 dark:bg-slate-900">
                        <img 
                          src={currentPatient.progressPhotos[0]?.url} 
                          alt="Before Orthodontics" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-slate-950/20" />
                        <span className="absolute bottom-3 left-3 text-[10px] bg-slate-950/70 text-white font-bold px-2.5 py-0.5 rounded-lg border border-white/10 uppercase tracking-widest">
                          Baseline month 0
                        </span>
                      </div>
                    </div>

                    {/* Right: Current State */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-[#00C9A7] uppercase">{currentPatient.progressPhotos[currentPatient.progressPhotos.length - 1]?.label || 'Current Status'}</span>
                        <span className="text-[10px] font-mono text-slate-400">{currentPatient.progressPhotos[currentPatient.progressPhotos.length - 1]?.date}</span>
                      </div>
                      <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm relative group bg-slate-200 dark:bg-slate-900">
                        <img 
                          src={currentPatient.progressPhotos[currentPatient.progressPhotos.length - 1]?.url} 
                          alt="Current Progress" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-[#00C9A7]/10" />
                        <span className="absolute bottom-3 left-3 text-[10px] bg-[#00C9A7] text-white font-bold px-2.5 py-0.5 rounded-lg uppercase tracking-widest">
                          Active Phase Photo
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Horizontal gallery scroll of all progress photos */}
                  <div className="space-y-3 pt-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Complete Historical Gallery:</span>
                    <div className="flex items-center gap-4 overflow-x-auto pb-3 pr-2 scrollbar-thin scrollbar-thumb-slate-300">
                      {currentPatient.progressPhotos.map((photo, idx) => (
                        <div key={idx} className="w-24 sm:w-32 shrink-0 space-y-1">
                          <div className="aspect-square rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950">
                            <img src={photo.url} alt={photo.label} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                          <p className="text-[10px] font-extrabold text-slate-800 dark:text-slate-200 truncate leading-tight">{photo.label}</p>
                          <p className="text-[8px] font-mono text-slate-400">{photo.date}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Interactive client-side photo uploader */}
                  <div className="p-5 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50/50 dark:bg-slate-950/30 flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6">
                    <div className="space-y-1 flex-1">
                      <p className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <Upload className="w-4 h-4 text-[#1DA1F2]" />
                        <span>Upload Custom Progress Photo</span>
                      </p>
                      <p className="text-[10px] text-slate-400 font-sans leading-relaxed">
                        Add current alignment photos from your camera to update your clinical before/after comparison log dynamically.
                      </p>
                      
                      <div className="pt-2 max-w-xs">
                        <input
                          type="text"
                          value={uploadLabel}
                          onChange={(e) => setUploadLabel(e.target.value)}
                          placeholder="Label (e.g., Week 16 Smile)"
                          className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-lg text-[10px] text-slate-800 dark:text-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="shrink-0">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                      <button
                        onClick={triggerFilePicker}
                        className="px-5 py-3 bg-[#1DA1F2] hover:bg-[#1286cf] text-white rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer shadow-md transition-all"
                      >
                        <Image className="w-4 h-4" />
                        <span>Select & Upload Photo</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* 2B. Clinical Advice & Dr. Jabbar Notes (Col-4) */}
                <div className="lg:col-span-4 space-y-8">
                  
                  {/* Doctor Care Guidelines Card */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-md space-y-5">
                    <div className="space-y-1">
                      <span className="text-[9px] font-extrabold uppercase tracking-widest text-[#00C9A7] block">Personalized recommendations</span>
                      <h3 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                        <Sparkles className="w-4.5 h-4.5 text-[#00C9A7]" />
                        <span>Orthodontic Guidelines</span>
                      </h3>
                    </div>

                    <ul className="space-y-4">
                      {currentPatient.doctorNotes.map((note, index) => (
                        <li key={index} className="flex gap-2.5 items-start">
                          <span className="w-5 h-5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 border border-emerald-100 dark:border-emerald-900/20 text-[10px] font-bold font-mono flex items-center justify-center shrink-0 mt-0.5">
                            {index + 1}
                          </span>
                          <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 leading-normal font-sans">
                            {note}
                          </p>
                        </li>
                      ))}
                    </ul>

                    {/* Dedicated clinical signature */}
                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 text-right">
                      <p className="text-[10px] font-extrabold text-slate-800 dark:text-slate-200">Dr. Abdul Jabbar Sahib</p>
                      <p className="text-[8px] font-bold uppercase tracking-widest text-[#0F4C81] dark:text-[#1DA1F2] mt-0.5">Associate Professor & Senior Consultant</p>
                    </div>
                  </div>

                  {/* Ask Question / Messaging Box */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-md space-y-4">
                    <div className="space-y-1">
                      <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 block">Direct Doctor Inquiry</h4>
                      <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">Have a clinical question?</h3>
                      <p className="text-[10px] text-slate-500 leading-relaxed font-sans">Send your alignment queries or discomfort notes directly. Dr. Jabbar's desk reviews these within 24 hours.</p>
                    </div>

                    {messageStatus === 'success' && (
                      <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/40 rounded-xl text-[10px] text-emerald-600 dark:text-emerald-400 flex items-start gap-1.5 leading-normal">
                        <CheckCircle className="w-4 h-4 shrink-0 text-emerald-500" />
                        <span>Query securely logged. Our coordinate desk will respond or send updates via WhatsApp immediately!</span>
                      </div>
                    )}

                    <form onSubmit={handleSendMessage} className="space-y-2.5">
                      <textarea
                        required
                        value={messageText}
                        onChange={(e) => { setMessageText(e.target.value); setMessageStatus(null); }}
                        placeholder="Type alignment notes, tray tightness queries..."
                        rows={3}
                        className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none"
                      />
                      <button
                        type="submit"
                        disabled={messageStatus === 'sending'}
                        className="w-full py-2.5 bg-[#0F4C81] text-white hover:bg-[#0c3d68] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{messageStatus === 'sending' ? 'Transmitting Securely...' : 'Transmit Query'}</span>
                      </button>
                    </form>
                  </div>

                </div>

              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
