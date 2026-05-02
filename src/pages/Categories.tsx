import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Categories = () => {
  const allCategories = [
    { name: 'Bedding', img: 'IMG_6523.PNG', count: '120+ Designs' },
    { name: 'Table Linen', img: 'IMG_5656.JPG.jpeg', count: '80+ Designs' },
    { name: 'Bath & Spa', img: 'IMG_5661.JPG.jpeg', count: '45+ Designs' },
    { name: 'Kitchen', img: 'IMG_5664.JPG.jpeg', count: '60+ Designs' },
    { name: 'Cushions', img: 'IMG_7098.PNG', count: '150+ Designs' },
    { name: 'Accessories', img: 'IMG_6598.PNG', count: '40+ Designs' },
  ];

  return (
    <div className="pt-24">
      <section className="bg-brand-beige py-20">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-5xl font-serif mb-6">Our Collections</h2>
          <p className="text-brand-charcoal/60 uppercase tracking-[3px] text-xs">Exquisite textiles for every corner of the home</p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {allCategories.map((cat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <Link to={`/categories/${cat.name.toLowerCase().replace(' ', '-')}`}>
                  <div className="relative aspect-square overflow-hidden mb-8">
                    <img src={`/assets/${cat.img}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt={cat.name} />
                    <div className="absolute inset-0 bg-brand-charcoal/0 group-hover:bg-brand-charcoal/20 transition-all duration-500"></div>
                  </div>
                  <div className="flex justify-between items-center border-b border-black/10 pb-4">
                    <h3 className="text-2xl font-serif">{cat.name}</h3>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">{cat.count}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Categories;
