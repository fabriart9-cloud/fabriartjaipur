import { motion } from 'framer-motion';
import AutoImageChanger from '../components/AutoImageChanger';

const Products = () => {
  const allProducts = [
    { 
      name: 'Dresses', 
      images: ['/assets/collection/d1.webp', '/assets/collection/d2.webp', '/assets/collection/d3.webp'], 
      category: 'Contemporary' 
    },
    { 
      name: 'Co-ord Sets', 
      images: ['/assets/collection/co.webp'], 
      category: 'Modern' 
    },
    { 
      name: 'Shirts', 
      images: ['/assets/collection/S1.webp', '/assets/collection/S2.webp'], 
      category: 'Essentials' 
    },
    { 
      name: 'Quilted Jackets', 
      images: ['/assets/collection/jacket.webp'], 
      category: 'Winter' 
    },
    { 
      name: 'Accessories', 
      images: ['/assets/IMG_8442.webp', '/assets/collection/a2.webp'], 
      category: 'Handcrafted' 
    },
  ];

  return (
    <div className="pt-28 bg-[var(--color-ivory)]">
      <section className="py-24 px-8 lg:px-16 text-center">
        <h2 className="section-heading mb-6">The Collections</h2>
        <p className="text-[13px] font-bold uppercase tracking-[4px] opacity-40">Excellence in every silhouette</p>
      </section>

      {/* Products Grid */}
      <section className="pb-40 px-8 lg:px-16">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {allProducts.map((product, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden mb-8 bg-black/[0.02]">
                <AutoImageChanger 
                  images={product.images} 
                  alt={product.name} 
                  interval={3000 + (i % 3) * 500} 
                  objectFit="cover"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-700 pointer-events-none"></div>
              </div>
              <div className="flex justify-between items-end border-b border-black/5 pb-4">
                <div>
                  <h3 className="text-2xl font-serif">{product.name}</h3>
                  <span className="text-[10px] font-bold uppercase tracking-[3px] opacity-30">{product.category}</span>
                </div>
                <span className="text-sm font-light opacity-50">Discovery →</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Products;
