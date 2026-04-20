// v1.0.3 - Applied .jpg fix for Services Image
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import servicesOverlay from './assets/chrome_overlay.png';
import { 
  ArrowRight, 
  Instagram, 
  Twitter, 
  Linkedin, 
  ChevronRight,
  Target,
  PenTool,
  Camera,
  Users,
  BarChart3,
  Palette,
  ArrowUpRight,
  MoveRight,
  Plus,
  Play,
  X
} from 'lucide-react';

// --- Types ---
type Section = 'home' | 'about' | 'services' | 'portfolio' | 'contact';

// --- Components ---

const Navbar = ({ activeTab, setActiveTab }: { activeTab: Section, setActiveTab: (id: Section) => void }) => {
  const navItems: { label: string; id: Section }[] = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Portfolio', id: 'portfolio' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-8 md:px-16 py-6 md:py-10 flex justify-between items-center pointer-events-none">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: activeTab === 'home' ? 0 : 1, y: activeTab === 'home' ? -20 : 0 }}
        className="cursor-pointer group relative pointer-events-auto"
        onClick={() => setActiveTab('home')}
      >
        <img 
          src="https://i.imgur.com/IZ5noFU.png" 
          alt="Socialsphere Logo" 
          className="h-10 w-auto object-contain relative z-10"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="hidden md:flex items-center space-x-16 pointer-events-auto">
        <motion.div 
          animate={{ opacity: activeTab === 'home' ? 0 : 1, y: activeTab === 'home' ? -20 : 0 }}
          className="flex items-center space-x-16"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`text-[10px] uppercase tracking-[0.4em] font-black transition-all relative py-2 group ${
                activeTab === item.id ? "text-black" : "text-black/30 hover:text-black"
              }`}
            >
              <span className="relative z-10">{item.label}</span>
              <motion.div 
                className="absolute bottom-1 left-0 w-0 h-[1px] bg-black group-hover:w-full transition-all duration-500"
              />
              {activeTab === item.id && (
                <motion.div 
                  layoutId="nav-underline"
                  className="absolute -bottom-1 left-0 w-full h-[2px] bg-black"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </motion.div>
      </div>

      <motion.button 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        onClick={() => setActiveTab('contact')}
        className="hidden md:flex items-center space-x-2 px-4 py-1.5 bg-black text-white text-[8px] uppercase tracking-[0.15em] font-bold rounded-full hover:bg-charcoal hover:shadow-[0_0_15px_rgba(0,0,0,0.3)] transition-all group pointer-events-auto"
      >
        <span>Inquire</span>
        <MoveRight size={10} className="group-hover:translate-x-1 transition-transform" />
      </motion.button>
    </nav>
  );
};

