import React, { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Rocket, Github, Twitter, Linkedin, Mail, Languages } from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

// --- Interactive Constellation Star Background ---
const StarField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    interface Star {
      x: number;
      y: number;
      size: number;
      vx: number;
      vy: number;
      opacity: number;
      twinkleSpeed: number;
    }

    const stars: Star[] = [];
    const numStars = 100; // Optimal density for both visual and performance
    const connectionDistance = 110; // Max distance to draw lines between stars
    const mouseConnectionDistance = 150; // Max distance from mouse to stars

    // Mouse coordinates
    let mouse = { x: -9999, y: -9999 };

    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.5 + 0.5,
        vx: (Math.random() - 0.5) * 0.2, // Slow horizontal floating
        vy: (Math.random() - 0.5) * 0.2, // Slow vertical floating
        opacity: Math.random() * 0.7 + 0.3,
        twinkleSpeed: 0.005 + Math.random() * 0.015,
      });
    }

    let animationFrameId: number;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#070a1e'; // new deepSpace background color
      ctx.fillRect(0, 0, width, height);

      // 1. Move and Twinkle Stars
      stars.forEach((star) => {
        star.x += star.vx;
        star.y += star.vy;

        // Wrap around screen boundaries
        if (star.x < 0) star.x = width;
        if (star.x > width) star.x = 0;
        if (star.y < 0) star.y = height;
        if (star.y > height) star.y = 0;

        // Twinkle effect (sine wave oscillation)
        star.opacity += star.twinkleSpeed;
        if (star.opacity > 1 || star.opacity < 0.2) {
          star.twinkleSpeed = -star.twinkleSpeed;
        }

        // Draw star particle
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.abs(star.opacity)})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. Draw Constellation lines (Star-to-Star connections)
      for (let i = 0; i < numStars; i++) {
        for (let j = i + 1; j < numStars; j++) {
          const s1 = stars[i];
          const s2 = stars[j];
          const dx = s1.x - s2.x;
          const dy = s1.y - s2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            const alpha = (1 - dist / connectionDistance) * 0.15; // smooth fade-out
            ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`; // cosmic blue lines
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(s1.x, s1.y);
            ctx.lineTo(s2.x, s2.y);
            ctx.stroke();
          }
        }
      }

      // 3. Draw Mouse-to-Star connections
      if (mouse.x > 0 && mouse.y > 0) {
        stars.forEach((star) => {
          const dx = star.x - mouse.x;
          const dy = star.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouseConnectionDistance) {
            const alpha = (1 - dist / mouseConnectionDistance) * 0.25;
            // Draw gradient line from mouse to star (from cosmic/cyan to nebula/orange)
            const gradient = ctx.createLinearGradient(mouse.x, mouse.y, star.x, star.y);
            gradient.addColorStop(0, `rgba(249, 115, 22, ${alpha})`); // Orange at mouse
            gradient.addColorStop(1, `rgba(6, 182, 212, ${alpha})`); // Cyan at star
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(star.x, star.y);
            ctx.stroke();
          }
        });
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none" />;
};

// --- Custom Cursor ---
const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorOutlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      if (cursorRef.current && cursorOutlineRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
        
        // Add a slight delay for the outline for a fluid feel
        cursorOutlineRef.current.animate({
          left: `${e.clientX}px`,
          top: `${e.clientY}px`
        }, { duration: 500, fill: 'forwards' });
      }
    };

    const addHoverEffect = () => {
      cursorOutlineRef.current?.classList.add('cursor-hover');
    };
    const removeHoverEffect = () => {
      cursorOutlineRef.current?.classList.remove('cursor-hover');
    };

    window.addEventListener('mousemove', moveCursor);
    
    // Attach to clickable elements
    const clickables = document.querySelectorAll('a, button, input, textarea, .hover-target');
    clickables.forEach(el => {
      el.addEventListener('mouseenter', addHoverEffect);
      el.addEventListener('mouseleave', removeHoverEffect);
    });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      clickables.forEach(el => {
        el.removeEventListener('mouseenter', addHoverEffect);
        el.removeEventListener('mouseleave', removeHoverEffect);
      });
    };
  }, [useLocation()]); // Re-run when location changes to attach to new elements

  return (
    <>
      <div ref={cursorRef} className="custom-cursor cursor-dot hidden md:block"></div>
      <div ref={cursorOutlineRef} className="custom-cursor cursor-outline hidden md:block"></div>
    </>
  );
};

// --- Navbar ---
const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    // Update HTML lang attribute
    document.documentElement.lang = language;
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [language]);

  useEffect(() => setIsOpen(false), [pathname]);

  const toggleLanguage = () => {
    setLanguage(language === 'vi' ? 'en' : 'vi');
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-deepSpace/80 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <NavLink to="/" className="flex items-center gap-2 group">
          <Rocket className="text-nebula w-8 h-8 group-hover:rotate-45 transition-transform duration-300" />
          <span className="font-display font-bold text-2xl tracking-wider text-white">NEBUTA<span className="text-nebula">K</span></span>
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => 
                `relative font-body text-sm font-medium tracking-wide transition-colors duration-300 ${isActive ? 'text-cosmic' : 'text-gray-300 hover:text-white'}`
              }
            >
              {({ isActive }) => (
                <>
                  {t(`nav.${item.label.toLowerCase().replace(' ', '')}` as any)}
                  {isActive && (
                    <motion.span layoutId="underline" className="absolute left-0 -bottom-1 w-full h-0.5 bg-gradient-to-r from-nebula to-cosmic" />
                  )}
                </>
              )}
            </NavLink>
          ))}
          
          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300 text-sm font-medium"
            title={language === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt'}
          >
            <Languages size={16} />
            <span>{language === 'vi' ? 'VI' : 'EN'}</span>
          </button>

          <NavLink to="/contact" className="ml-4 px-5 py-2 rounded-full border border-nebula text-nebula hover:bg-nebula hover:text-white transition-all duration-300 text-sm font-bold">
            {t('nav.startProject')}
          </NavLink>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-deepSpace/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => 
                    `text-lg font-medium ${isActive ? 'text-cosmic' : 'text-gray-300'}`
                  }
                >
                  {t(`nav.${item.label.toLowerCase().replace(' ', '')}` as any)}
                </NavLink>
              ))}
              
              {/* Mobile Language Toggle */}
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300 text-sm font-medium w-fit"
              >
                <Languages size={16} />
                <span>{language === 'vi' ? 'Tiếng Việt' : 'English'}</span>
              </button>

              <NavLink to="/contact" className="mt-4 w-full text-center px-5 py-3 rounded-lg bg-nebula text-white font-bold">
                {t('nav.startProject')}
              </NavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// --- Footer ---
const Footer: React.FC = () => {
  const { t } = useLanguage();
  
  return (
    <footer className="relative z-10 bg-deepSpace pt-20 pb-10 border-t border-white/10 overflow-hidden">
      {/* Glow effects */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-nebula/10 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none" />
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Rocket className="text-nebula w-6 h-6" />
              <span className="font-display font-bold text-xl text-white">NEBUTA<span className="text-nebula">K</span></span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              {t('footer.tagline')}
            </p>
            <div className="flex gap-4">
               {[Github, Twitter, Linkedin].map((Icon, i) => (
                 <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-nebula transition-all duration-300">
                   <Icon size={18} />
                 </a>
               ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-display font-bold text-white mb-6">{t('footer.company')}</h4>
            <ul className="space-y-4">
              {[
                { label: t('footer.company.about'), href: '#' },
                { label: t('footer.company.services'), href: '#' },
                { label: t('footer.company.team'), href: '#' },
                { label: t('footer.company.careers'), href: '#' }
              ].map((item) => (
                <li key={item.label}><a href={item.href} className="text-gray-400 hover:text-cosmic transition-colors">{item.label}</a></li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-display font-bold text-white mb-6">{t('footer.services')}</h4>
            <ul className="space-y-4">
              {[
                { label: t('footer.services.webdev'), href: '#' },
                { label: t('footer.services.mobile'), href: '#' },
                { label: t('footer.services.desktop'), href: '#' },
                { label: t('footer.services.ai'), href: '#' },
                { label: t('footer.services.game'), href: '#' },
                { label: t('footer.services.uiux'), href: '#' }
              ].map((item) => (
                <li key={item.label}><a href={item.href} className="text-gray-400 hover:text-cosmic transition-colors">{item.label}</a></li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-display font-bold text-white mb-6">{t('footer.newsletter')}</h4>
            <p className="text-gray-400 mb-4">{t('footer.newsletter.description')}</p>
            <div className="flex gap-2">
              <input type="email" placeholder={t('footer.newsletter.placeholder')} className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white w-full focus:outline-none focus:border-nebula" />
              <button className="bg-nebula hover:bg-nebula-dark text-white px-4 py-2 rounded-lg transition-colors">
                <ArrowRightIcon />
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>{t('footer.copyright')}</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">{t('footer.privacy')}</a>
            <a href="#" className="hover:text-white">{t('footer.terms')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const ArrowRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
)

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="relative min-h-screen text-slate-200 font-body selection:bg-nebula selection:text-white">
      <StarField />
      <CustomCursor />
      <Navbar />
      <main className="pt-24 min-h-[calc(100vh-400px)]">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
