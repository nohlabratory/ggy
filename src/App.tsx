import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronRight, ArrowUpRight, Zap, BarChart3, Target, Rocket, Layers, Globe, Users, Shield, Download, MessageSquare, Lock, PlusCircle, FolderOpen } from 'lucide-react';

const Navbar = ({ onNavigate, currentView }: { onNavigate: (view: string) => void, currentView: string }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', view: 'home' },
    { name: 'Ventures', view: 'home', href: '#ventures' },
    { name: 'Resources', view: 'resources' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/70 backdrop-blur-xl border-b border-gray-100 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
          <span className="text-xl font-semibold tracking-tight flex items-center gap-2">
            NohLab <span role="img" aria-label="test tube">🧪</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button 
              key={link.name} 
              onClick={() => {
                onNavigate(link.view);
                if (link.href) window.location.hash = link.href;
              }}
              className={`text-xs font-medium transition-colors ${
                currentView === link.view && !link.href ? 'text-[#0071e3]' : 'text-[#1d1d1f]/70 hover:text-[#1d1d1f]'
              }`}
            >
              {link.name}
            </button>
          ))}
          <button className="bg-[#1d1d1f] text-white px-5 py-2 rounded-full text-xs font-medium hover:bg-black transition-all active:scale-95">
            Contact
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-[#1d1d1f]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="flex flex-col p-8 gap-6">
              {navLinks.map((link) => (
                <button 
                  key={link.name} 
                  onClick={() => {
                    onNavigate(link.view);
                    if (link.href) window.location.hash = link.href;
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-left text-xl font-medium text-[#1d1d1f]"
                >
                  {link.name}
                </button>
              ))}
              <button className="bg-[#1d1d1f] text-white py-4 rounded-2xl font-medium">
                Contact
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-40 pb-24 lg:pt-56 lg:pb-40 bg-white overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-5xl lg:text-7xl font-semibold text-[#1d1d1f] leading-[1.05] mb-8 tracking-tight">
            Scaling businesses with<br />
            <span className="text-[#86868b]">scientific precision.</span>
          </h1>
          <p className="text-xl lg:text-2xl text-[#86868b] leading-relaxed mb-12 max-w-2xl mx-auto font-medium">
            From zero to exit. We apply the NohLab framework to build, scale, and dominate competitive markets.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <button className="bg-[#0071e3] text-white px-10 py-3.5 rounded-full text-lg font-medium hover:bg-[#0077ed] transition-all duration-300 active:scale-95 shadow-lg shadow-blue-100">
              Scale Your Business
            </button>
            <a href="#ventures" className="text-[#06c] hover:underline flex items-center gap-1 font-medium text-lg">
              View Portfolio <ChevronRight size={20} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Ventures = () => {
  const ventures = Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    title: `Venture 0${i + 1}`,
    category: i % 2 === 0 ? 'SaaS' : 'E-commerce',
    status: 'Scaling',
    icon: i % 2 === 0 ? <Globe size={32} /> : <Rocket size={32} />
  }));

  return (
    <section id="ventures" className="py-32 bg-[#f5f5f7]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-20">
          <h2 className="text-4xl lg:text-5xl font-semibold text-[#1d1d1f] mb-6">The Portfolio.</h2>
          <p className="text-xl text-[#86868b] max-w-xl font-medium">
            8 diverse businesses, one unified scaling methodology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ventures.map((venture, index) => (
            <motion.div
              key={venture.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group relative aspect-square rounded-[2.5rem] p-8 bg-white shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between border border-gray-100"
            >
              <div className="w-14 h-14 bg-[#f5f5f7] rounded-2xl flex items-center justify-center text-[#1d1d1f] group-hover:bg-[#0071e3] group-hover:text-white transition-colors duration-500">
                {venture.icon}
              </div>
              <div>
                <p className="text-[#86868b] text-[10px] font-bold uppercase tracking-widest mb-2">{venture.category}</p>
                <h3 className="text-[#1d1d1f] text-xl font-semibold tracking-tight">{venture.title}</h3>
                <div className="mt-4 flex items-center gap-2 text-[#06c] text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  Case Study <ArrowUpRight size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Methodology = () => {
  const steps = [
    { title: 'Acquisition', desc: 'High-leverage systems to capture market attention.', icon: <Target size={24} /> },
    { title: 'Monetization', desc: 'Optimizing value exchange for maximum LTV.', icon: <BarChart3 size={24} /> },
    { title: 'Retention', desc: 'Building moats through superior product delivery.', icon: <Shield size={24} /> },
    { title: 'Scale', desc: 'Aggressive expansion through operational excellence.', icon: <Rocket size={24} /> },
  ];

  return (
    <section id="methodology" className="py-32 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-4xl lg:text-5xl font-semibold text-[#1d1d1f] mb-8 tracking-tight">
              The NohLab<br />Scaling Framework.
            </h2>
            <p className="text-xl text-[#86868b] mb-12 font-medium leading-relaxed">
              We don't guess. We test, measure, and scale. Our framework is built on the principles of high-leverage business growth.
            </p>
            <div className="space-y-8">
              {steps.map((step, i) => (
                <div key={i} className="flex gap-6">
                  <div className="w-12 h-12 bg-[#f5f5f7] rounded-full flex items-center justify-center text-[#1d1d1f] shrink-0">
                    {step.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-[#1d1d1f] mb-1">{step.title}</h4>
                    <p className="text-[#86868b] font-medium">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-[#f5f5f7] rounded-[3rem] flex items-center justify-center p-12">
              <div className="w-full h-full border-2 border-dashed border-gray-300 rounded-full flex items-center justify-center relative">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0"
                >
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center text-[#0071e3]">
                    <Zap size={20} />
                  </div>
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center text-[#0071e3]">
                    <Users size={20} />
                  </div>
                </motion.div>
                <div className="text-center">
                  <p className="text-4xl font-bold text-[#1d1d1f]">8X</p>
                  <p className="text-xs font-bold text-[#86868b] uppercase tracking-widest">Efficiency</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#f5f5f7] text-[#86868b] py-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <span className="font-semibold text-lg text-[#1d1d1f]">NohLab 🧪</span>
          <div className="flex gap-10 text-xs font-medium">
            <a href="#" className="hover:text-[#1d1d1f] transition-colors">Ventures</a>
            <a href="#" className="hover:text-[#1d1d1f] transition-colors">Methodology</a>
            <a href="#" className="hover:text-[#1d1d1f] transition-colors">Resources</a>
          </div>
          <p className="text-[10px] uppercase tracking-widest font-bold">
            © {new Date().getFullYear()} NohLab.
          </p>
        </div>
      </div>
    </footer>
  );
};

const ResourcesPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [selectedResource, setSelectedResource] = useState<string | null>(null);

  const resources = [
    { title: 'Telegram Bot Source Code', type: 'Node.js' },
    { title: 'Telegram Login Page Source', type: 'React/Tailwind' },
    { title: 'Free 3M Member Adding Server', type: 'Python/Go' },
    { title: 'Old Group Opening Server', type: 'C++' },
    { title: 'Scaling Framework Core', type: 'TypeScript' },
    { title: 'Acquisition Engine v2', type: 'React' },
    { title: 'Monetization Optimizer', type: 'Python' },
    { title: 'Retention System API', type: 'Node.js' },
  ];

  const handleDownloadClick = (title: string) => {
    setSelectedResource(title);
    setIsModalOpen(true);
    setPassword('');
    setError('');
  };

  const handlePasswordSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (password === '1234') {
      alert(`Downloading ${selectedResource}...`);
      setIsModalOpen(false);
    } else {
      setError('Incorrect password. Please try again.');
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="pt-48 pb-40 bg-[#fbfbfd] min-h-screen relative overflow-hidden">
      {/* Premium Background Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#0071e3]/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#0071e3]/3 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="mb-32 text-center md:text-left">
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="inline-block text-[#0071e3] text-xs font-bold uppercase tracking-[0.3em] mb-6"
            >
              Developer Resources
            </motion.span>
            <h2 className="text-7xl lg:text-9xl font-semibold text-[#1d1d1f] mb-10 tracking-tighter leading-[0.9]">
              Source<br />
              <span className="text-[#86868b]">Codes.</span>
            </h2>
            <p className="text-2xl lg:text-3xl text-[#86868b] max-w-2xl font-medium leading-tight tracking-tight">
              A curated collection of high-performance frameworks and proprietary tools built for the next generation of digital ventures.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {resources.map((res, i) => (
              <motion.div 
                key={i} 
                variants={itemVariants}
                whileHover={{ y: -12 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col justify-between p-14 rounded-[4rem] bg-white/70 backdrop-blur-2xl shadow-[0_4px_32px_rgba(0,0,0,0.02)] hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)] transition-all duration-700 border border-white/40 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-10 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                  <ArrowUpRight size={28} className="text-[#0071e3]" />
                </div>
                
                <div>
                  <div className="flex items-center gap-3 mb-10">
                    <div className="w-2 h-2 rounded-full bg-[#0071e3] shadow-[0_0_10px_rgba(0,113,227,0.5)]" />
                    <span className="text-[#86868b] text-[10px] font-bold uppercase tracking-[0.4em]">
                      {res.type}
                    </span>
                  </div>
                  <h4 className="text-4xl font-semibold text-[#1d1d1f] mb-6 tracking-tighter leading-none group-hover:text-[#0071e3] transition-colors duration-500">
                    {res.title}
                  </h4>
                </div>
                
                <div className="mt-20 flex items-center justify-end">
                  <button 
                    onClick={() => handleDownloadClick(res.title)}
                    className="relative overflow-hidden bg-[#1d1d1f] text-white px-12 py-5 rounded-full text-sm font-bold hover:bg-[#0071e3] transition-all duration-500 flex items-center gap-3 active:scale-95 shadow-2xl shadow-black/10 group/btn"
                  >
                    <span className="relative z-10">Download</span>
                    <Download size={20} className="relative z-10 group-hover/btn:translate-y-0.5 transition-transform" />
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Password Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-xl"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              transition={{ type: "spring", damping: 30, stiffness: 200 }}
              className="relative w-full max-w-md bg-white rounded-[4rem] p-16 shadow-[0_50px_100px_rgba(0,0,0,0.2)] overflow-hidden border border-white/20"
            >
              <div className="text-center mb-12">
                <div className="w-24 h-24 bg-[#f5f5f7] rounded-[2rem] flex items-center justify-center text-[#0071e3] mx-auto mb-10 shadow-inner relative group">
                  <Lock size={40} className="group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-[#0071e3]/5 rounded-[2rem] animate-pulse" />
                </div>
                <h3 className="text-4xl font-semibold text-[#1d1d1f] mb-4 tracking-tighter">Secure Access</h3>
                <p className="text-lg text-[#86868b] font-medium leading-relaxed">Enter your authorization code to unlock this premium resource.</p>
              </div>

              <form onSubmit={handlePasswordSubmit} className="space-y-10">
                <div className="relative">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••"
                    autoFocus
                    className="w-full px-8 py-6 rounded-3xl bg-[#f5f5f7] border-none focus:ring-2 focus:ring-[#0071e3] transition-all text-center text-4xl font-bold tracking-[0.6em] placeholder:tracking-normal placeholder:font-medium placeholder:text-3xl shadow-inner"
                  />
                  {error && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute -bottom-8 left-0 right-0"
                    >
                      <p className="text-red-500 text-[10px] font-bold mt-4 text-center uppercase tracking-[0.3em]">
                        {error}
                      </p>
                    </motion.div>
                  )}
                </div>
                <div className="flex flex-col gap-5 pt-4">
                  <button
                    type="submit"
                    className="w-full bg-[#0071e3] text-white py-6 rounded-3xl font-bold text-xl hover:bg-[#0077ed] transition-all active:scale-[0.98] shadow-2xl shadow-blue-200 relative overflow-hidden group/unlock"
                  >
                    <span className="relative z-10">Unlock Resource</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover/unlock:translate-x-full transition-transform duration-1000" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="w-full py-2 text-[#86868b] text-xs font-bold uppercase tracking-[0.3em] hover:text-[#1d1d1f] transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default function App() {
  const [view, setView] = useState('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  return (
    <div className="min-h-screen font-sans selection:bg-[#0071e3]/10 selection:text-[#0071e3]">
      <Navbar onNavigate={setView} currentView={view} />
      <main>
        {view === 'home' ? (
          <>
            <Hero />
            <Ventures />
            <Methodology />
          </>
        ) : (
          <ResourcesPage />
        )}
      </main>
      <Footer />
    </div>
  );
}