const HomeSlide = ({ onNext }: { onNext: (id: Section) => void }) => {
  const navItems: { label: string; id: Section; angle: number }[] = [
    { label: 'About', id: 'about', angle: -135 },
    { label: 'Services', id: 'services', angle: -45 },
    { label: 'Portfolio', id: 'portfolio', angle: 45 },
    { label: 'Contact', id: 'contact', angle: 135 },
  ];

  return (
    <div className="w-full">
      <div className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden shrink-0">
        {/* Decorative Watermark - Molten Accent */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 2 }}
          className="absolute -bottom-24 -left-24 w-80 md:w-[450px] h-80 md:h-[450px] z-0 pointer-events-none overflow-hidden animate-molten-drift"
        >
          <img 
            src="https://i.imgur.com/e4KHpJz.jpg" 
            alt="" 
            className="w-full h-full object-contain grayscale"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Background Typographic Texture */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none z-0">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 0.03, scale: 1 }}
            transition={{ duration: 2 }}
            className="font-condensed text-[35vw] leading-[0.8] text-black tracking-tighter"
          >
            SOCIAL
          </motion.h1>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 0.03, scale: 1 }}
            transition={{ duration: 2, delay: 0.2 }}
            className="font-condensed text-[35vw] leading-[0.8] text-black tracking-tighter"
          >
            SPHERE
          </motion.h1>
        </div>

        {/* Central Logo Focal Point */}
        <div className="relative flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 p-4"
          >
            <img 
              src="https://i.imgur.com/IZ5noFU.png" 
              alt="Socialsphere Central Logo" 
              className="w-60 md:w-[420px] h-auto object-contain opacity-90"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Orbiting Navigation */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {navItems.map((item, i) => {
              const radius = 300; 
              const x = Math.cos((item.angle * Math.PI) / 180) * radius;
              const y = Math.sin((item.angle * Math.PI) / 180) * radius;

              return (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: 0, y: 0 }}
                  animate={{ 
                    opacity: 0.4, 
                    x, 
                    y,
                  }}
                  whileHover={{ 
                    opacity: 1,
                    scale: 1.1, 
                    x: x * 1.05,
                    y: y * 1.05
                  }}
                  transition={{ 
                    delay: 0.5 + i * 0.1, 
                    duration: 1.5, 
                    ease: [0.16, 1, 0.3, 1] 
                  }}
                  onClick={() => onNext(item.id)}
                  className="absolute pointer-events-auto text-[11px] uppercase tracking-[0.5em] font-black text-black transition-all flex flex-col items-center group"
                >
                  <span className="mb-2">{item.label}</span>
                  <div className="w-6 h-[1px] bg-black/10 group-hover:w-10 group-hover:bg-black transition-all" />
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

const AboutSlide = () => {
  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row relative overflow-hidden">
      {/* Decorative Accent - Molten Upper Right */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.5 }}
        viewport={{ once: true }}
        transition={{ duration: 2 }}
        className="absolute top-12 -right-12 w-[350px] md:w-[500px] h-[350px] md:h-[500px] z-0 pointer-events-none overflow-hidden animate-molten-drift"
      >
        <img 
          src="https://i.imgur.com/DxaV3QQ.jpg" 
          alt="" 
          className="w-full h-full object-contain grayscale"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Background Orbital Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
            className="absolute w-[1000px] h-[1000px] border border-black rounded-full"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
            className="absolute w-[700px] h-[700px] border border-black/50 rounded-full border-dashed"
          />
        </div>
      </div>

      {/* Left Content */}
      <div className="w-full lg:w-1/2 flex items-center px-8 md:px-24 pt-40 pb-24 lg:pt-48 lg:pb-0 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl"
        >
          <div className="mb-12 md:mb-16">
            <span className="text-[7px] uppercase tracking-[1em] text-black/30 font-black mb-12 block">
              Manifesto / 01
            </span>
            <h2 className="text-6xl md:text-8xl lg:text-[10vw] font-serif font-black leading-[0.85] tracking-tighter mb-12">
              Aesthetic <br />
              <span className="text-editorial italic text-black/40 font-normal">Intelligence.</span>
            </h2>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 1.2 }}
          >
            <p className="text-base md:text-lg text-black/70 leading-relaxed font-light mb-16 max-w-lg">
              Most brands are seen. We make them felt. SocialSphere bridges the gap between strategy and emotion through visually driven storytelling — built from a creator's perspective where aesthetic and intention always lead. Founded by Shar Khazani.
            </p>
            
            <div className="flex items-center space-x-8 mt-16">
              <div className="flex flex-col space-y-4">
                <div className="w-12 h-[1px] bg-black/20" />
                <p className="text-[7px] text-black/40 uppercase tracking-[0.5em] font-medium italic">founded by shar khazani</p>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden grayscale hover:grayscale-0 transition-all duration-700"
              >
                <img 
                  src="https://i.imgur.com/6VEllcq.jpg" 
                  alt="Shar Khazani" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Right Content - Empty for layout balance */}
      <div className="w-full lg:w-1/2 flex items-center justify-end px-12 md:px-32 py-32 lg:py-0 relative z-10">
        {/* Space reserved for layout balance */}
      </div>
    </div>
  );
};

