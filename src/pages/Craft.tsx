import { motion } from 'framer-motion';

const Craft = () => {
  const techniques = [
    {
      title: 'Hand Block Printing',
      desc: 'A labor of love where each pattern is hand-carved onto teak wood blocks. The artisan then stamps the fabric with rhythmic precision, creating subtle variations that make every meter unique.',
      img: 'handblock-printing.PNG'
    },
    {
      title: 'Artisanal Embroidery',
      desc: 'From delicate Zardosi to traditional Kantha, our embroidery techniques are hand-guided by master craftsmen. Each stitch adds a layer of story and texture to the contemporary silhouettes.',
      img: 'artisian-embriodery.jpeg'
    },
    {
      title: 'Screen Printing',
      desc: 'For more intricate and vibrant patterns, we employ traditional screen printing methods. This technique allows for greater detail and color layering, perfectly suited for our modern aesthetic collections.',
      img: 'IMG_6641.JPG.jpeg'
    },
    {
      title: 'Surface Design',
      desc: 'We experiment with custom surface developments, blending traditional dyes with modern treatments to create textures that are as unique as the souls that wear them.',
    }
  ];

  return (
    <div className="pt-28 bg-[var(--color-ivory)]">
      <section className="py-32 px-8 lg:px-16 text-center max-w-4xl mx-auto">
        <h2 className="section-heading mb-12">The Human Touch</h2>
        <div className="max-w-3xl mx-auto mb-12 h-[500px] overflow-hidden shadow-2xl rounded-sm">
          <img
            src="/assets/human-touch.jpeg"
            className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-1000"
            alt="The human touch"
          />
        </div>
        <p className="text-xl font-light opacity-70 leading-relaxed italic">
          "Behind every block, every needle, and every dye-vat is a person whose family has practiced these arts for centuries. We are here to ensure their song is heard worldwide."
        </p>
      </section>

      {/* Techniques Detail */}
      <section className="pb-40 space-y-40 px-8 lg:px-16">
        {techniques.map((tech, i) => (
          <div key={i} className={`flex flex-col ${tech.img ? (i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse') : 'items-center'} gap-24 items-center max-w-[1600px] mx-auto`}>
            {tech.img && (
              <motion.div 
                initial={{ opacity: 0, scale: 1.05 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2 }}
                className="lg:w-1/2 h-[450px] overflow-hidden"
              >
                <img src={`/assets/${tech.img}`} className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-1000" alt={tech.title} />
              </motion.div>
            )}
            <div className={`${tech.img ? 'lg:w-1/2' : 'max-w-2xl text-center'} space-y-8`}>
              <span className="text-[10px] font-bold uppercase tracking-[4px] opacity-40">Technique 0{i + 1}</span>
              <h3 className="text-4xl font-serif">{tech.title}</h3>
              <p className="text-xl font-light leading-relaxed opacity-70">
                {tech.desc}
              </p>
              <div className={`h-[1px] w-24 bg-[var(--color-terracotta)] ${!tech.img && 'mx-auto'}`}></div>
            </div>
          </div>
        ))}
      </section>

      {/* Behind the Scenes Grid */}
      <section className="py-40 bg-[var(--color-charcoal)] text-white px-8 lg:px-16">
        <div className="max-w-[1600px] mx-auto">
          <h2 className="section-heading text-white text-center mb-24">Behind the Scenes</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['BTS1.jpeg', 'BTS2.jpeg', 'BTS3.jpeg', 'BTS4.PNG'].map((img, i) => (
              <div key={i} className="aspect-square overflow-hidden">
                <img src={`/assets/${img}`} className="w-full h-full object-cover opacity-50 hover:opacity-100 transition-opacity duration-700 cursor-pointer" alt="Artisan process" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Craft;
