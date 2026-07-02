import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ChevronLeft, ChevronRight, Play, Pause, Printer, FileText, CheckCircle2, 
  Layers, ShieldCheck, HeartPulse, Sparkles, Laptop, BookOpen, Clock, 
  Phone, Mail, ArrowRight, Award, Server, Check, Users, RefreshCw
} from "lucide-react";

// MetaWave Innovations Logo rendered beautifully in SVG with glowing gradients and circuit nodes
export function MetaWaveLogo({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 200 200" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Glow and color gradients */}
        <linearGradient id="metaWaveGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#059669" /> {/* Emerald 600 */}
          <stop offset="50%" stopColor="#10B981" /> {/* Emerald 500 */}
          <stop offset="100%" stopColor="#34D399" /> {/* Emerald 400 */}
        </linearGradient>
        <filter id="glow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#10B981" floodOpacity="0.25" />
        </filter>
      </defs>

      {/* Group with subtle shadow */}
      <g filter="url(#glow)">
        {/* Chevron 1 - Left Peak */}
        <path 
          d="M30 145 L70 95 L110 145 L90 145 L70 120 L50 145 Z" 
          fill="url(#metaWaveGrad)" 
          opacity="0.8"
        />

        {/* Chevron 2 - Right Peak */}
        <path 
          d="M90 145 L130 95 L170 145 L150 145 L130 120 L110 145 Z" 
          fill="url(#metaWaveGrad)" 
          opacity="0.8"
        />

        {/* Chevron 3 - Center Higher Peak */}
        <path 
          d="M60 115 L100 65 L140 115 L120 115 L100 90 L80 115 Z" 
          fill="url(#metaWaveGrad)"
        />

        {/* Outer Tech Circle Node Accent */}
        <circle cx="100" cy="115" r="5" fill="#34D399" />
        
        {/* Circuit board traces stylized inside the SVGs */}
        <path d="M100 115 L100 135" stroke="#A7F3D0" strokeWidth="2" strokeDasharray="2,2" />
        <circle cx="100" cy="135" r="3" fill="#A7F3D0" />

        <path d="M70 120 L70 138" stroke="#A7F3D0" strokeWidth="1.5" strokeDasharray="2,2" />
        <circle cx="70" cy="138" r="2.5" fill="#A7F3D0" />

        <path d="M130 120 L130 138" stroke="#A7F3D0" strokeWidth="1.5" strokeDasharray="2,2" />
        <circle cx="130" cy="138" r="2.5" fill="#A7F3D0" />
      </g>
    </svg>
  );
}

interface Slide {
  id: number;
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

export default function ProposalPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [viewMode, setViewMode] = useState<"deck" | "document">("deck");