const ServicesSlide = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  const services = [
    { 
      title: "Social Strategy", 
      desc: "Data-driven roadmaps for platform-specific growth.",
      video: "https://player.vimeo.com/external/459389137.sd.mp4?s=964383aaac9330a1138a2691f2c7a598f67c7d0b&profile_id=164&oauth2_token_id=57447761"
    },
    { 
      title: "Content Creation", 
      desc: "High-end editorial photography and cinematic video.",
      video: "https://player.vimeo.com/external/434045526.sd.mp4?s=c27db3519f478403413a3794c63f69945ad98f5c&profile_id=164&oauth2_token_id=57447761"
    },
    { 
      title: "Creative Direction", 
      desc: "Curating the visual and conceptual soul of your brand.",
      video: "https://player.vimeo.com/external/434045543.sd.mp4?s=d01061c552097072a44e59174b09462e08611993&profile_id=164&oauth2_token_id=57447761"
    },
    { 
      title: "Community + Culture", 
      desc: "Fostering genuine advocacy through strategic interaction.",
      video: "https://player.vimeo.com/external/459389137.sd.mp4?s=964383aaac9330a1138a2691f2c7a598f67c7d0b&profile_id=164&oauth2_token_id=57447761"
    },
    { 
      title: "Partnerships", 
      desc: "Strategic alignments designed for cultural impact.",
      video: "https://player.vimeo.com/external/434045526.sd.mp4?s=c27db3519f478403413a3794c63f69945ad98f5c&profile_id=164&oauth2_token_id=57447761"
    }
  ];

  return (
    <div className="min-h-screen w-full flex items-start md:items-center px-8 md:px-24 pt-24 md:pt-0 relative">
      {/* Decorative Divider Accent - Molten Center */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.8 }}
        viewport={{ once: true }}
        transition={{ duration: 2 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 md:w-[450px] h-80 md:h-[450px] z-0 pointer-events-none overflow-hidden animate-molten-drift"
      >
        <img
          src={servicesOverlay}
          alt=""
          className="w-full h-full object-contain grayscale opacity-60"
          draggable={false}
        />
      </motion.div>

      {/* Background Orbital Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none">
          {[...Array(3)].map((_, i) => (
            <div 
              key={i}
              className="absolute border border-black rounded-full"
              style={{ 
                width: `${(i + 1) * 600}px`, 
                height: `${(i + 1) * 600}px`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Hover Video Background */}
      <AnimatePresence>
        {hoveredIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.15 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-0 pointer-events-none"
          >
            <video 
              src={services[hoveredIndex].video} 
              autoPlay 
              muted 
              loop 
              playsInline 
              className="w-full h-full object-cover grayscale"
            />
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="w-full max-w-7xl mx-auto relative z-10 pt-40 pb-20 md:pt-48">
        <div className="mb-20">
          <span className="text-[7px] uppercase tracking-[1em] text-black/30 font-black mb-4 block">Capabilities / 02</span>
          <h2 className="text-4xl md:text-7xl font-serif italic font-black tracking-tighter leading-[0.8]">What We Build</h2>
        </div>

        <div className="flex flex-col space-y-8 md:space-y-12">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group cursor-pointer relative"
            >
              <div className="flex flex-col md:flex-row md:items-baseline md:space-x-12">
                <h3 className="text-3xl md:text-5xl font-display font-light tracking-tight group-hover:italic group-hover:translate-x-4 transition-all duration-700">
                  {service.title}
                </h3>
                <p className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-black/40 group-hover:text-black transition-colors duration-500 mt-2 md:mt-0">
                  {service.desc}
                </p>
              </div>
              <div className="w-full h-[1px] bg-black/5 mt-8 group-hover:bg-black/20 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const PortfolioSlide = ({ onInquire }: { onInquire: (id: Section) => void }) => {
  return (
    <div className="w-full bg-white relative overflow-hidden">
      {/* Decorative Accent - Molten Top Right Corner */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.5 }}
        viewport={{ once: true }}
        transition={{ duration: 2 }}
        className="absolute top-24 -right-24 w-80 md:w-[450px] h-80 md:h-[450px] z-0 pointer-events-none overflow-hidden animate-molten-drift"
      >
        <img 
          src="https://i.imgur.com/VOBI5PC.jpg" 
          alt="" 
          className="w-full h-full object-contain grayscale"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Editorial Header */}
      <div className="px-8 md:px-24 pt-48 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="text-[7px] uppercase tracking-[1em] text-black/30 mb-6 block">Portfolio / 04</span>
          <h1 className="text-6xl md:text-[12vw] font-serif italic leading-[0.8] tracking-tighter mb-12">
            Selected <br />
            <span className="text-black/10">Narratives.</span>
          </h1>
        </motion.div>
      </div>

      {/* Phone Mockups Section */}
      <div className="px-8 md:px-24 pb-64">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          {[
            { 
              name: "LYRE'S", 
              sub: "", 
              stats: "120K FOLLOWERS · GLOBAL ALCOHOL-FREE BRAND",
              videoUrl: "https://www.youtube.com/embed/8qpW8rJR7yU?autoplay=1&mute=1&loop=1&playlist=8qpW8rJR7yU" 
            },
            { 
              name: "AMASS BRANDS", 
              sub: "Good Twin · Afterdream · Calirosa · Pizzolato", 
              stats: "100K FOLLOWERS ACROSS BRANDS",
              videoUrl: "https://www.youtube.com/embed/eI5N2SjdbAA?autoplay=1&mute=1&loop=1&playlist=eI5N2SjdbAA" 
            },
            { 
              name: "CHANTRESS SEBA", 
              sub: "", 
              stats: "3M FOLLOWERS ACROSS ALL PLATFORMS",
              videoUrl: "https://www.youtube.com/embed/DDxhKwYvokM?autoplay=1&mute=1&loop=1&playlist=DDxhKwYvokM" 
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="flex flex-col items-center"
            >
              <div className="w-full aspect-[9/19] bg-black rounded-[3rem] border-[8px] border-black/5 shadow-2xl relative overflow-hidden group">
                <iframe
                  src={item.videoUrl}
                  className="absolute inset-0 w-full h-full border-none"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title={item.name}
                />
                {/* Subtle Grain Overlay */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />
              </div>
              <div className="mt-8 text-center space-y-2">
                <p className="text-[9px] uppercase tracking-[0.4em] font-black text-black">{item.name}</p>
                {item.sub && (
                  <p className="text-[8px] uppercase tracking-[0.2em] text-black/40 leading-relaxed">
                    {item.sub}
                  </p>
                )}
                {item.stats && (
                  <p className="text-[8px] uppercase tracking-[0.2em] text-black/40 leading-relaxed">
                    {item.stats}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Brand Index Section */}
      <div className="px-8 md:px-24 py-64 bg-black text-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-24">
            <span className="text-[7px] uppercase tracking-[1em] text-white/30 mb-6 block">The Index</span>
            <h2 className="text-6xl md:text-[10vw] font-serif font-black italic tracking-tighter leading-[0.8]">Grouped Brands.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-12">
            {['AMASS', 'Afterdream', 'Calirosa', 'Good Twin', 'Lyre\'s', 'Chantress Seba'].map((brand, i) => (
              <motion.div 
                key={brand}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group flex items-center justify-between border-b border-white/10 pb-8 cursor-pointer hover:border-white transition-colors"
              >
                <div className="flex items-center space-x-8">
                  <span className="text-[10px] font-mono text-white/30">0{i + 1}</span>
                  <h3 className="text-3xl md:text-5xl font-display font-light tracking-tight group-hover:italic transition-all">{brand}</h3>
                </div>
                <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Inquiry Line */}
      <div className="py-32 text-center relative">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-[10px] uppercase tracking-[0.8em] text-black/30"
        >
          FULL CASE STUDIES AVAILABLE UPON INQUIRY
        </motion.p>
      </div>
    </div>
  );
};

const ContactSlide = () => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center px-8 md:px-24 pt-48 pb-32 relative overflow-hidden">
      {/* Decorative Accent - Molten Bottom Right Side */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.5 }}
        viewport={{ once: true }}
        transition={{ duration: 2 }}
        className="absolute -bottom-24 -right-24 w-80 md:w-[450px] h-80 md:h-[450px] z-0 pointer-events-none overflow-hidden animate-molten-drift"
      >
        <img 
          src="https://i.imgur.com/19f8mCD.jpg" 
          alt="" 
          className="w-full h-full object-contain grayscale"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Background Visual Texture */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
        <video 
          src="https://player.vimeo.com/external/434045526.sd.mp4?s=c27db3519f478403413a3794c63f69945ad98f5c&profile_id=164&oauth2_token_id=57447761" 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="w-full h-full object-cover grayscale"
        />
      </div>

      <div className="w-full max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-center text-center">
          <div className="mb-24">
            <span className="text-[7px] uppercase tracking-[1em] text-black/30 font-black mb-12 block">Contact / 05</span>
            <h2 className="text-6xl md:text-[10vw] font-serif font-black italic tracking-tighter mb-16 leading-[0.8]">
              Let’s create <br />
              <span className="text-black/20">something felt.</span>
            </h2>
            
            <div className="space-y-16">
              <div className="group">
                <a 
                  href="mailto:hello@socialsphere.co" 
                  className="text-3xl md:text-5xl font-display font-light tracking-tight hover:italic transition-all duration-500"
                >
                  hello@socialsphere.co
                </a>
                <p className="text-[10px] uppercase tracking-[0.3em] text-black/30 mt-6">
                  for collaborations, partnerships, and inquiries
                </p>
              </div>
            </div>
          </div>

          <div className="w-full max-w-3xl mx-auto mt-8">
            <div className="bg-black/[0.02] border border-black/[0.03] rounded-[2.5rem] p-8 md:p-16 backdrop-blur-sm shadow-sm">
              <form className="space-y-12 text-left">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="NAME" 
                      className="w-full bg-transparent border-b border-black/10 py-4 text-[10px] tracking-[0.2em] outline-none focus:border-black transition-colors placeholder:text-black/20" 
                    />
                  </div>
                  <div className="relative">
                    <input 
                      type="email" 
                      placeholder="EMAIL" 
                      className="w-full bg-transparent border-b border-black/10 py-4 text-[10px] tracking-[0.2em] outline-none focus:border-black transition-colors placeholder:text-black/20" 
                    />
                  </div>
                </div>
                <div className="relative">
                  <textarea 
                    placeholder="MESSAGE" 
                    rows={4}
                    className="w-full bg-transparent border-b border-black/10 py-4 text-[10px] tracking-[0.2em] outline-none focus:border-black transition-colors placeholder:text-black/20 resize-none" 
                  />
                </div>
                <button className="text-[10px] uppercase tracking-[0.5em] font-black hover:italic transition-all">
                  send inquiry →
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState<Section>('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <HomeSlide onNext={setActiveTab} />;
      case 'about': return <AboutSlide />;
      case 'services': return <ServicesSlide />;
      case 'portfolio': return <PortfolioSlide onInquire={setActiveTab} />;
      case 'contact': return <ContactSlide />;
      default: return <HomeSlide onNext={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen w-full bg-warm-white text-black relative flex flex-col perspective-1000">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Sidebar Navigation Arrows (Optional) */}
      <div className="fixed bottom-12 right-12 flex space-x-4 z-50">
        <div className="flex flex-col items-end space-y-2 mr-8">
          <div className="flex space-x-2">
            {['home', 'about', 'services', 'portfolio', 'contact'].map((id) => (
              <div 
                key={id} 
                className={`w-8 h-[2px] transition-all duration-500 ${activeTab === id ? "bg-black" : "bg-black/10"}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Footer Meta */}
      <div className="fixed bottom-4 md:bottom-8 left-4 md:left-8 z-50 flex items-center space-x-4 md:space-x-8">
        <p className="text-[7px] md:text-[8px] uppercase tracking-[0.4em] text-black/40">© 2026 Socialsphere Studio</p>
      </div>
    </div>
  );
}
