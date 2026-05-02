import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import AutoImageChanger from '../components/AutoImageChanger';

const Home = () => {
  const heroSlides = [
    {
      img: '/assets/IMG_5473 (1).jpg',
      subtitle: 'Preserving heritage. Designing for the future.',
      title: 'Where Tradition Meets Contemporary Fashion',
      link: '/contact',
      btnText: 'Work With Us'
    },
    {
      img: '/assets/IMG_6523.PNG',
      subtitle: 'Centuries-old techniques, modern silhouettes.',
      title: 'The Art of Hand Block Printing',
      link: '/craft',
      btnText: 'Explore Craft'
    },
    {
      img: '/assets/IMG_8650.JPG (1).jpeg',
      subtitle: 'Ethically made. Artistically designed.',
      title: 'Our Sustainable Collections',
      link: '/products',
      btnText: 'View Collections'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500); // Speeded up from 6000
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const crafts = [
    { title: 'Hand Block Printing', desc: 'Ancient rhythmic woodblock techniques.' },
    { title: 'Screen Printing', desc: 'Precision precision for complex patterns.' },
    { title: 'Embroidery', desc: 'Hand-guided threadwork and embellishments.' },
    { title: 'Surface Design', desc: 'Custom development for unique textures.' }
  ];

  const products = [
    { name: 'Dresses', images: ['/assets/collection/d1.webp', '/assets/collection/d2.webp', '/assets/collection/d3.webp'] },
    { name: 'Co-ord Sets', images: ['/assets/collection/co.webp'] },
    { name: 'Shirts', images: ['/assets/collection/S1.webp', '/assets/collection/S2.webp'] },
    { name: 'Quilted Jackets', images: ['/assets/collection/jacket.webp'] }
  ];

  const processSteps = [
    'Design Consultation',
    'Sampling & Prototyping',
    'Production Planning',
    'Quality Assurance',
    'Worldwide Dispatch'
  ];

  return (
    <div className="bg-[var(--color-ivory)]">
      {/* Hero Section */}
      <section className="relative min-h-[100svh] min-h-[100dvh] flex items-center justify-center overflow-hidden pt-24">
        <div className="absolute inset-0 z-0 bg-[var(--color-charcoal)]">
          <AnimatePresence>
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }} 
              className="absolute inset-0"
            >
              <motion.img
                src={heroSlides[currentSlide].img}
                className="w-full h-full object-cover grayscale-[30%]"
                alt="Artisan background"
              />
              <div className="absolute inset-0 bg-black/40"></div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative z-10 text-center text-white px-8 max-w-5xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.h4 
                className="text-[12px] font-bold uppercase tracking-[6px] mb-8"
              >
                {heroSlides[currentSlide].subtitle}
              </motion.h4>
              <motion.h1 
                className="text-5xl md:text-8xl font-serif mb-12 leading-tight"
              >
                {heroSlides[currentSlide].title.split(' ').map((word, i) => (
                  <span key={i} className="inline-block mr-4">
                    {word === 'Contemporary' ? <span className="italic font-light">{word}</span> : word}
                  </span>
                ))}
              </motion.h1>
              <motion.div>
                <Link to={heroSlides[currentSlide].link} className="btn-artisan">
                  {heroSlides[currentSlide].btnText}
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex space-x-4 pb-6">
          {heroSlides.map((_, i) => (
            <button 
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-1 transition-all duration-500 ${i === currentSlide ? "w-12 bg-white" : "w-4 bg-white/30"}`}
            />
          ))}
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-40 px-8 lg:px-16 max-w-[1600px] mx-auto">
        <div className="flex justify-between items-end mb-24">
          <h2 className="section-heading mb-0">Collections</h2>
          <Link to="/products" className="luxury-link">View All</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {products.map((product, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="aspect-[3/4] overflow-hidden mb-8 bg-black/[0.02]">
                <AutoImageChanger 
                  images={product.images} 
                  alt={product.name} 
                  interval={3500 + i * 500} 
                  objectFit="cover"
                />
              </div>
              <h3 className="text-xl font-serif tracking-wide">{product.name}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process Journey */}
      <section className="py-40 bg-[var(--color-charcoal)] text-white">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
            <div>
              <h2 className="section-heading text-white">Our Production Journey</h2>
              <p className="text-xl font-light opacity-60 leading-relaxed">
                From initial design consultation to worldwide dispatch, our process ensures excellence at every touchpoint.
              </p>
            </div>
            <div className="space-y-12">
              {processSteps.map((step, i) => (
                <div key={i} className="flex items-center group p-6 -mx-6 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all duration-500 cursor-pointer">
                  <span className="text-3xl font-serif mr-12 text-[var(--color-terracotta)] opacity-40 group-hover:opacity-100 transition-opacity">0{i + 1}</span>
                  <h3 className="text-2xl font-serif tracking-widest uppercase">{step}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Craft Expertise */}
      <section className="bg-[var(--color-beige)] py-40 px-8 lg:px-16">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center mb-24">
            <h2 className="section-heading">Our Craft Expertise</h2>
            <p className="uppercase tracking-[4px] text-[13px] font-bold opacity-40">The human touch in every fiber</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {crafts.map((craft, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="glass-card text-center"
              >
                <h3 className="text-2xl font-serif mb-4">{craft.title}</h3>
                <p className="text-sm font-light opacity-60 leading-relaxed">{craft.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story Preview - NOW A COLLECTION GRID */}
      <section className="py-40 px-8 lg:px-16 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h4 className="luxury-link mb-8 inline-block">Our Mission</h4>
            <h2 className="section-heading">Connecting Artisan Soul with Global Silhouettes</h2>
            <p className="text-xl font-light text-[var(--color-charcoal)]/70 leading-relaxed mb-12">
              At FabriartJaipur, we believe Indian craftsmanship deserves a global stage. We work closely with talented local artisans, helping preserve traditional techniques while creating sustainable opportunities for their craft to grow.
            </p>
            <Link to="/about" className="text-sm font-bold uppercase tracking-[2px] flex items-center group">
              Read Our Story <ArrowUpRight className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={18} />
            </Link>
          </motion.div>
          
          <div className="grid grid-cols-2 gap-6 relative">
            {[
              { src: 'IMG_3547.jpg', alt: 'Finished Garment' },
              { src: 'Ourmission2.jpeg', alt: 'Craft Detail' },
              { src: 'IMG_1151.jpeg', alt: 'Traditional Pattern' },
              { src: 'Ourmission1.jpeg', alt: 'Artisan Work' }
              
            ].map((img, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="aspect-square overflow-hidden shadow-xl"
              >
                <img 
                  src={`/assets/${img.src}`} 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" 
                  alt={img.alt} 
                />
              </motion.div>
            ))}
            <div className="absolute inset-0 bg-[var(--color-terracotta)]/5 -z-10 scale-110 blur-3xl"></div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-40 px-8 lg:px-16 max-w-[1600px] mx-auto text-center">
        <h2 className="section-heading mb-24 italic">Why Brands Choose Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12">
          {[
            'Artisan-made authenticity',
            'Modern design approach',
            'Flexible MOQ',
            'Ethical production',
            'Export-ready quality'
          ].map((item, i) => (
            <div key={i} className="space-y-4">
              <div className="h-[1px] w-12 bg-[var(--color-terracotta)] mx-auto mb-8"></div>
              <h4 className="text-[13px] font-bold uppercase tracking-[2px]">{item}</h4>
            </div>
          ))}
        </div>
        <div className="mt-40">
          <Link to="/contact" className="btn-artisan">Start Your Collection With Us</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
