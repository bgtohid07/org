import { useState, useEffect, useRef, FormEvent } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useInView, useMotionValue, useTransform, animate } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Download, 
  Menu, 
  X, 
  ChevronUp, 
  Code2, 
  Cpu, 
  Globe, 
  Rocket,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Send,
  User,
  Bot,
  Lock,
  MessageSquare,
  Trash2,
  LogOut,
  Search
} from 'lucide-react';
import { getAIResponse } from './services/gemini';

// --- Types ---
interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  github: string;
  demo: string;
}

interface Skill {
  name: string;
  level: number;
  category: 'Programming' | 'Web Development' | 'Tools' | 'AI / IoT / Engineering';
}

interface Message {
  role: 'user' | 'ai';
  content: string;
}

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

// --- Data ---
const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Jalviv.Ai",
    description: "A futuristic mobile app home screen featuring a glassmorphism style interface with blurred glass backgrounds, neon blue and purple accents, and AI data visualization graphs.",
    image: "https://storage.googleapis.com/m-infra.appspot.com/v0/b/m-infra.appspot.com/o/9p3i92l59l?alt=media&token=2623a8e4-e538-4354-9e32-b0357635606d",
    tags: ["AI", "IoT", "Water Tech", "Sustainability"],
    github: "https://github.com/bgtohid/urbaniq-ai",
    demo: "#"
  },
  {
    id: 2,
    title: "Rider Safe",
    description: "A safety application dashboard featuring a real-time map with a glowing route, speedometer widget, and a large red 'SOS' emergency button. Designed with a dark charcoal background and high-visibility lime green and orange highlights.",
    image: "https://storage.googleapis.com/m-infra.appspot.com/v0/b/m-infra.appspot.com/o/n87e67p9p9?alt=media&token=4256f157-c817-495c-9486-061030e2001a",
    tags: ["IoT", "Embedded Systems", "Sensors", "Safety"],
    github: "https://github.com/bgtohid/urbaniq-ai",
    demo: "#"
  }
];

const SKILLS: Skill[] = [
  { name: "Python", level: 90, category: "Programming" },
  { name: "Java", level: 85, category: "Programming" },
  { name: "C", level: 88, category: "Programming" },
  { name: "Web Development", level: 92, category: "Web Development" },
  { name: "React / Next.js", level: 90, category: "Web Development" },
  { name: "Tailwind CSS", level: 95, category: "Web Development" },
  { name: "Git / GitHub", level: 92, category: "Tools" },
  { name: "AI & IoT", level: 95, category: "AI / IoT / Engineering" },
  { name: "Embedded Systems", level: 90, category: "AI / IoT / Engineering" },
];

// --- Components ---

const AnimatedNumber = ({ value, suffix = "" }: { value: number; suffix?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, { duration: 2, ease: "easeOut" });
      return controls.stop;
    }
  }, [isInView, count, value]);

  useEffect(() => {
    return rounded.on("change", (v) => setDisplay(v));
  }, [rounded]);

  return <span ref={ref}>{display}{suffix}</span>;
};

const AIChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', content: "Hi! I'm Tohid's AI assistant. Ask me anything about his projects, skills, or startup!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    const aiResponse = await getAIResponse(userMsg, { 
      projects: PROJECTS, 
      skills: SKILLS,
      contact: {
        email: "makandartohid02@gmail.com",
        linkedin: "https://in.linkedin.com/in/tohid-makandar-735436321",
        github: "https://github.com/bgtohid07"
      }
    });
    
    setMessages(prev => [...prev, { role: 'ai', content: aiResponse }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[70]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute bottom-20 right-0 w-[350px] md:w-[400px] h-[500px] glass rounded-[32px] overflow-hidden flex flex-col shadow-2xl border-white/[0.08]"
          >
            {/* Header */}
            <div className="p-6 bg-gradient-to-r from-indigo-600 to-purple-600 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Sparkles size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">Tohid's AI Assistant</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] text-white/70 font-bold uppercase tracking-wider">Online</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/70 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-hide"
            >
              {messages.map((msg, i) => (
                <div 
                  key={i} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${
                    msg.role === 'user' 
                      ? 'bg-indigo-600 text-white rounded-tr-none' 
                      : 'glass text-slate-200 rounded-tl-none'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="glass p-4 rounded-2xl rounded-tl-none flex gap-1">
                    <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/5">
              <div className="relative">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about Tohid's work..."
                  className="w-full bg-white/[0.03] border border-white/[0.08] rounded-2xl py-4 pl-6 pr-14 text-sm focus:outline-none focus:border-indigo-500 transition-all"
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white hover:bg-indigo-500 transition-all disabled:opacity-50"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-xl shadow-indigo-500/20 z-[80]"
      >
        {isOpen ? <X size={28} /> : <Sparkles size={28} />}
      </motion.button>
    </div>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Simple active section detection
      const sections = ['home', 'about', 'projects', 'startup', 'skills', 'resume', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Startup', href: '#startup', id: 'startup' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Resume', href: '#resume', id: 'resume' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="text-2xl font-bold font-display tracking-tighter text-gradient">
          Tohid Portfolio
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a 
                key={link.name} 
                href={link.href} 
                className={`text-sm font-medium transition-all duration-300 relative py-2 ${isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'}`}
              >
                {link.name}
                {isActive && (
                  <motion.div 
                    layoutId="activeNav"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-indigo-500 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-slate-200"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full glass border-t border-white/[0.08] py-6 px-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-lg font-medium transition-colors ${isActive ? 'text-indigo-400' : 'text-slate-400 hover:text-white'}`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Intro = ({ onComplete }: { onComplete: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] animate-pulse delay-700" />
      </div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center z-10"
      >
        <h1 className="text-6xl md:text-8xl font-bold font-display tracking-tighter mb-4 text-gradient">
          Tohid Makandar
        </h1>
        <p className="text-xl md:text-2xl text-slate-400 font-medium mb-2">
          Innovator | Engineer | Entrepreneur
        </p>
        <p className="text-slate-500 max-w-md mx-auto mb-8">
          Bridging hardware and software through innovation
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onComplete}
          className="px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition-all"
        >
          Explore My Work
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

const SkillCard = ({ skill, index }: { skill: Skill; index: number; key?: string | number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="glass p-6 rounded-2xl hover:border-indigo-500/50 transition-all group"
  >
    <div className="flex justify-between items-center mb-4">
      <h4 className="font-semibold text-slate-200">{skill.name}</h4>
      <span className="text-xs font-mono text-indigo-400">{skill.level}%</span>
    </div>
    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: `${skill.level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
        className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
      />
    </div>
  </motion.div>
);

const ProjectCard = ({ project }: { project: Project; key?: number | string }) => {
  const [imgError, setImgError] = useState(false);
  
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="glass rounded-3xl overflow-hidden group border-white/5 hover:border-white/20 transition-all"
    >
      <div className="relative h-64 overflow-hidden bg-slate-900">
        <img 
          src={imgError ? `https://picsum.photos/seed/${project.title}/800/600` : project.image} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
      </div>
      <div className="p-8">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map(tag => (
            <span key={tag} className="px-3 py-1 rounded-full bg-white/[0.03] text-[10px] font-bold uppercase tracking-wider text-slate-400 border border-white/[0.08]">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-2xl font-bold mb-3 text-slate-100 group-hover:text-indigo-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-6">
          {project.description}
        </p>
        <div className="flex gap-4">
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl glass hover:bg-white/[0.08] transition-all text-sm font-semibold">
            <Github size={18} /> GitHub
          </a>
          <a href={project.demo} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition-all text-sm font-semibold">
            <ExternalLink size={18} /> Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [showAdmin, setShowAdmin] = useState(false);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [showStartupDetails, setShowStartupDetails] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [messageToDelete, setMessageToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Simple admin check for demo purposes
  const isAdmin = true; 

  useEffect(() => {
    if (showAdmin) {
      const fetchMessages = async () => {
        try {
          const response = await fetch('/api/messages');
          const data = await response.json();
          setMessages(data);
        } catch (error) {
          console.error("Error fetching messages:", error);
        }
      };
      fetchMessages();
      const interval = setInterval(fetchMessages, 5000); // Poll for new messages
      return () => clearInterval(interval);
    }
  }, [showAdmin]);

  const handleContactSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });
      
      if (response.ok) {
        setSubmitStatus('success');
        setFormState({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitStatus('idle'), 5000);
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteMessage = async (id: string) => {
    // In-memory delete for demo (not persisted on server in this simple example)
    setMessages(prev => prev.filter(m => m.id !== id));
  };

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen bg-gradient-mesh">
      <AnimatePresence>
        {showIntro && <Intro onComplete={() => setShowIntro(false)} />}
      </AnimatePresence>

      {!showIntro && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Progress Bar */}
          <motion.div 
            className="fixed top-0 left-0 right-0 h-1 bg-indigo-500 origin-left z-[60]" 
            style={{ scaleX }} 
          />

          <Navbar />
          <AIChat />

          <main>
            {/* Startup Details Modal */}
            <AnimatePresence>
              {showStartupDetails && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-md"
                  onClick={() => setShowStartupDetails(false)}
                >
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    className="glass max-w-2xl w-full p-8 md:p-12 rounded-[40px] relative overflow-hidden"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button 
                      onClick={() => setShowStartupDetails(false)}
                      className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 transition-all"
                    >
                      <X size={20} />
                    </button>
                    
                    <div className="flex items-center gap-4 mb-8">
                      <div className="p-3 rounded-2xl bg-indigo-600/20 text-indigo-400">
                        <Rocket size={32} />
                      </div>
                      <h2 className="text-3xl font-bold font-display">BGX</h2>
                    </div>
                    
                    <div className="space-y-6 text-slate-300">
                      <p className="text-lg leading-relaxed">
                        BGX is an innovative platform focused on revolutionizing urban intelligence and manufacturing efficiency through predictive intelligence.
                      </p>
                      
                      <div className="grid gap-6">
                        <div className="flex gap-4">
                          <div className="p-2 h-fit rounded-lg bg-blue-500/20 text-blue-400 mt-1">
                            <Cpu size={20} />
                          </div>
                          <div>
                            <h4 className="font-bold text-white mb-1">Edge Computing Architecture</h4>
                            <p className="text-sm text-slate-400">Our proprietary edge nodes process sensor data locally, reducing latency and bandwidth costs while ensuring data privacy.</p>
                          </div>
                        </div>
                        
                        <div className="flex gap-4">
                          <div className="p-2 h-fit rounded-lg bg-purple-500/20 text-purple-400 mt-1">
                            <Bot size={20} />
                          </div>
                          <div>
                            <h4 className="font-bold text-white mb-1">AI-Driven Predictions</h4>
                            <p className="text-sm text-slate-400">Advanced machine learning models analyze vibration, temperature, and power consumption to predict failures before they happen.</p>
                          </div>
                        </div>
                        
                        <div className="flex gap-4">
                          <div className="p-2 h-fit rounded-lg bg-emerald-500/20 text-emerald-400 mt-1">
                            <Globe size={20} />
                          </div>
                          <div>
                            <h4 className="font-bold text-white mb-1">Global Monitoring</h4>
                            <p className="text-sm text-slate-400">A unified cloud dashboard allows management to monitor multiple production lines across different geographical locations.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => setShowStartupDetails(false)}
                      className="mt-10 w-full py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all"
                    >
                      Close Details
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Admin Overlay */}
            <AnimatePresence>
              {showAdmin && isAdmin && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="fixed inset-0 z-[80] bg-slate-950/95 backdrop-blur-xl p-6 md:p-20 overflow-y-auto"
                >
                  <div className="max-w-5xl mx-auto">
                    <div className="flex justify-between items-center mb-12">
                      <div>
                        <h2 className="text-4xl font-bold font-display mb-2">Admin Dashboard</h2>
                        <p className="text-slate-400">Viewing all contact form submissions</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <button 
                          onClick={() => setShowAdmin(false)}
                          className="p-3 rounded-2xl glass text-slate-400 hover:text-white transition-all"
                        >
                          <X size={24} />
                        </button>
                      </div>
                    </div>

                    {/* Search Bar */}
                    <div className="mb-8 relative">
                      <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                      <input 
                        type="text"
                        placeholder="Filter messages by content..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-white focus:outline-none focus:border-indigo-500 transition-all"
                      />
                    </div>

                    <div className="grid gap-6">
                      {messages.filter(msg => 
                        msg.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        msg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        msg.email.toLowerCase().includes(searchTerm.toLowerCase())
                      ).length === 0 ? (
                        <div className="glass p-20 rounded-[40px] text-center">
                          <MessageSquare size={48} className="mx-auto mb-6 text-slate-700" />
                          <p className="text-slate-500">
                            {searchTerm ? `No messages matching "${searchTerm}"` : "No messages yet."}
                          </p>
                        </div>
                      ) : (
                        messages
                          .filter(msg => 
                            msg.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            msg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            msg.email.toLowerCase().includes(searchTerm.toLowerCase())
                          )
                          .map((msg) => (
                          <div key={msg.id} className="glass p-8 rounded-3xl border-white/5 hover:border-white/10 transition-all relative group/msg">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h3 className="text-xl font-bold text-white mb-1">{msg.name}</h3>
                                <p className="text-indigo-400 text-sm">{msg.email}</p>
                              </div>
                              <div className="flex flex-col items-end gap-2">
                                <p className="text-xs text-slate-500">
                                  {new Date(msg.createdAt).toLocaleString()}
                                </p>
                                <button 
                                  onClick={() => setMessageToDelete(msg.id)}
                                  className="p-2 rounded-lg bg-rose-500/10 text-rose-500 opacity-0 group-hover/msg:opacity-100 hover:bg-rose-500 hover:text-white transition-all"
                                  title="Delete Message"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </div>
                            <p className="text-slate-300 leading-relaxed bg-white/5 p-6 rounded-2xl italic">
                              "{msg.message}"
                            </p>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Delete Confirmation Modal */}
                    <AnimatePresence>
                      {messageToDelete && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="fixed inset-0 z-[90] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-6"
                        >
                          <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="glass p-8 rounded-[32px] max-w-md w-full border-white/10"
                          >
                            <div className="w-16 h-16 bg-rose-500/20 rounded-2xl flex items-center justify-center text-rose-500 mx-auto mb-6">
                              <Trash2 size={32} />
                            </div>
                            <h3 className="text-2xl font-bold text-center mb-2">Delete Message?</h3>
                            <p className="text-slate-400 text-center mb-8">
                              This action cannot be undone. Are you sure you want to permanently delete this message?
                            </p>
                            <div className="flex gap-4">
                              <button 
                                onClick={() => setMessageToDelete(null)}
                                className="flex-1 py-4 rounded-xl glass hover:bg-white/5 transition-all font-bold"
                              >
                                Cancel
                              </button>
                              <button 
                                onClick={() => handleDeleteMessage(messageToDelete)}
                                disabled={isDeleting}
                                className="flex-1 py-4 rounded-xl bg-rose-600 hover:bg-rose-500 transition-all font-bold text-white flex items-center justify-center gap-2"
                              >
                                {isDeleting ? (
                                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : (
                                  'Delete'
                                )}
                              </button>
                            </div>
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Hero Section */}
            <section id="home" className="min-h-screen flex items-center pt-20 px-6">
              <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                >
                  <span className="inline-block px-4 py-1.5 rounded-full glass text-xs font-bold text-indigo-400 uppercase tracking-widest mb-6">
                    Available for New Opportunities
                  </span>
                  <h1 className="text-5xl md:text-7xl font-bold font-display tracking-tighter mb-6 leading-tight">
                    Innovating at the <br />
                    <span className="text-gradient">Intersection</span> of <br />
                    Tech & Impact.
                  </h1>
                  <p className="text-lg text-slate-400 max-w-lg mb-10 leading-relaxed">
                    I'm Tohid Makandar, an Electrical and Electronics Engineering student, multidisciplinary innovator, and aspiring tech entrepreneur dedicated to building scalable solutions for real-world problems.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a href="#projects" className="px-8 py-4 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all shadow-lg shadow-indigo-500/20">
                      View Projects
                    </a>
                    <a href="https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf" target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-full glass hover:bg-white/[0.08] text-white font-bold transition-all flex items-center gap-2">
                      <Download size={20} /> Download Resume
                    </a>
                    <button 
                      onClick={() => setShowAdmin(true)}
                      className="px-8 py-4 rounded-full glass hover:bg-white/[0.08] text-slate-400 hover:text-white font-bold transition-all flex items-center gap-2"
                    >
                      <Lock size={20} /> Admin Dashboard
                    </button>
                  </div>
                </motion.div>
                <motion.div
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  className="relative hidden md:block"
                >
                  <div className="relative w-full aspect-square max-w-md mx-auto">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl rotate-6 opacity-20 blur-2xl" />
                    <div className="relative w-full h-full glass rounded-3xl overflow-hidden border-white/[0.08] flex items-center justify-center">
                      <img 
                        src="https://picsum.photos/seed/profile/600/600" 
                        alt="Profile" 
                        className="w-full h-full object-cover opacity-80"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    {/* Floating Elements */}
                    <div className="absolute -top-6 -right-6 glass p-4 rounded-2xl animate-float">
                      <Code2 className="text-blue-400" size={32} />
                    </div>
                    <div className="absolute -bottom-6 -left-6 glass p-4 rounded-2xl animate-float [animation-delay:1s]">
                      <Cpu className="text-purple-400" size={32} />
                    </div>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* About Section */}
            <section id="about" className="py-32 px-6 bg-slate-950/50">
              <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row gap-16">
                  <div className="md:w-1/3">
                    <h2 className="text-4xl font-bold font-display mb-6 tracking-tight">About Me</h2>
                    <div className="w-20 h-1.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-8" />
                    <p className="text-slate-400 leading-relaxed mb-6">
                      Electrical and Electronics Engineering student at SG Balekundri Institute of Technology, Belgaum. I am a multidisciplinary innovator and aspiring tech entrepreneur dedicated to bridging the gap between hardware and high-level software through AI, IoT, and Smart Systems.
                    </p>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 text-slate-300">
                        <CheckCircle2 className="text-emerald-500" size={20} />
                        <span>Electrical & Electronics Engineering</span>
                      </div>
                      <div className="flex items-center gap-3 text-slate-300">
                        <CheckCircle2 className="text-emerald-500" size={20} />
                        <span>AI & IoT Solutions Architect</span>
                      </div>
                      <div className="flex items-center gap-3 text-slate-300">
                        <CheckCircle2 className="text-emerald-500" size={20} />
                        <span>Aspiring Tech Entrepreneur</span>
                      </div>
                    </div>
                  </div>
                  <div className="md:w-2/3 grid sm:grid-cols-2 gap-6">
                    <div className="glass p-8 rounded-3xl">
                      <h3 className="text-xl font-bold mb-4 text-white">My Journey</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        My journey began with a deep-seated curiosity about how things work, which naturally led me to pursue Electrical and Electronics Engineering. At SG Balekundri Institute of Technology, I have evolved into a self-driven learner, expanding my expertise across AI, IoT, Cybersecurity, and Web Development. I believe that true innovation lies at the intersection of diverse fields.
                      </p>
                    </div>
                    <div className="glass p-8 rounded-3xl">
                      <h3 className="text-xl font-bold mb-4 text-white">Vision & Goals</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        My vision is to become a global technology leader and entrepreneur, founding innovative startups that create scalable, impactful solutions for millions. I am driven by the goal of solving real-world societal problems through sustainable technology and continuous practical innovation.
                      </p>
                    </div>
                    <div className="glass p-8 rounded-3xl sm:col-span-2">
                      <h3 className="text-xl font-bold mb-4 text-white">Impact & Innovation</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-gradient mb-1">
                            <AnimatedNumber value={10} suffix="+" />
                          </div>
                          <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Innovations</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-gradient mb-1">
                            <AnimatedNumber value={2} />
                          </div>
                          <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Major Projects</div>
                        </div>
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 }}
                          className="text-center"
                        >
                          <div className="text-3xl font-bold text-gradient mb-1">SGBIT</div>
                          <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Institute</div>
                        </motion.div>
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.4 }}
                          className="text-center"
                        >
                          <div className="text-3xl font-bold text-gradient mb-1">India</div>
                          <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Location</div>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className="py-32 px-6">
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                  <h2 className="text-4xl md:text-5xl font-bold font-display mb-6 tracking-tight">Featured Projects</h2>
                  <p className="text-slate-400 max-w-2xl mx-auto">
                    A selection of my most impactful work, ranging from complex web platforms to integrated hardware solutions.
                  </p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                  {PROJECTS.map(project => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>
              </div>
            </section>

            {/* Startup Section */}
            <section id="startup" className="py-32 px-6 relative overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-5xl bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none" />
              <div className="max-w-7xl mx-auto relative z-10">
                <div className="glass p-12 md:p-20 rounded-[40px] border-white/[0.08]">
                  <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div>
                      <div className="flex items-center gap-3 mb-8">
                        <div className="p-3 rounded-2xl bg-indigo-600/20 text-indigo-400">
                          <Rocket size={32} />
                        </div>
                        <h2 className="text-3xl font-bold font-display tracking-tight">The Startup: BGX</h2>
                      </div>
                      <h3 className="text-4xl font-bold mb-6 leading-tight">Solving Urban Inefficiency with <span className="text-indigo-400">Predictive Intelligence</span>.</h3>
                      <div className="space-y-6 text-slate-400 leading-relaxed">
                        <p>
                          <strong className="text-slate-200">The Problem:</strong> Modern urban infrastructures lose up to 30% of their efficiency due to unplanned downtime and manual quality checks.
                        </p>
                        <p>
                          <strong className="text-slate-200">The Solution:</strong> BGX provides an end-to-end edge computing platform that retrofits existing machinery with smart sensors and provides real-time predictive maintenance alerts.
                        </p>
                      </div>
                      <div className="mt-10 flex flex-wrap gap-4">
                        <button 
                          onClick={() => setShowStartupDetails(true)}
                          className="px-8 py-4 rounded-full bg-white text-slate-950 font-bold hover:bg-slate-200 transition-all flex items-center gap-2"
                        >
                          Learn More <ArrowRight size={20} />
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="glass p-6 rounded-3xl border-white/5">
                        <div className="text-indigo-400 mb-4"><Cpu size={24} /></div>
                        <h4 className="font-bold mb-2">Edge Computing</h4>
                        <p className="text-xs text-slate-500">Processing data locally for zero-latency insights.</p>
                      </div>
                      <div className="glass p-6 rounded-3xl border-white/5 mt-8">
                        <div className="text-purple-400 mb-4"><Globe size={24} /></div>
                        <h4 className="font-bold mb-2">Global Sync</h4>
                        <p className="text-xs text-slate-500">Manage multiple factories from a single dashboard.</p>
                      </div>
                      <div className="glass p-6 rounded-3xl border-white/5">
                        <div className="text-blue-400 mb-4"><Rocket size={24} /></div>
                        <h4 className="font-bold mb-2">Scalability</h4>
                        <p className="text-xs text-slate-500">Designed to grow with your production needs.</p>
                      </div>
                      <div className="glass p-6 rounded-3xl border-white/5 mt-8">
                        <div className="text-emerald-400 mb-4"><CheckCircle2 size={24} /></div>
                        <h4 className="font-bold mb-2">99.9% Uptime</h4>
                        <p className="text-xs text-slate-500">Reliable monitoring you can trust 24/7.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Skills Section */}
            <section id="skills" className="py-32 px-6 bg-slate-950/50">
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                  <h2 className="text-4xl font-bold font-display mb-6 tracking-tight">Technical Arsenal</h2>
                  <p className="text-slate-400">Mastering the tools that build the future.</p>
                </div>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
                  {(['Programming', 'Web Development', 'Tools', 'AI / IoT / Engineering'] as const).map((category, catIndex) => (
                    <motion.div 
                      key={category}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: catIndex * 0.2 }}
                    >
                      <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500 mb-8 flex items-center gap-3">
                        <span className="w-8 h-px bg-slate-800" /> {category}
                      </h3>
                      <div className="space-y-4">
                        {SKILLS.filter(s => s.category === category).map((skill, i) => (
                          <SkillCard key={skill.name} skill={skill} index={i} />
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Resume Section */}
            <section id="resume" className="py-32 px-6">
              <div className="max-w-3xl mx-auto">
                <div className="glass p-12 rounded-[40px] text-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10">
                    <div className="w-20 h-20 bg-indigo-600/20 rounded-3xl flex items-center justify-center mx-auto mb-8 text-indigo-400">
                      <Download size={40} />
                    </div>
                    <h2 className="text-3xl font-bold mb-4">Ready to collaborate?</h2>
                    <p className="text-slate-400 mb-10">
                      Download my full resume for a detailed look at my experience, education, and technical certifications.
                    </p>
                    <a 
                      href="https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="px-10 py-5 rounded-full bg-white text-slate-950 font-bold text-lg hover:scale-105 transition-transform flex items-center gap-3 mx-auto w-fit"
                    >
                      Download PDF Resume <Download size={24} />
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-32 px-6">
              <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 gap-20">
                  <div>
                    <h2 className="text-4xl font-bold font-display mb-8 tracking-tight">Get In Touch</h2>
                    <p className="text-slate-400 mb-12 text-lg leading-relaxed">
                      Have a project in mind or just want to say hello? Feel free to reach out. I'm always open to discussing new startup ideas or technical challenges.
                    </p>
                    <div className="space-y-8">
                      <a href="mailto:sadiqmakandar161@gmail.com" className="flex items-center gap-6 group">
                        <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                          <Mail size={24} />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Email Me</div>
                          <div className="text-lg font-medium text-slate-200">sadiqmakandar161@gmail.com</div>
                        </div>
                      </a>
                      <a href="https://in.linkedin.com/in/tohid-makandar-735436321" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group">
                        <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                          <Linkedin size={24} />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">LinkedIn</div>
                          <div className="text-lg font-medium text-slate-200">linkedin.com/in/tohid-makandar</div>
                        </div>
                      </a>
                      <a href="https://github.com/bgtohid" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group">
                        <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-slate-200 group-hover:bg-white group-hover:text-slate-950 transition-all">
                          <Github size={24} />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">GitHub</div>
                          <div className="text-lg font-medium text-slate-200">github.com/bgtohid</div>
                        </div>
                      </a>
                    </div>
                  </div>
                  <div className="glass p-10 rounded-[40px]">
                    <form className="space-y-6" onSubmit={handleContactSubmit}>
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Name</label>
                          <input 
                            type="text" 
                            required
                            value={formState.name}
                            onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))}
                            placeholder="John Doe"
                            className="w-full px-6 py-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] focus:border-indigo-500 focus:outline-none transition-all"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Email</label>
                          <input 
                            type="email" 
                            required
                            value={formState.email}
                            onChange={(e) => setFormState(prev => ({ ...prev, email: e.target.value }))}
                            placeholder="john@example.com"
                            className="w-full px-6 py-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] focus:border-indigo-500 focus:outline-none transition-all"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Message</label>
                        <textarea 
                          rows={5}
                          required
                          value={formState.message}
                          onChange={(e) => setFormState(prev => ({ ...prev, message: e.target.value }))}
                          placeholder="Tell me about your project..."
                          className="w-full px-6 py-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] focus:border-indigo-500 focus:outline-none transition-all resize-none"
                        />
                      </div>
                      <button 
                        disabled={isSubmitting}
                        className={`w-full py-5 rounded-2xl font-bold text-lg transition-all shadow-lg flex items-center justify-center gap-2 ${
                          submitStatus === 'success' 
                            ? 'bg-emerald-600 text-white' 
                            : submitStatus === 'error'
                            ? 'bg-rose-600 text-white'
                            : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/20'
                        }`}
                      >
                        {isSubmitting ? (
                          <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : submitStatus === 'success' ? (
                          <>Sent Successfully <CheckCircle2 size={20} /></>
                        ) : submitStatus === 'error' ? (
                          <>Error Sending</>
                        ) : (
                          <>Send Message <Send size={20} /></>
                        )}
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </section>
          </main>

          <footer className="py-12 px-6 border-t border-white/5">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="text-2xl font-bold font-display tracking-tighter text-gradient">
                TOHID.M
              </div>
              <div className="flex items-center gap-6">
                <a href="https://github.com/bgtohid07" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors">
                  <Github size={20} />
                </a>
                <a href="https://in.linkedin.com/in/tohid-makandar-735436321" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors">
                  <Linkedin size={20} />
                </a>
                <a href="mailto:makandartohid02@gmail.com" className="text-slate-500 hover:text-white transition-colors">
                  <Mail size={20} />
                </a>
              </div>
              <div className="text-slate-500 text-sm">
                © 2026 Tohid Makandar. All rights reserved.
              </div>
              
              {/* Admin Access */}
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setShowAdmin(!showAdmin)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                    showAdmin ? 'bg-indigo-600 text-white' : 'glass text-slate-400 hover:text-white'
                  }`}
                >
                  <Lock size={16} /> {showAdmin ? 'Close Admin' : 'Admin Panel'}
                </button>
              </div>

              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="w-12 h-12 rounded-full glass flex items-center justify-center text-slate-400 hover:text-white transition-all"
              >
                <ChevronUp size={24} />
              </button>
            </div>
          </footer>
        </motion.div>
      )}
    </div>
  );
}
