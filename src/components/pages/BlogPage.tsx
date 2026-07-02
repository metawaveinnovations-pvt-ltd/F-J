import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, Clock, User, ArrowRight, ChevronLeft, Calendar, 
  Share2, Heart, MessageSquare, CheckCircle, Sparkles, 
  Send, HelpCircle, ArrowUpRight, Award, ShieldCheck, ThumbsUp 
} from 'lucide-react';
import { BLOG_DATA } from '../../data';
import { BlogArticle } from '../../types';

interface BlogPageProps {
  setActivePage?: (page: string) => void;
}

interface Comment {
  id: string;
  name: string;
  role: string;
  text: string;
  date: string;
  likes: number;
}

export default function BlogPage({ setActivePage }: BlogPageProps) {
  const [blogs, setBlogs] = useState<BlogArticle[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Tips' | 'Braces' | 'Aligners' | 'Hygiene'>('All');
  const [readingArticle, setReadingArticle] = useState<BlogArticle | null>(null);
  const [likedArticles, setLikedArticles] = useState<string[]>([]);
  
  // Interactive Comments simulation
  const [comments, setComments] = useState<Record<string, Comment[]>>({
    'blog-1': [
      { id: 'c-1', name: 'Zainab Ahmed', role: 'Verified Patient', text: 'This was incredibly helpful! I was so confused between clear aligners and ceramic braces, but Dr. Abdul Jabbar\'s breakdown of bone force vs. aesthetics makes absolute sense.', date: '3 days ago', likes: 12 },
      { id: 'c-2', name: 'Kamran Shah', role: 'Parent', text: 'Can teenagers choose clear aligners as well, or are they only recommended for adults?', date: '2 days ago', likes: 4 }
    ],
    'blog-2': [
      { id: 'c-3', name: 'Dr. Maria Qureshi', role: 'Dental Surgeon', text: 'Superb explanation of growth modification! I always tell my patients to get screened at 7. Great job, Sarah.', date: '1 week ago', likes: 18 }
    ],
    'blog-3': [
      { id: 'c-4', name: 'Asad Ali', role: 'Verified Patient', text: 'Just had my whitening done yesterday and I am strictly following the white diet. No coffee is tough but worth it!', date: '5 days ago', likes: 9 }
    ]
  });
  
  const [newCommentName, setNewCommentName] = useState('');
  const [newCommentText, setNewCommentText] = useState('');
  const [commentSuccess, setCommentSuccess] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('dr_jabbar_blog_data');
    if (saved) {
      try {
        setBlogs(JSON.parse(saved));
      } catch (e) {
        setBlogs(BLOG_DATA);
      }
    } else {
      setBlogs(BLOG_DATA);
    }

    // Scroll to top on page load
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Set reading article and scroll to top
  const handleReadArticle = (article: BlogArticle) => {
    setReadingArticle(article);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToList = () => {
    setReadingArticle(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categories = ['All', 'Aligners', 'Braces', 'Hygiene'] as const;

  const filteredBlogs = blogs.filter((article) => {
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredArticle = blogs.length > 0 ? blogs[0] : null;
  const standardArticles = blogs.length > 1 ? blogs.slice(1) : blogs;

  // Liked simulation
  const toggleLikeArticle = (id: string) => {
    if (likedArticles.includes(id)) {
      setLikedArticles(prev => prev.filter(item => item !== id));
    } else {
      setLikedArticles(prev => [...prev, id]);
    }
  };

  // Submit comment simulation
  const handleAddComment = (e: FormEvent, articleId: string) => {
    e.preventDefault();
    if (!newCommentName.trim() || !newCommentText.trim()) return;

    const newComment: Comment = {
      id: `c-new-${Date.now()}`,
      name: newCommentName.trim(),
      role: 'Community Member',
      text: newCommentText.trim(),
      date: 'Just now',
      likes: 0
    };

    setComments(prev => ({
      ...prev,
      [articleId]: [newComment, ...(prev[articleId] || [])]
    }));

    setNewCommentName('');
    setNewCommentText('');
    setCommentSuccess(true);
    setTimeout(() => setCommentSuccess(false), 4000);
  };

  // Simulate comment liking
  const handleLikeComment = (articleId: string, commentId: string) => {
    setComments(prev => {
      const list = prev[articleId] || [];
      const updated = list.map(c => c.id === commentId ? { ...c, likes: c.likes + 1 } : c);
      return { ...prev, [articleId]: updated };
    });
  };

  // Extract author bios
  const getAuthorBio = (authorName: string) => {
    if (authorName.includes('Abdul Jabbar')) {
      return {
        role: 'Chief Orthodontist & Founder',
        bio: 'Dr. Abdul Jabbar is a certified specialist orthodontist with 12+ years of experience. He is dedicated to crafting beautiful, symmetric smiles utilizing digital aligner technology and advanced treatment protocols.',
        avatar: 'AJ'
      };
    } else if (authorName.includes('Sarah')) {
      return {
        role: 'Consultant Pediatric Dentist',
        bio: 'Dr. Sarah Munir specializes in pediatric orthodontics and growth modification, helping children achieve healthy oral development early in life.',
        avatar: 'SM'
      };
    } else {
      return {
        role: 'Senior Aesthetic Dental Specialist',
        bio: 'Dr. Farhan Ali is a master in micro-aesthetic dental restorations, veneer makeovers, and premium teeth whitening protocols.',
        avatar: 'FA'
      };
    }
  };

  // Key takeaways for each blog to show on details page
  const getTakeaways = (blogId: string) => {
    switch (blogId) {
      case 'blog-1':
        return [
          'Clear Aligners offer maximum visibility and comfort but require extreme self-discipline (22h/day).',
          'Ceramic Braces are fixed, meaning zero chance of losing them, and can apply heavier continuous forces.',
          'Hygiene is easier with aligners since they are fully removable during brushing.',
          'Complex bone and root shifts are slightly more predictable with traditional ceramic brackets.'
        ];
      case 'blog-2':
        return [
          'The American Association of Orthodontists officially recommends a child\'s first check-up at age 7.',
          'Skeletal jaw and palate mismatches are corrected easily before facial bones fully fuse in teens.',
          'Early intervention drastically reduces the need for adult teeth extractions and complicated surgeries.',
          'Widening narrow dental arches helps prevent permanent canine impactions.'
        ];
      case 'blog-3':
        return [
          'Avoid pigment-rich foods and dark drinks like black coffee or soy sauce for the first 48 hours.',
          'Rinse your mouth with plain water immediately after snacking to prevent stains from settling.',
          'Sip morning coffee through a straw to reduce direct liquid contact with outer front teeth.',
          'Sonic electric toothbrushes prevent the accumulation of daily extrinsic micro-stains.'
        ];
      default:
        return [
          'Dental wellness is built on clinical consistency and daily oral micro-habits.',
          'Professional diagnostic cleanings twice a year are the foundation of healthy enamel.',
          'Address minor cavities early to avoid deep canal interventions.'
        ];
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen text-slate-800 dark:text-slate-100 transition-colors duration-300">
      
      {/* Dynamic Back-Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-sky-200/20 dark:bg-sky-950/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-[#00C9A7]/5 dark:bg-[#00C9A7]/2 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Reader Mode / Blog Listing Conditional View */}
      <AnimatePresence mode="wait">
        {readingArticle ? (
          /* ==========================================================
             1. REVOLUTIONARY ARTICLE DETAILS READER VIEW
             ========================================================== */
          <motion.article
            key="reader-view"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ type: 'spring', duration: 0.6, bounce: 0.05 }}
            className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          >
            {/* Elegant Reader Header Breadcrumbs & Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-slate-200/50 dark:border-slate-800/40 pb-6">
              <button
                onClick={handleBackToList}
                className="group flex items-center gap-2.5 text-xs font-black text-[#0F4C81] dark:text-[#1DA1F2] hover:text-[#00C9A7] transition-all cursor-pointer bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 px-4.5 py-2.5 rounded-full shadow-sm hover:shadow"
              >
                <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                <span>Return to Blog Directory</span>
              </button>

              <div className="flex items-center gap-3 self-end sm:self-auto">
                <button
                  onClick={() => toggleLikeArticle(readingArticle.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-extrabold border transition-all cursor-pointer ${
                    likedArticles.includes(readingArticle.id)
                      ? 'bg-rose-500/10 text-rose-500 border-rose-500/30 shadow-sm'
                      : 'bg-white dark:bg-slate-900 text-slate-500 border-slate-200/60 dark:border-slate-800/60 hover:text-rose-500 hover:bg-rose-50/50'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${likedArticles.includes(readingArticle.id) ? 'fill-current' : ''}`} />
                  <span>{likedArticles.includes(readingArticle.id) ? 'Saved to Favorites' : 'Bookmark Guide'}</span>
                </button>

                <button
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: readingArticle.title,
                        text: readingArticle.summary,
                        url: window.location.href,
                      });
                    } else if (navigator.clipboard) {
                      navigator.clipboard.writeText(window.location.href);
                      alert('Article link copied to clipboard!');
                    } else {
                      // Robust fallback for sandboxed iframe environments
                      const textArea = document.createElement("textarea");
                      textArea.value = window.location.href;
                      document.body.appendChild(textArea);
                      textArea.select();
                      try {
                        document.execCommand('copy');
                        alert('Article link copied to clipboard!');
                      } catch (err) {
                        console.error('Fallback copy failed', err);
                      }
                      document.body.removeChild(textArea);
                    }
                  }}
                  className="p-2.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 text-slate-500 hover:text-[#1DA1F2] hover:bg-sky-50/50 cursor-pointer"
                  title="Share Article Link"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Core Blog Reading Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Main Body Content (lg:col-span-8) */}
              <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/60 rounded-3xl p-6 sm:p-10 shadow-sm">
                
                {/* Meta details & Badges */}
                <div className="flex flex-wrap items-center gap-3.5 text-xs text-slate-400 font-bold mb-4">
                  <span className="text-white bg-[#0F4C81] dark:bg-[#1DA1F2] dark:text-slate-950 px-3 py-1.5 rounded-lg text-[10px] tracking-widest uppercase font-black">
                    {readingArticle.category} GUIDES
                  </span>
                  <span>&bull;</span>
                  <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-slate-400" /> {readingArticle.readTime}</span>
                  <span>&bull;</span>
                  <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-slate-400" /> Published {readingArticle.date}</span>
                </div>

                {/* Primary Article Title */}
                <h1 className="text-2xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight mb-6">
                  {readingArticle.title}
                </h1>

                {/* Main Hero Image */}
                <div className="h-64 sm:h-96 w-full rounded-2xl overflow-hidden border border-slate-200/40 mb-8 relative">
                  <img
                    src={readingArticle.image}
                    alt={readingArticle.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-4 right-4 bg-slate-900/80 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-wider">
                    Official Clinic Publication &copy;
                  </div>
                </div>

                {/* Summary Intro callout */}
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/50 border-l-4 border-[#00C9A7] text-slate-600 dark:text-slate-300 italic text-xs sm:text-sm leading-relaxed mb-8">
                  &ldquo;{readingArticle.summary}&rdquo;
                </div>

                {/* Detailed Rich Body Text */}
                <div className="prose dark:prose-invert max-w-none text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed whitespace-pre-line space-y-6">
                  {readingArticle.content}
                </div>

                {/* Meet the Author Section Inside Body */}
                <div className="mt-12 p-6 rounded-2xl bg-gradient-to-br from-[#0F4C81]/5 to-transparent dark:from-[#1DA1F2]/5 dark:to-transparent border border-slate-100 dark:border-slate-800/40 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                  <div className="sm:col-span-3 flex justify-center">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#0F4C81] to-[#1DA1F2] text-white flex items-center justify-center font-black text-2xl shadow-md">
                      {getAuthorBio(readingArticle.author).avatar}
                    </div>
                  </div>
                  <div className="sm:col-span-9 space-y-2 text-center sm:text-left">
                    <span className="text-[10px] font-black tracking-widest text-[#00C9A7] uppercase">Medical Writer Spotlight</span>
                    <h4 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center justify-center sm:justify-start gap-1.5">
                      {readingArticle.author}
                      <Award className="w-4 h-4 text-amber-500" />
                    </h4>
                    <p className="text-[11px] text-[#0f4c81] dark:text-[#1da1f2] font-extrabold mt-0.5">
                      {getAuthorBio(readingArticle.author).role}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                      {getAuthorBio(readingArticle.author).bio}
                    </p>
                  </div>
                </div>

                {/* Interactive Consultation Banner inside Article */}
                <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-[#0F4C81] to-[#1DA1F2] text-white text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-6">
                  <div className="space-y-1">
                    <span className="text-[9px] font-black uppercase tracking-wider bg-[#00C9A7] text-white px-2.5 py-1 rounded">Interactive Screening</span>
                    <h4 className="text-sm font-black mt-2">Ready to align your profile?</h4>
                    <p className="text-[11px] text-sky-100 max-w-md">Schedule a free 3D digital smile preview with Dr. Abdul Jabbar in Qasimabad, Hyderabad.</p>
                  </div>
                  <button
                    onClick={() => {
                      if (setActivePage) {
                        setActivePage('booking');
                      }
                    }}
                    className="shrink-0 bg-white hover:bg-slate-100 text-[#0F4C81] font-black text-xs px-5 py-3 rounded-xl shadow-md transition-all cursor-pointer hover:scale-[1.02]"
                  >
                    Request Free Smile Scan
                  </button>
                </div>

                {/* Interactive clinical Q&A section */}
                <div className="border-t border-slate-100 dark:border-slate-800/80 pt-10 mt-12 space-y-6">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-[#00C9A7]" />
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      Community Q&amp;A &amp; Discussion ({comments[readingArticle.id]?.length || 0})
                    </h3>
                  </div>

                  {/* Comment input form */}
                  <form onSubmit={(e) => handleAddComment(e, readingArticle.id)} className="bg-slate-50 dark:bg-slate-950/60 rounded-2xl p-5 border border-slate-100 dark:border-slate-800/60 space-y-4">
                    <p className="text-[11px] text-slate-500">Ask a clinical question or leave an inquiry. Our dental coordination team replies within 24 hours.</p>
                    
                    {commentSuccess && (
                      <div className="flex items-center gap-2 text-[11px] text-[#00C9A7] font-bold bg-[#00C9A7]/10 p-3 rounded-lg border border-[#00C9A7]/20">
                        <CheckCircle className="w-4 h-4" />
                        <span>Clinical query sent successfully! It has been posted to our local community thread.</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        value={newCommentName}
                        onChange={(e) => setNewCommentName(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200/60 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:border-[#0F4C81] dark:focus:border-[#1DA1F2]"
                      />
                      <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 self-center">Clinical Inquiry Panel</span>
                    </div>

                    <textarea
                      required
                      rows={3}
                      placeholder="Type your question or feedback regarding orthodontics or hygiene..."
                      value={newCommentText}
                      onChange={(e) => setNewCommentText(e.target.value)}
                      className="w-full p-4 rounded-xl border border-slate-200/60 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:border-[#0F4C81] dark:focus:border-[#1DA1F2]"
                    />

                    <button
                      type="submit"
                      className="px-4.5 py-2.5 bg-[#0F4C81] dark:bg-[#1DA1F2] text-white dark:text-slate-950 text-xs font-black rounded-xl flex items-center justify-center gap-2 hover:bg-[#1DA1F2] hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Post Clinical Query</span>
                    </button>
                  </form>

                  {/* Comments list */}
                  <div className="space-y-4 pt-4">
                    {(comments[readingArticle.id] || []).map((comm) => (
                      <div key={comm.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/40 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center font-bold text-xs">
                              {comm.name[0]}
                            </div>
                            <div>
                              <span className="text-xs font-black text-slate-800 dark:text-white">{comm.name}</span>
                              <span className="ml-1.5 text-[9px] font-black text-[#00C9A7] tracking-wider bg-[#00C9A7]/10 px-1.5 py-0.5 rounded">
                                {comm.role}
                              </span>
                            </div>
                          </div>
                          <span className="text-[10px] text-slate-400">{comm.date}</span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans pl-9">
                          {comm.text}
                        </p>
                        <div className="flex items-center gap-3 pl-9 pt-1 text-[11px] text-slate-400">
                          <button
                            onClick={() => handleLikeComment(readingArticle.id, comm.id)}
                            className="flex items-center gap-1 hover:text-[#0F4C81] dark:hover:text-[#1DA1F2]"
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                            <span>Helpful ({comm.likes})</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right Column: Key Takeaways & Sidebar (lg:col-span-4) */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Takeaways & Clinical Facts Card */}
                <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/60 rounded-3xl p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <ShieldCheck className="w-4.5 h-4.5 text-[#00C9A7]" />
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200">
                      Key Clinical Takeaways
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {getTakeaways(readingArticle.id).map((takeaway, index) => (
                      <li key={index} className="flex gap-2.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00C9A7] shrink-0 mt-1.5" />
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Appointment quick-card */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-6 border border-slate-800/60 shadow-lg space-y-4">
                  <div className="flex items-center gap-2 text-[#1DA1F2]">
                    <Sparkles className="w-5 h-5 text-[#00C9A7]" />
                    <span className="text-[10px] font-black tracking-widest uppercase">FREE DENTISTRY ASSESSMENT</span>
                  </div>
                  <h3 className="text-base font-black tracking-tight leading-snug">
                    Schedule Your Free Orthodontic Consultation
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans">
                    F&amp;J Orthodontics offers 100% interest-free monthly installment packages. Book a session to consult with Dr. Abdul Jabbar directly.
                  </p>
                  <button
                    onClick={() => {
                      if (setActivePage) setActivePage('booking');
                    }}
                    className="w-full py-3 bg-gradient-to-r from-[#0F4C81] to-[#1DA1F2] hover:to-[#0F4C81] text-white rounded-xl text-xs font-extrabold text-center block cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
                  >
                    Request Free Smile Scan
                  </button>
                </div>

                {/* Related Articles Column */}
                <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/60 rounded-3xl p-6 shadow-sm space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-[#1DA1F2]" />
                    <span>Related Clinical Reading</span>
                  </h3>
                  <div className="space-y-4">
                    {blogs.filter(b => b.id !== readingArticle.id).slice(0, 2).map(item => (
                      <button
                        key={item.id}
                        onClick={() => handleReadArticle(item)}
                        className="text-left w-full group grid grid-cols-12 gap-3 items-center hover:bg-slate-50 dark:hover:bg-slate-950/40 p-2 rounded-xl transition-all cursor-pointer"
                      >
                        <div className="col-span-4 h-14 rounded-lg overflow-hidden border border-slate-200/40">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="col-span-8 space-y-1">
                          <span className="text-[9px] font-black text-[#00C9A7] uppercase">{item.category}</span>
                          <h4 className="text-[11px] font-extrabold text-slate-900 dark:text-white line-clamp-2 leading-snug group-hover:text-[#0F4C81] dark:group-hover:text-[#1DA1F2]">
                            {item.title}
                          </h4>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          </motion.article>
        ) : (
          /* ==========================================================
             2. PROFESSIONAL BLOG INDEX LISTING
             ========================================================== */
          <motion.div
            key="list-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pt-24 pb-16"
          >
            
            {/* Elegant Header Hero Block */}
            <div className="relative py-24 bg-gradient-to-br from-[#0F4C81] via-[#0c3d68] to-[#1DA1F2] text-white">
              {/* Overlay Pattern */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sky-400/10 via-transparent to-transparent opacity-60" />
              
              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
                <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.25em] bg-[#00C9A7]/20 text-[#00C9A7] px-3 py-1.5 rounded-full border border-[#00C9A7]/30 inline-block">
                  Verified Scientific Research
                </span>
                <h1 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight">
                  Dental Care Blogs &amp; Clinical Guides
                </h1>
                <p className="text-slate-200 text-xs sm:text-sm max-w-2xl mx-auto font-sans leading-relaxed">
                  Clear aligner secrets, ortho-hygiene guides, early interceptive jaw orthopedics, and cosmetic smiles instructions penned by our board-certified clinical specialists.
                </p>
              </div>
            </div>

            {/* Core Body Listing Container */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
              
              {/* Filter, Search & Sorting Palette */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/40 p-4.5 rounded-2xl shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                
                {/* Category Tags selection */}
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                        selectedCategory === cat
                          ? 'bg-[#0F4C81] text-white border-[#0F4C81] shadow-sm'
                          : 'bg-slate-50 dark:bg-slate-950/60 text-slate-500 hover:text-slate-950 dark:hover:text-white border-slate-200/60 dark:border-slate-800'
                      }`}
                    >
                      {cat === 'All' ? 'All Publications' : `${cat} Insights`}
                    </button>
                  ))}
                </div>

                {/* Interactive search bar */}
                <div className="relative max-w-md w-full md:w-80">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search dental subjects..."
                    className="w-full p-3 pl-10 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/60 dark:border-slate-800 text-xs text-slate-800 dark:text-white focus:outline-none focus:border-[#0F4C81] dark:focus:border-[#1DA1F2]"
                  />
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                </div>

              </div>

              {/* BENTO-STYLE FEATURED BLOG SECTION (Rendered only if category is 'All' and search is empty) */}
              {selectedCategory === 'All' && !searchQuery && featuredArticle && (
                <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/60 rounded-3xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-0">
                  <div className="lg:col-span-7 h-64 sm:h-96 relative overflow-hidden">
                    <img
                      src={featuredArticle.image}
                      alt={featuredArticle.title}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-102"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-4 left-4 bg-amber-500 text-white text-[9px] font-black tracking-widest uppercase px-3 py-1.5 rounded-lg shadow">
                      FEATURED CLINIC GUIDE
                    </span>
                  </div>

                  <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 text-[10px] text-slate-400 font-mono font-bold uppercase">
                        <span className="text-[#00C9A7] font-black">{featuredArticle.category}</span>
                        <span>&bull;</span>
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {featuredArticle.readTime}</span>
                        <span>&bull;</span>
                        <span>{featuredArticle.date}</span>
                      </div>
                      
                      <h2 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white leading-tight">
                        {featuredArticle.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                        {featuredArticle.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800/40 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[#0F4C81] text-white flex items-center justify-center font-black text-xs">
                          {getAuthorBio(featuredArticle.author).avatar}
                        </div>
                        <div>
                          <h5 className="font-black text-xs text-slate-900 dark:text-white">{featuredArticle.author}</h5>
                          <p className="text-[10px] text-[#00C9A7] font-bold">{getAuthorBio(featuredArticle.author).role}</p>
                        </div>
                      </div>

                      <button
                        onClick={() => handleReadArticle(featuredArticle)}
                        className="group flex items-center gap-1.5 text-xs font-black text-[#0F4C81] dark:text-[#1DA1F2] hover:text-[#00C9A7] cursor-pointer transition-colors"
                      >
                        <span>Analyze Guide</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Standard Articles Grid */}
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-slate-200/50 dark:border-slate-800/40 pb-3">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                    {searchQuery ? 'Search matches' : 'All Curated Scientific Health Articles'} ({filteredBlogs.length})
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredBlogs.map((article) => {
                    const authorInfo = getAuthorBio(article.author);
                    return (
                      <article
                        key={article.id}
                        className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden group"
                      >
                        <div>
                          {/* Photo display */}
                          <div className="h-48 overflow-hidden relative">
                            <img
                              src={article.image}
                              alt={article.title}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                              referrerPolicy="no-referrer"
                            />
                            <span className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-sm text-white text-[9px] font-black tracking-widest uppercase px-2.5 py-1.5 rounded-lg border border-slate-700/50">
                              {article.category}
                            </span>
                          </div>

                          {/* Detail & Title section */}
                          <div className="p-6 space-y-3.5">
                            <div className="flex items-center gap-3 text-[10px] text-slate-400 font-bold uppercase font-mono">
                              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {article.readTime}</span>
                              <span>&bull;</span>
                              <span>{article.date}</span>
                            </div>
                            
                            <h3 className="font-display font-extrabold text-sm sm:text-base text-slate-900 dark:text-white line-clamp-2 leading-snug group-hover:text-[#0F4C81] dark:group-hover:text-[#1DA1F2] transition-colors">
                              {article.title}
                            </h3>
                            <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans line-clamp-3">
                              {article.summary}
                            </p>
                          </div>
                        </div>

                        {/* Footer card controls */}
                        <div className="p-6 pt-0 space-y-4">
                          <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800/40 pt-4">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-lg bg-[#0F4C81]/10 text-[#0F4C81] flex items-center justify-center font-black text-[10px]">
                                {authorInfo.avatar}
                              </div>
                              <div>
                                <h5 className="font-extrabold text-[11px] text-slate-950 dark:text-slate-200 leading-none">{article.author}</h5>
                                <p className="text-[9px] text-slate-400 mt-0.5">{authorInfo.role.split('&')[0]}</p>
                              </div>
                            </div>
                            
                            <button
                              onClick={() => handleReadArticle(article)}
                              className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 hover:bg-[#0F4C81]/10 hover:text-[#0F4C81] text-slate-400 transition-colors"
                              title="Full guide article"
                            >
                              <ArrowUpRight className="w-4 h-4" />
                            </button>
                          </div>

                          <button
                            onClick={() => handleReadArticle(article)}
                            className="w-full py-3 bg-slate-50 hover:bg-[#0F4C81] dark:bg-slate-950 dark:hover:bg-[#0F4C81] text-slate-700 dark:text-slate-300 hover:text-white text-xs font-extrabold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer border border-slate-100 dark:border-slate-800/40"
                          >
                            <span>Read Scientific Article</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {filteredBlogs.length === 0 && (
                  <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 text-center border border-slate-200/50 dark:border-slate-800/40">
                    <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">No Clinical Publications Found</h4>
                    <p className="text-xs text-slate-500 mt-2 max-w-sm mx-auto font-sans">We couldn't find any articles matching "{searchQuery}". Try searching for aligners, ceramic braces, palatal expansion or teeth whitening.</p>
                  </div>
                )}
              </div>

              {/* Consultation CTA Banner bottom */}
              <div className="bg-gradient-to-r from-[#0F4C81] to-[#1DA1F2] rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
                {/* Absolute overlay elements */}
                <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
                <div className="space-y-3 relative z-10 text-center lg:text-left">
                  <span className="text-[10px] font-black tracking-widest uppercase bg-[#00C9A7] text-white px-3 py-1.5 rounded-full border border-[#00C9A7]/30">
                    CLINICAL DIAGNOSTICS &amp; SCAN
                  </span>
                  <h2 className="text-xl sm:text-3xl font-display font-black leading-tight">
                    Get a Virtual Preview of Your Perfect Smile
                  </h2>
                  <p className="text-xs sm:text-sm text-sky-100 max-w-2xl font-sans">
                    Schedule a free comprehensive assessment inside Wadhu Wah Road clinic. Our certified orthodontists utilize 3D high-speed intra-oral scans to simulate your results instantly.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 relative z-10 w-full sm:w-auto shrink-0">
                  <button
                    onClick={() => {
                      if (setActivePage) setActivePage('booking');
                    }}
                    className="w-full sm:w-auto px-6 py-3.5 bg-white text-[#0F4C81] hover:bg-slate-50 font-black text-xs text-center rounded-xl shadow-lg hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
                  >
                    Book Free 3D Smile Scan
                  </button>
                  <a
                    href="tel:+923332652250"
                    className="w-full sm:w-auto px-6 py-3.5 bg-slate-900/40 hover:bg-slate-900/60 text-white font-extrabold text-xs text-center rounded-xl border border-white/20 hover:scale-[1.02] active:scale-95 transition-all"
                  >
                    Direct Helpline Call
                  </a>
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