  const slides: Slide[] = [
    {
      id: 0,
      title: "Proposal Presentation",
      subtitle: "Enhancing Dr. Jabbar's Online Presence",
      icon: <Layers className="w-5 h-5 text-emerald-500" />,
      content: (
        <div className="flex flex-col items-center justify-center text-center h-full max-w-3xl mx-auto space-y-6">
          <div className="animate-bounce">
            <MetaWaveLogo className="w-24 h-24 sm:w-28 sm:h-28" />
          </div>
          <div className="space-y-2">
            <h1 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white uppercase tracking-wider">
              METAWAVE INNOVATIONS
            </h1>
            <p className="text-xs sm:text-sm font-bold text-emerald-600 dark:text-emerald-400 tracking-widest uppercase">
              Premium Digital Solutions for Healthcare Leaders in Pakistan
            </p>
          </div>

          <div className="py-4 border-y border-slate-150 dark:border-slate-800 w-full space-y-2">
            <h2 className="text-lg sm:text-3xl font-black text-slate-900 dark:text-white uppercase leading-tight font-display">
              Enhancing Dr. Jabbar's Online Presence
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">
              Step-by-Step Proposal for a Modern, High-Trust Patient Portal
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-[11px] text-slate-400 uppercase font-black tracking-widest w-full">
            <div className="bg-slate-50 dark:bg-slate-900/40 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
              <span className="text-slate-400 block font-normal text-[9px] mb-0.5">Prepared For:</span>
              <span className="text-slate-800 dark:text-white font-extrabold">Dr. Abdul Jabbar Sahib</span>
            </div>
            <div className="bg-slate-50 dark:bg-slate-900/40 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
              <span className="text-slate-400 block font-normal text-[9px] mb-0.5">Submitted By:</span>
              <span className="text-slate-800 dark:text-white">MetaWave Team</span>
            </div>
            <div className="bg-slate-50 dark:bg-slate-900/40 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
              <span className="text-slate-400 block font-normal text-[9px] mb-0.5">Special Reference:</span>
              <span className="text-emerald-600 dark:text-emerald-400">Raheela Chand</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 1,
      title: "1. Introduction to MetaWave",
      subtitle: "Who We Are & What We Believe In",
      icon: <HeartPulse className="w-5 h-5 text-emerald-500" />,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center h-full">
          <div className="space-y-4">
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 text-[10px] font-extrabold uppercase tracking-wider">
              Aoa Dr. Sahib, Welcome to MetaWave
            </span>
            <h3 className="text-lg sm:text-2xl font-black text-[#0F4C81] dark:text-[#1DA1F2] leading-tight uppercase font-display">
              Your Trusted Digital Growth Partners
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
              Respected Dr. Sahib, at **MetaWave Innovations**, we do not build ordinary templates. We design custom-tailored dental websites and portals that help outstanding clinicians stand out, build solid patient trust, and simplify daily clinic bookings.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
              We focus on absolute speed, local language cues, mobile-first layouts, and robust security. This ensures your visitors have a smooth experience, leading to higher booking rates.
            </p>
          </div>
          <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl space-y-4">
            <h4 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider">Our Brand Promise to You</h4>
            <div className="space-y-3">
              {[
                { title: "Patient-First Ease of Use", desc: "Making it extremely simple for parents, elderly patients, and mobile users to get details in 1-click." },
                { title: "Solid Credibility Signaling", desc: "Prominently showcasing your PMDC license, gold medals, and academic stature." },
                { title: "Direct Contact Pathways", desc: "Giving patients straightforward options to book appointments directly via phone, form, or WhatsApp." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-2.5">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-600 shrink-0 mt-0.5">
                    <Check className="w-3 h-3" />
                  </div>
                  <div>
                    <h5 className="text-xs font-extrabold text-slate-800 dark:text-white">{item.title}</h5>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: "2. Your Stature & Audience",
      subtitle: "Aligning with Dr. Jabbar's Stature",
      icon: <Award className="w-5 h-5 text-emerald-500" />,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center h-full">
          {/* Left Column: Real Portrait of Dr. Jabbar */}
          <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shadow shrink-0 border border-white dark:border-slate-800">
              <img
                src="/src/assets/images/dr_abdul_jabbar_1782767720571.jpg"
                alt="Dr. Abdul Jabbar portrait"
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-1">
              <span className="text-[9px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">Clinical Lead</span>
              <h4 className="text-xs sm:text-sm font-extrabold text-slate-800 dark:text-white">Dr. Abdul Jabbar Sahib</h4>
              <p className="text-[10px] text-slate-500 leading-snug">
                Associate Professor of Orthodontics, LUMHS<br/>
                BDS, FCPS (Orthodontics), FFD RCSI (Ireland)
              </p>
            </div>
          </div>

          {/* Right Column: Narrative content */}
          <div className="space-y-3">
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 text-[10px] font-extrabold uppercase tracking-wider">
              Local Audience Demographics
            </span>
            <h3 className="text-sm sm:text-base font-black text-[#0F4C81] dark:text-[#1DA1F2] uppercase tracking-tight">
              Reassuring Patients All Across Sindh
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Dr. Sahib, your website must reflect your immense stature. We aim to reassure families traveling from **Latifabad, Qasimabad, Mirpurkhas**, and interior Sindh that they are in the safest, most experienced hands in Saddar, Hyderabad.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1 text-[9px] font-black uppercase">
              <span className="bg-emerald-500/10 text-emerald-600 px-2 py-0.5 rounded">LUMHS Academics</span>
              <span className="bg-emerald-500/10 text-emerald-600 px-2 py-0.5 rounded">Dublin FFD RCSI</span>
              <span className="bg-emerald-500/10 text-emerald-600 px-2 py-0.5 rounded">Saddar, Hyd</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: "3. Website Vision & Goals",
      subtitle: "What We Achieve Together",
      icon: <Sparkles className="w-5 h-5 text-emerald-500" />,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch h-full">
          {[
            {
              title: "Establish Absolute Trust",
              desc: "Showcasing your real clinical credentials, PMDC registration number, and actual clinic pictures so families know they are dealing with the genuine specialist.",
              metric: "100% Genuine Clinical Authority"
            },
            {
              title: "Simplify Patient Bookings",
              desc: "An easy booking system that lets patient families request appointment slots and receive prompt call-backs smoothly on mobile.",
              metric: "Zero Friction Patient Growth"
            },
            {
              title: "Educate Patient Families",
              desc: "Providing straightforward, jargon-free information on aligners, metallic/ceramic braces, and jaw treatments to help patients make informed decisions.",
              metric: "Authentic Dental Resource"
            }
          ].map((goal, idx) => (
            <div key={idx} className="bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl flex flex-col justify-between space-y-3">
              <div className="space-y-2">
                <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-600 text-xs font-bold shrink-0">
                  0{idx + 1}
                </span>
                <h4 className="text-xs sm:text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider">{goal.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{goal.desc}</p>
              </div>
              <div className="text-[10px] font-black tracking-widest text-emerald-600 dark:text-emerald-400 uppercase bg-emerald-500/5 py-1 px-2.5 rounded-lg border border-emerald-500/10 text-center">
                {goal.metric}
              </div>
            </div>
          ))}
        </div>
      )
    },
    {
      id: 4,
      title: "4. Key Website Features",
      subtitle: "Comprehensive Digital Elements",
      icon: <Laptop className="w-5 h-5 text-emerald-500" />,
      content: (
        <div className="space-y-4 h-full flex flex-col justify-center">
          <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-widest text-center">
            Designed Architecture & Interactive Features
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { title: "Bento Homepage Layout", desc: "Beautiful main page showing your clinic timings, direct contact details, and locations clearly." },
              { title: "Interactive Patient Portal", desc: "Secure section where patients can login, view their orthodontic treatment plans, track progress photos, and manage appointments." },
              { title: "Bilingual Landmark Support", desc: "Clear landmark navigation (Saddar near State Bank, Hyderabad) to help patient families find the center easily." },
              { title: "AI-Powered FAQs", desc: "A smart Q&A updates panel that answers common patient queries on braces, aligners, and appointments instantly." }
            ].map((feature, idx) => (
              <div key={idx} className="bg-slate-50 dark:bg-slate-900/40 border border-slate-200/40 dark:border-slate-800/40 p-4 rounded-2xl space-y-2">
                <span className="text-[10px] font-black text-emerald-500 block">MODULE 0{idx + 1}</span>
                <h4 className="text-xs font-extrabold text-slate-800 dark:text-white uppercase">{feature.title}</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      id: 5,
      title: "5. Design & UX Philosophy",
      subtitle: "Welcoming Clinical Aesthetics",
      icon: <BookOpen className="w-5 h-5 text-emerald-500" />,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center h-full">
          <div className="space-y-4">
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 text-[10px] font-extrabold uppercase tracking-wider">
              Aesthetics & Rhythm
            </span>
            <h3 className="text-lg sm:text-2xl font-black text-[#0F4C81] dark:text-[#1DA1F2] leading-tight uppercase font-display">
              Clean, Honest and Dignified Design
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              We completely avoid confusing tech-jargon or fake animated logging lines. We believe a doctor's website must feel warm, welcoming, and represent dignified clinical truth.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              We use a premium light-slate palette, generous negative space, spacious typography, and elegant transitions that look highly professional on both computer screens and mobile phones.
            </p>
          </div>
          <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl space-y-4">
            <h4 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider">Typography & Styling Pairing</h4>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center border-b border-slate-150 dark:border-slate-800 pb-2">
                <span className="font-bold text-slate-500">Display Headings:</span>
                <span className="font-mono bg-white dark:bg-slate-950 px-2 py-0.5 rounded text-[10px] border border-slate-200 dark:border-slate-800">Space Grotesk</span>
              </div>
              <div className="flex justify-between items-center border-b border-slate-150 dark:border-slate-800 pb-2">
                <span className="font-bold text-slate-500">Body Typography:</span>
                <span className="font-sans bg-white dark:bg-slate-950 px-2 py-0.5 rounded text-[10px] border border-slate-200 dark:border-slate-800">Inter Regular & Medium</span>
              </div>
              <div className="flex justify-between items-center border-b border-slate-150 dark:border-slate-800 pb-2">
                <span className="font-bold text-slate-500">Micro Tech Data:</span>
                <span className="font-mono bg-white dark:bg-slate-950 px-2 py-0.5 rounded text-[10px] border border-slate-200 dark:border-slate-800">JetBrains Mono</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-slate-500">Primary Colors:</span>
                <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300">Slate, Emerald & Cobalt</span>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 6,
      title: "6. Technology & Security",
      subtitle: "Modern, Secure and High-Performance Setup",
      icon: <Server className="w-5 h-5 text-emerald-500" />,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center h-full">
          <div className="space-y-4">
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 text-[10px] font-extrabold uppercase tracking-wider">
              High-Speed Architecture
            </span>
            <h3 className="text-lg sm:text-2xl font-black text-[#0F4C81] dark:text-[#1DA1F2] leading-tight uppercase font-display">
              Super-Fast Website on All Networks
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Our website is built using **modern React & Vite framework** to ensure your patients experience zero loading delay. It is optimized to work beautifully on mobile phones even with slow 3G/4G connections.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              We also integrate a secure database for patient logins. All contact forms and patient data are fully encrypted with dual-layer safety to guarantee complete confidentiality.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 text-[11px]">
            <div className="bg-slate-50 dark:bg-slate-900/40 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800">
              <h4 className="font-black text-slate-800 dark:text-white uppercase mb-1">Mobile Optimization</h4>
              <p className="text-[10px] text-slate-500 leading-relaxed">Tailored to load instantly on any mobile browser or standard local internet.</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-900/40 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800">
              <h4 className="font-black text-slate-800 dark:text-white uppercase mb-1">Smooth Scrolling</h4>
              <p className="text-[10px] text-slate-500 leading-relaxed">Elegant transitions that look incredibly premium and easy to navigate.</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-900/40 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800">
              <h4 className="font-black text-slate-800 dark:text-white uppercase mb-1">Secure Patient Login</h4>
              <p className="text-[10px] text-slate-500 leading-relaxed">Robust security to keep patient photographs and treatment plans private.</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-900/40 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800">
              <h4 className="font-black text-slate-800 dark:text-white uppercase mb-1">Robust Hosting</h4>
              <p className="text-[10px] text-slate-500 leading-relaxed">Hosted on state-of-the-art secure cloud infrastructure for near 100% uptime.</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 7,
      title: "7. Content Strategy",
      subtitle: "Empathetic, Clear and Localized for Hyderabad",
      icon: <Users className="w-5 h-5 text-emerald-500" />,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center h-full">
          <div className="space-y-4">
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 text-[10px] font-extrabold uppercase tracking-wider">
              Copywriting & Local Resonance
            </span>
            <h3 className="text-lg sm:text-2xl font-black text-[#0F4C81] dark:text-[#1DA1F2] leading-tight uppercase font-display">
              Empathetic Copy in Simple & Polite Language
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              We focus on parents, young professionals, and students. Instead of intimidating them with complex medical terms, we explain treatments in polite, gentle, and comforting terms that put families at ease.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              We use highly professional, polite local English paired with clear landmark guides (e.g., *'Saddar, Hyderabad - near State Bank'*) so patients can book and find you without any confusion.
            </p>
          </div>
          <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl space-y-3">
            <h4 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider">Key Content Highlights</h4>
            <div className="space-y-2.5 text-[11px]">
              <div className="p-2.5 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-xl">
                <span className="font-black text-[#00C9A7]">01. Friendly Pediatric Guide:</span> Reassuring mothers and parents about modern, pain-free teeth alignment for children.
              </div>
              <div className="p-2.5 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-xl">
                <span className="font-black text-[#00C9A7]">02. Complete Trust Factors:</span> Highlighting your gold medals, FCPS fellowship, and Associate Professor position at LUMHS.
              </div>
              <div className="p-2.5 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-xl">
                <span className="font-black text-[#00C9A7]">03. Perfect Landmark Coordinates:</span> Clear driving directions so families coming from Latifabad or Mirpurkhas find the clinic immediately.
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 8,
      title: "8. Step-by-Step Project Plan",
      subtitle: "Simple 5-Step Process to Go Live",
      icon: <Clock className="w-5 h-5 text-emerald-500" />,
      content: (
        <div className="space-y-4 h-full flex flex-col justify-center">
          <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-widest text-center">
            MetaWave Innovations Lifecycle & Milestones
          </h3>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 dark:bg-slate-800 -translate-y-1/2 hidden md:block" />
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative z-10">
              {[
                { phase: "Discover", title: "Discussions & Timings", desc: "Understanding your LUMHS academic schedules and ideal clinic timings." },
                { phase: "Design", title: "Layout Blueprints", desc: "Designing custom color themes and page layout wireframes." },
                { phase: "Build", title: "Website Coding", desc: "Developing the pages and secure patient login dashboard beautifully." },
                { phase: "Review", title: "Review & Feedback", desc: "Polishing clinical copy, testing secure forms, and adding final tweaks." },
                { phase: "Launch", title: "Going Live!", desc: "Setting up your official domain and registering with Google search." }
              ].map((step, i) => (
                <div key={i} className="bg-white dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl space-y-2 text-center shadow-sm">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-600 text-xs font-bold uppercase">
                    {i + 1}
                  </span>
                  <div className="text-[9px] font-black text-emerald-500 uppercase tracking-wider">{step.phase}</div>
                  <h4 className="text-xs font-extrabold text-slate-800 dark:text-white">{step.title}</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    },
    {
      id: 9,
      title: "9. Dedicated Maintenance",
      subtitle: "Keeping Your Website Fast & Secure",
      icon: <ShieldCheck className="w-5 h-5 text-emerald-500" />,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center h-full">
          <div className="space-y-4">
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 text-[10px] font-extrabold uppercase tracking-wider">
              Continuous Care
            </span>
            <h3 className="text-lg sm:text-2xl font-black text-[#0F4C81] dark:text-[#1DA1F2] leading-tight uppercase font-display">
              Durable Support & Continuous Care
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Just like a clinical facility, your digital portal needs regular care. We handle all technical updates, domain renewals, secure backups, and software tuning 24/7.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              We provide rapid content adjustments (such as updating your clinic timings during Ramadan or adding new academic achievements) completely free of friction.
            </p>
          </div>
          <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl space-y-4">
            <h4 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider">Post-Launch Support</h4>
            <div className="space-y-3">
              {[
                { title: "Weekly Health Checks", desc: "Verifying form delivery, server response, and WhatsApp chat links." },
                { title: "Instant Content Tweaks", desc: "Fast adjustments to address coordinates, holiday timings, or fee plans." },
                { title: "Continuous Security Audits", desc: "Setting up SSL certificates, securing patient data, and monitoring uptime." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-2.5">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-600 shrink-0 mt-0.5">
                    <Check className="w-3 h-3" />
                  </div>
                  <div>
                    <h5 className="text-xs font-extrabold text-slate-800 dark:text-white">{item.title}</h5>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    },
    {
      id: 10,
      title: "10. Investment & Packages",
      subtitle: "Aoa Dr. Sahib, Clear and Affordable Offers for You",
      icon: <Layers className="w-5 h-5 text-emerald-500" />,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch h-full">
          {/* Package 1: Basic Launch */}
          <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Option A</span>
                  <h3 className="text-sm sm:text-base font-black text-[#0F4C81] dark:text-[#1DA1F2] uppercase">Essential Clinical Web</h3>
                </div>
                <div className="text-right">
                  <span className="text-[8px] bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 block px-1.5 py-0.5 rounded font-bold uppercase mb-1">Discounted | Original (cutted)</span>
                  <div className="flex flex-col items-end">
                    <span className="text-xs text-slate-400 dark:text-slate-500 line-through">65K (cutted)</span>
                    <span className="text-base sm:text-lg font-black text-emerald-600 dark:text-emerald-400">opt A : 45K</span>
                  </div>
                </div>
              </div>
              
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                An elegant, professional clinical presentation portfolio website tailored to build solid patient trust for Dr. Jabbar in Saddar and greater Hyderabad.
              </p>
              <p className="text-[11.5px] font-bold text-emerald-600 dark:text-emerald-400">
                ⭐ No Admin Panel required, max 5 pages, 2 design revisions. Perfect for an outstanding digital clinic card.
              </p>

              <div className="border-t border-slate-100 dark:border-slate-800/80 pt-3 space-y-2">
                {[
                  "Max 5 Clean-Engineered Pages",
                  "No Admin Panel (Fast Static Code)",
                  "2 Full Design & Content Revisions",
                  "Direct Patient Contact & Scheduling Form",
                  "Bilingual Sindh Region Landmarks Support",
                  "Full SEO & Mobile-First Loading Speed"
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-2 text-[10px] text-slate-600 dark:text-slate-400">
                    <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-150/40 dark:border-slate-800/40 mt-4 flex items-center justify-between">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Timeline: 5-7 Days</span>
              <span className="text-[9px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded font-black uppercase">Standard Tier</span>
            </div>
          </div>

          {/* Package 2: Premium Hub */}
          <div className="bg-[#0b241b] dark:bg-emerald-950/20 border-2 border-emerald-500/40 rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden shadow-lg shadow-emerald-500/5">
            {/* Recommended Corner Badge */}
            <div className="absolute top-0 right-0 bg-emerald-500 text-slate-900 text-[8px] font-black uppercase tracking-widest py-1 px-4 rounded-bl-xl">
              Recommended Choice
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">Option B</span>
                  <h3 className="text-sm sm:text-base font-black text-white uppercase tracking-tight">Enterprise Clinical Hub</h3>
                </div>
                <div className="text-right">
                  <span className="text-[8px] bg-emerald-500/20 text-emerald-300 block px-1.5 py-0.5 rounded font-bold uppercase mb-1">Discounted | Original (cutted)</span>
                  <div className="flex flex-col items-end">
                    <span className="text-xs text-emerald-400/60 line-through">99K (cutted)</span>
                    <span className="text-base sm:text-lg font-black text-emerald-400">opt B : 70K</span>
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-slate-300 dark:text-slate-300 leading-relaxed">
                A highly comprehensive, multi-page clinical portal with a secure, dedicated patient login section, orthodontic progress photo slider, and upcoming appointments manager.
              </p>
              <p className="text-[11.5px] font-bold text-emerald-300">
                🎁 Includes: After Package Support for 3 months feature at 50% fee discount due to reference with opt B 70K!
              </p>

              <div className="border-t border-emerald-500/20 pt-3 space-y-2">
                {[
                  "7 or More Pages as per clinical need",
                  "Dedicated Secure Patient Login Section",
                  "Orthodontic Treatment Metrics & Progress Bars",
                  "Interactive Progress Photo Slider & Uploader",
                  "Upcoming Appointment Cards & Rescheduling",
                  "Advanced 3D Smile Scan Booking flow",
                  "Post-Launch Server Tuning & Security Upgrades",
                  "3-Month Post-Launch Support (50% fee discount due to reference)"
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-2 text-[10px] text-slate-200 dark:text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className={`font-medium ${i === 7 ? "text-emerald-300 font-extrabold" : ""}`}>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-emerald-500/20 mt-4 flex items-center justify-between">
              <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest">Timeline: 10-12 Days</span>
              <span className="text-[9px] bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded font-black uppercase tracking-widest">High-Trust Tier</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 11,
      title: "11. Ready to Start? Next Steps",
      subtitle: "Simple Process to Close the Deal",
      icon: <ArrowRight className="w-5 h-5 text-emerald-500" />,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center h-full">
          {/* Action roadmap steps */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs font-black text-[#0F4C81] dark:text-[#1DA1F2] uppercase tracking-wider">
              Immediate Deal Execution Roadmap
            </h3>
            <div className="space-y-3">
              {[
                { step: "01", title: "Select Your Preferred Option", desc: "Choose Option A (45K) for the static site or Option B (70K) for the clinical portal with Admin panel." },
                { step: "02", title: "Share Professional Assets", desc: "Share Dr. Jabbar Sahib's high-res clinical photos, timing details, and official academic profile details." },
                { step: "03", title: "Launch & Support Handover", desc: "We deploy the website fully live on your official domain and hand over the 3-month support panel." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-3 bg-slate-50 dark:bg-slate-900/40 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 text-xs font-black shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-800 dark:text-white uppercase">{item.title}</h4>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Official Founder & CEO Signature Block */}
          <div className="md:col-span-2 bg-slate-50 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/60 p-5 rounded-2xl flex flex-col justify-between h-full space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <MetaWaveLogo className="w-10 h-10" />
                <div>
                  <span className="text-[8px] font-black text-emerald-500 block">AUTHORIZED SIGNATURE</span>
                  <h4 className="text-[10px] font-black text-slate-800 dark:text-white uppercase tracking-wider">METAWAVE INNOVATIONS</h4>
                </div>
              </div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">
                We are fully prepared to elevate Dr. Jabbar Sahib's clinical brand into Hyderabad's premier orthodontic digital resource. Let's build a trusted platform together.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200/50 dark:border-slate-800/80 space-y-1">
              <div className="font-mono text-xs italic font-black text-emerald-600 dark:text-emerald-400">
                /s/ MetaWave Founder and CEO
              </div>
              <div className="text-[10px] font-black text-slate-800 dark:text-white uppercase">
                MetaWave Innovations
              </div>
              <div className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">
                Founder and CEO
              </div>
            </div>
          </div>
        </div>
      )
    },
  ];

  // Autoplay Timer
  useEffect(() => {
    let timer: any;
    if (isPlaying && viewMode === "deck") {
      timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 5500);
    }
    return () => clearInterval(timer);
  }, [isPlaying, viewMode, slides.length]);

  // Keyboard navigation listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (viewMode !== "deck") return;
      if (e.key === "ArrowRight") {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      } else if (e.key === "ArrowLeft") {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [viewMode, slides.length]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8 transition-colors duration-300 relative print:bg-white print:p-0">
      
      {/* 
        Custom styles injected for standard Print Layout. 
        When user triggers Print, we hide everything except the print slides 
        and scale them to fit standard landscape/portrait page margins beautifully.
      */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #print-area, #print-area * {
            visibility: visible;
          }
          #print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            background: white !important;
            color: black !important;
          }
          .print-card-break {
            page-break-after: always;
            break-after: page;
            border: none !important;
            box-shadow: none !important;
            background: white !important;
            padding: 30px !important;
            margin: 0 !important;
            width: 100% !important;
            height: 100vh !important;
            display: flex !important;
            flex-direction: column !important;
            justify-content: center !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      <div className="max-w-7xl mx-auto space-y-6 no-print">
        
        {/* Top bar with Branding, Back Button, and Layout toggle */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 p-4 rounded-3xl shadow-sm">
          
          <div className="flex items-center gap-3">
            <MetaWaveLogo className="w-11 h-11 shrink-0" />
            <div>
              <span className="text-[10px] uppercase font-black tracking-widest text-emerald-600 dark:text-emerald-400 block">
                MetaWave Proposal
              </span>
              <h2 className="text-xs sm:text-sm font-black text-slate-800 dark:text-white uppercase">
                Proposal Presentation Viewer
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            
            {/* Slide / All Document toggle */}
            <div className="bg-slate-100 dark:bg-slate-950 p-1 rounded-xl border border-slate-200/50 dark:border-slate-800/50 flex gap-1">
              <button
                onClick={() => setViewMode("deck")}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all uppercase cursor-pointer ${
                  viewMode === "deck"
                    ? "bg-white dark:bg-slate-900 text-slate-800 dark:text-white shadow-sm"
                    : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                }`}
              >
                Interactive Deck
              </button>
              <button
                onClick={() => setViewMode("document")}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all uppercase cursor-pointer ${
                  viewMode === "document"
                    ? "bg-white dark:bg-slate-900 text-slate-800 dark:text-white shadow-sm"
                    : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                }`}
              >
                All Slides
              </button>
            </div>

            {/* Print / PDF Trigger */}
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-[10px] font-bold uppercase transition-all shadow-md cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print PDF</span>
            </button>

          </div>

        </div>

        {viewMode === "deck" ? (
          /* ==================================== */
          /* INTERACTIVE SLIDE DECK DISPLAY MODE  */
          /* ==================================== */
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
            
            {/* Sidebar with Navigation index of Slides */}
            <div className="lg:col-span-1 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-3xl p-4 space-y-2">
              <h3 className="text-[10px] uppercase font-black text-slate-400 tracking-wider px-2 mb-3">
                Presentation Outline
              </h3>
              <div className="space-y-1 max-h-[460px] overflow-y-auto pr-1">
                {slides.map((slide, i) => (
                  <button
                    key={slide.id}
                    onClick={() => {
                      setCurrentSlide(i);
                      setIsPlaying(false);
                    }}
                    className={`w-full text-left p-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2.5 cursor-pointer border ${
                      currentSlide === i
                        ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400"
                        : "bg-transparent border-transparent text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                    }`}
                  >
                    <span className="shrink-0">{slide.icon}</span>
                    <span className="truncate">{slide.title}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Center Area: Active Slide Visual Stage */}
            <div className="lg:col-span-3 space-y-4">
              
              <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-3xl shadow-xl overflow-hidden min-h-[480px] flex flex-col justify-between relative">
                
                {/* Honeycomb grid tech pattern background */}
                <div 
                  className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02] pointer-events-none" 
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='30' height='30' viewBox='0 0 30 30' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M15 0 L30 8.66 L30 26 L15 34.64 L0 26 L0 8.66 Z' fill='none' stroke='%23000' stroke-width='1'/%3E%3C/svg%3E")`,
                    backgroundSize: '24px 24px'
                  }}
                />

                {/* Ambient dynamic glows behind active content */}
                <div className="absolute -top-12 -right-12 w-64 h-64 bg-emerald-500/5 dark:bg-emerald-500/3 blur-3xl rounded-full pointer-events-none" />

                {/* Header bar of the active slide */}
                <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800/80 flex items-center justify-between relative z-10 bg-slate-50/50 dark:bg-slate-900/30">
                  <div className="flex items-center gap-2.5">
                    <span className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {slides[currentSlide].icon}
                    </span>
                    <div>
                      <h3 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider">
                        {slides[currentSlide].title}
                      </h3>
                      {slides[currentSlide].subtitle && (
                        <p className="text-[10px] text-slate-400 uppercase tracking-widest font-extrabold">
                          {slides[currentSlide].subtitle}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md">
                    SLIDE {currentSlide + 1} OF {slides.length}
                  </span>
                </div>

                {/* Content area with transitions */}
                <div className="p-6 sm:p-10 flex-1 flex flex-col justify-center relative z-10">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSlide}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="h-full"
                    >
                      {slides[currentSlide].content}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Footer status bar of slide */}
                <div className="px-6 py-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[9px] uppercase tracking-wider font-extrabold text-slate-400 relative z-10 bg-slate-50/50 dark:bg-slate-900/10">
                  <span>MetaWave Innovations &copy; 2026</span>
                  <span className="text-emerald-500">Based on reference by Raheela Chand</span>
                  <span>Confidential Proposal</span>
                </div>

              </div>

              {/* Deck Navigation Controls */}
              <div className="flex items-center justify-between bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 p-4 rounded-2xl shadow-sm">
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
                      setIsPlaying(false);
                    }}
                    className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-all cursor-pointer"
                    title="Previous slide"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      setCurrentSlide((prev) => (prev + 1) % slides.length);
                      setIsPlaying(false);
                    }}
                    className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-all cursor-pointer"
                    title="Next slide"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Play/Pause Autoplay indicator */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all cursor-pointer ${
                      isPlaying 
                        ? "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20" 
                        : "border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                    }`}
                  >
                    {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                    <span>{isPlaying ? "Autoplay On" : "Autoplay"}</span>
                  </button>

                  <div className="flex gap-1.5">
                    {slides.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setCurrentSlide(idx);
                          setIsPlaying(false);
                        }}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          currentSlide === idx ? "w-6 bg-emerald-500" : "w-2 bg-slate-200 dark:bg-slate-800"
                        }`}
                        aria-label={`Go to slide ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>

              </div>

            </div>

          </div>
        ) : (
          /* ==================================== */
          /* VERTICAL DOCUMENT LIST SCROLL VIEW   */
          /* ==================================== */
          <div className="space-y-8">
            {slides.map((slide, idx) => (
              <div 
                key={slide.id} 
                className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-3xl overflow-hidden p-6 sm:p-10 relative min-h-[420px] flex flex-col justify-between shadow-sm"
              >
                {/* Honeycomb overlay background */}
                <div 
                  className="absolute inset-0 opacity-[0.02] pointer-events-none" 
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='30' height='30' viewBox='0 0 30 30' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M15 0 L30 8.66 L30 26 L15 34.64 L0 26 L0 8.66 Z' fill='none' stroke='%23000' stroke-width='1'/%3E%3C/svg%3E")`,
                    backgroundSize: '24px 24px'
                  }}
                />

                <div className="border-b border-slate-100 dark:border-slate-800/80 pb-4 mb-6 flex justify-between items-center relative z-10">
                  <div className="flex items-center gap-2.5">
                    <span className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {slide.icon}
                    </span>
                    <div>
                      <h3 className="text-xs sm:text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider">
                        {slide.title}
                      </h3>
                      {slide.subtitle && (
                        <p className="text-[10px] text-slate-400 uppercase tracking-widest font-extrabold">
                          {slide.subtitle}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md">
                    PAGE {idx + 1} OF {slides.length}
                  </span>
                </div>

                <div className="flex-1 flex flex-col justify-center relative z-10 py-4">
                  {slide.content}
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800/80 pt-4 mt-6 flex justify-between items-center text-[9px] uppercase tracking-wider font-extrabold text-slate-400 relative z-10">
                  <span>MetaWave Innovations &copy; 2026</span>
                  <span className="text-emerald-500">Based on reference by Raheela Chand</span>
                  <span>Confidential Client Proposal</span>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* ==================================== */
      /* HIDDEN PRINT-ONLY TARGET SECTION     */
      /* ==================================== */}
      <div id="print-area" className="hidden print:block">
        {slides.map((slide, idx) => (
          <div 
            key={slide.id} 
            className="print-card-break border-b border-slate-200 bg-white"
          >
            {/* Header bar of printing slide */}
            <div className="flex justify-between items-center border-b border-slate-250 pb-4 mb-8">
              <div className="flex items-center gap-2">
                <div className="scale-75 shrink-0">
                  <MetaWaveLogo className="w-12 h-12" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                    {slide.title}
                  </h3>
                  {slide.subtitle && (
                    <p className="text-[9px] text-slate-400 uppercase tracking-widest font-bold">
                      {slide.subtitle}
                    </p>
                  )}
                </div>
              </div>
              <span className="text-[9px] font-mono font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded">
                SLIDE {idx + 1} OF {slides.length}
              </span>
            </div>

            {/* Main printed content of slide */}
            <div className="flex-1 flex flex-col justify-center py-6 text-black">
              {slide.content}
            </div>

            {/* Footer of printing slide */}
            <div className="flex justify-between items-center text-[8px] uppercase tracking-wider font-bold text-slate-400 pt-4 border-t border-slate-200 mt-8">
              <span>MetaWave Innovations &copy; 2026</span>
              <span className="text-emerald-600 font-black">Based on reference by Raheela Chand</span>
              <span>Client Proposal - Dr. Abdul Jabbar</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
