import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="pt-28">
      {/* Narrative Hero */}
      <section className="py-40 px-8 lg:px-16 max-w-[1200px] mx-auto text-center">
        <motion.h4 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[13px] font-bold uppercase tracking-[6px] mb-12 opacity-40"
        >
          Our Soul, Our Story
        </motion.h4>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-5xl md:text-7xl font-serif italic mb-16 leading-tight"
        >
          "We don't just make garments; we preserve the rhythmic heartbeat of Jaipur's artisan streets."
        </motion.h2>
      </section>

      {/* Visual Storytelling */}
      <section className="py-20 px-8 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <motion.div 
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="aspect-[4/5] overflow-hidden shadow-2xl rounded-sm"
        >
          <img src="/assets/IMG_6523.PNG" className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-1000" alt="Artisan hands" />
        </motion.div>
        <div className="space-y-12 max-w-xl">
          <h3 className="text-4xl font-serif">A Bridge Between Eras</h3>
          <p className="text-xl font-light leading-relaxed opacity-70">
            Every thread woven at FabriartJaipur carries a legacy that spans generations. Our journey began with a simple yet profound realization: the ancient crafts of Sanganer and Bagru were fading into history, while the world craved authentic, slow fashion.
          </p>
          <p className="text-xl font-light leading-relaxed opacity-70">
            We chose to become the bridge. By blending traditional hand block printing and intricate embroidery with modern, globally-relevant silhouettes, we created a language that speaks to both the heritage-lover and the contemporary fashionista.
          </p>
        </div>
      </section>

      {/* Artisan Spotlight */}
      <section className="py-40 bg-[var(--color-beige)] px-8 lg:px-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-heading mb-16">The Artisan Spotlight</h2>
          <p className="text-2xl font-serif italic opacity-60 leading-relaxed mb-24">
            "At the heart of every piece is an artisan whose hands have mastered the dance of the woodblock and the precision of the needle."
          </p>
          <div className="max-w-xl mx-auto mb-24 overflow-hidden shadow-2xl rounded-sm bg-white/50 aspect-[4/5]">
            <img
              src="/assets/artisian-spotlight.jpeg"
              className="w-full h-[110%] object-cover object-top grayscale-[20%] hover:grayscale-0 transition-all duration-1000"
              alt="Artisan spotlight"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div>
              <h4 className="text-3xl font-serif mb-4">50+</h4>
              <p className="text-[10px] font-bold uppercase tracking-[3px] opacity-40">Local Artisan Families</p>
            </div>
            <div>
              <h4 className="text-3xl font-serif mb-4">100%</h4>
              <p className="text-[10px] font-bold uppercase tracking-[3px] opacity-40">Handcrafted Excellence</p>
            </div>
            <div>
              <h4 className="text-3xl font-serif mb-4">Ethical</h4>
              <p className="text-[10px] font-bold uppercase tracking-[3px] opacity-40">Sustainability Standards</p>
            </div>
          </div>
        </div>
      </section>

      {/* From Jaipur to the World */}
      <section className="py-40 px-8 lg:px-16 max-w-[1600px] mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="section-heading">From Jaipur to the World</h2>
            <p className="text-xl font-light leading-relaxed opacity-70 mb-12">
              Our vision is global, but our roots remain firmly planted in the terracotta soil of Jaipur. From our design studio in the Pink City, we dispatch stories of craftsmanship to boutiques and brands across five continents.
            </p>
            <div className="flex space-x-8">
              <div className="w-12 h-[1px] bg-[var(--color-charcoal)] mt-4"></div>
              <p className="text-sm font-bold uppercase tracking-[4px]">Preserving heritage.<br />Designing for the future.</p>
            </div>
          </div>
          <motion.div 
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="order-1 lg:order-2 overflow-hidden shadow-2xl rounded-sm"
          >
            <img src="/assets/IMG_8637.PNG" className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-1000" alt="Global Reach" />
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
