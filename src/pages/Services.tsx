import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    {
      title: 'Custom Sampling',
      desc: 'Transforming your vision into tangible prototypes with artisan precision.'
    },
    {
      title: 'Fabric Sourcing',
      desc: 'Access to premium, sustainable Indian textiles from across the country.'
    },
    {
      title: 'Print Development',
      desc: 'Exclusive hand-block and screen print creation tailored for your brand.'
    },
    {
      title: 'Private Labeling',
      desc: 'End-to-end manufacturing for your label with custom branding and tags.'
    },
    {
      title: 'Bulk Production',
      desc: 'Scalable production capacity maintaining strict artisan quality standards.'
    }
  ];

  return (
    <div className="pt-28 bg-[var(--color-ivory)]">
      <section className="py-24 px-8 lg:px-16 max-w-4xl mx-auto text-center">
        <h2 className="section-heading mb-8">Bespoke Manufacturing Services</h2>
        <p className="text-xl font-light opacity-60 leading-relaxed">
          We partner with global boutiques and fashion brands to bring handcrafted excellence to their collections.
        </p>
      </section>

      <section className="py-24 bg-[var(--color-beige)] px-8 lg:px-16">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white p-12 border border-black/5 group cursor-pointer"
            >
              <span className="luxury-link mb-6 inline-block">Service 0{i + 1}</span>
              <h3 className="text-2xl font-serif mb-6">{service.title}</h3>
              <p className="text-sm font-light opacity-60 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Partnership CTA */}
      <section className="py-40 px-8 lg:px-16 text-center">
        <div className="max-w-2xl mx-auto space-y-12">
          <h2 className="text-4xl font-serif">Start Your Journey With Us</h2>
          <p className="text-lg font-light opacity-60">
            Whether you are a boutique designer or a global retailer, our team is ready to help you navigate the beautiful world of Indian textiles.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Services;
