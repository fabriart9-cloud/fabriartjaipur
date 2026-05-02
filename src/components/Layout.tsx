import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import { useState, useEffect } from 'react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine navbar background and text color based on page and scroll state
  const navBg = isHome 
    ? (isScrolled ? "bg-[var(--color-ivory)]/90 backdrop-blur-xl border-b border-black/10 py-4" : "bg-transparent py-8")
    : "bg-[var(--color-ivory)]/90 backdrop-blur-xl border-b border-black/10 py-4";

  const textColor = (isHome && !isScrolled) ? "text-white" : "text-[var(--color-charcoal)]";

  return (
    <nav className={`fixed w-full z-50 transition-all duration-700 ${navBg}`}>
      <div className="max-w-[1600px] mx-auto px-8 lg:px-16">
        <div className="flex justify-between items-center">
          <Link to="/" className={`text-2xl font-serif tracking-[8px] uppercase font-black transition-colors duration-500 ${textColor}`}>
            Fabriart
          </Link>
          
          <div className="hidden lg:flex space-x-12 items-center">
            {['Home', 'About', 'Craft', 'Products', 'Services', 'Contact'].map((item) => (
              <Link 
                key={item}
                to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`} 
                className={`luxury-link !text-[11px] transition-colors duration-500 ${textColor}`}
              >
                {item === 'About' ? 'Our Story' : item === 'Products' ? 'Collections' : item}
              </Link>
            ))}
          </div>

          <button 
            className={`lg:hidden transition-colors duration-500 ${textColor}`} 
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X strokeWidth={1} /> : <Menu strokeWidth={1} />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-[var(--color-ivory)] border-t border-black/5 p-12 space-y-8 max-h-[100dvh] overflow-y-auto text-center">
          <Link to="/" className="block text-2xl font-serif" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/about" className="block text-2xl font-serif" onClick={() => setIsOpen(false)}>Our Story</Link>
          <Link to="/craft" className="block text-2xl font-serif" onClick={() => setIsOpen(false)}>The Craft</Link>
          <Link to="/products" className="block text-2xl font-serif" onClick={() => setIsOpen(false)}>Collections</Link>
          <Link to="/services" className="block text-2xl font-serif" onClick={() => setIsOpen(false)}>Services</Link>
          <Link to="/contact" className="block text-2xl font-serif" onClick={() => setIsOpen(false)}>Contact</Link>
        </div>
      )}
    </nav>
  );
};

export const Footer = () => (
  <footer className="bg-[var(--color-beige)] py-32 px-8 lg:px-16">
    <div className="max-w-[1600px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
        <div className="space-y-8">
          <h3 className="text-2xl font-serif tracking-[4px] uppercase font-black">Fabriart</h3>
          <p className="text-sm font-light leading-relaxed opacity-70">
            Preserving heritage. Designing for the future.<br />
            Handcrafted with love in Jaipur, India.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-[var(--color-terracotta)] transition-colors"><Globe size={20} strokeWidth={1.5} /></a>
          </div>
        </div>
        <div>
          <h4 className="text-[14px] font-extrabold text-black uppercase tracking-[3px] mb-10">Quick Links</h4>
          <ul className="space-y-4 text-sm font-light">
            <li><Link to="/about" className="hover:text-[var(--color-terracotta)] transition-colors">Our Story</Link></li>
            <li><Link to="/craft" className="hover:text-[var(--color-terracotta)] transition-colors">The Craft</Link></li>
            <li><Link to="/products" className="hover:text-[var(--color-terracotta)] transition-colors">Collections</Link></li>
            <li><Link to="/contact" className="hover:text-[var(--color-terracotta)] transition-colors">Work With Us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-[14px] font-extrabold text-black uppercase tracking-[3px] mb-10">Contact</h4>
          <p className="text-sm font-light leading-relaxed opacity-70">
            Jaipur, Rajasthan, India<br /><br />
            fabriartjaipur@gmail.com<br />
            @fabriartjaipur
          </p>
        </div>
      </div>
      <div className="mt-32 pt-12 border-t border-black/5 text-center">
        <p className="text-[13px] font-bold uppercase tracking-[4px] opacity-30">© 2026 FabriartJaipur. From Jaipur to the World.</p>
      </div>
    </div>
  </footer>
);
