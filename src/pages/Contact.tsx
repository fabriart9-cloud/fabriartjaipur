import { useState } from 'react';
import { Mail, MapPin, Globe } from 'lucide-react';

const Contact = () => {
  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!accessKey) {
      setStatus('error');
      setErrorMessage('Missing Web3Forms access key.');
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.set('access_key', accessKey);

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
        setErrorMessage(data.message || 'Submission failed. Please try again.');
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage('Unable to submit form right now.');
    }
  };

  return (
    <div className="pt-28 bg-[var(--color-ivory)]">
      <section className="py-24 px-8 lg:px-16 text-center">
        <h2 className="section-heading mb-6">Connect With Us</h2>
        <p className="text-[13px] font-bold uppercase tracking-[4px] opacity-40 italic">From Jaipur to the World</p>
      </section>

      <section className="pb-40 px-8 lg:px-16">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-32">
          {/* Info Side */}
          <div className="space-y-20">
            <div>
              <h3 className="text-3xl font-serif mb-10 italic">Let's create something beautiful together.</h3>
              <p className="text-xl font-light leading-relaxed opacity-60">
                Whether you have a specific collection in mind or just want to learn more about our artisan processes, we'd love to hear from you.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-center space-x-6">
                <div className="w-12 h-12 rounded-full border border-black/5 flex items-center justify-center">
                  <MapPin size={20} strokeWidth={1} />
                </div>
                <span className="text-sm font-light">Jaipur, Rajasthan, India</span>
              </div>
              <div className="flex items-center space-x-6">
                <div className="w-12 h-12 rounded-full border border-black/5 flex items-center justify-center">
                  <Mail size={20} strokeWidth={1} />
                </div>
                <span className="text-sm font-light">fabriartjaipur@gmail.com</span>
              </div>
              <div className="flex items-center space-x-6">
                <div className="w-12 h-12 rounded-full border border-black/5 flex items-center justify-center">
                  <Globe size={20} strokeWidth={1} />
                </div>
                <span className="text-sm font-light">@fabriartjaipur</span>
              </div>
            </div>

            {/* Instagram Feed Placeholder */}
            <div className="pt-10">
              <h4 className="text-[10px] font-bold uppercase tracking-[4px] mb-8 opacity-40">Follow Our Journey</h4>
              <div className="grid grid-cols-3 gap-4">
                {['f1.PNG', 'f2.PNG', 'f3.PNG'].map((img, i) => (
                  <div key={i} className="aspect-square bg-gray-100 overflow-hidden">
                    <img src={`/assets/${img}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" alt="Instagram post" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white p-12 md:p-20 shadow-2xl transition-transform duration-500 hover:scale-[1.02]">
            <h3 className="text-3xl font-serif mb-12">Business Inquiry</h3>
            <form className="space-y-10" onSubmit={handleSubmit}>
              <input type="hidden" name="subject" value="New business inquiry" />
              <input type="hidden" name="from_name" value="FabriArt Jaipur" />
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[3px] opacity-30">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full border-b border-black/10 py-4 focus:border-[var(--color-terracotta)] outline-none transition-colors bg-transparent"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[3px] opacity-30">Email Address</label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full border-b border-black/10 py-4 focus:border-[var(--color-terracotta)] outline-none transition-colors bg-transparent"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[3px] opacity-30">Message</label>
                <textarea
                  rows={4}
                  name="message"
                  required
                  className="w-full border-b border-black/10 py-4 focus:border-[var(--color-terracotta)] outline-none transition-colors bg-transparent resize-none"
                ></textarea>
              </div>
              <button type="submit" className="btn-artisan w-full" disabled={status === 'submitting'}>
                {status === 'submitting' ? 'Sending...' : 'Start Your Collection With Us'}
              </button>
              {status === 'success' && (
                <p className="text-sm text-[var(--color-terracotta)]">Thanks for reaching out. We will get back to you soon.</p>
              )}
              {status === 'error' && (
                <p className="text-sm text-red-600">{errorMessage}</p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
