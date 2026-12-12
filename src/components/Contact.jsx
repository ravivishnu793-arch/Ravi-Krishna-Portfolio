import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useData } from '../context/DataContext';

const Contact = () => {
  const ref = useRef(null);
  const { data } = useData();
  const contact = data.contact;

  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', message: '', permission: false });

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '20%']);

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [id]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.permission) {
      alert('Please accept the contact permission checkbox.');
      return;
    }
    // No backend is wired up in this static site, so we hand off to the
    // visitor's email client with the message pre-filled.
    const subject = encodeURIComponent(`Portfolio contact from ${formData.firstName} ${formData.lastName}`.trim());
    const body = encodeURIComponent(`${formData.message}\n\n— ${formData.firstName} ${formData.lastName} (${formData.email})`);
    if (contact.email) {
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    }
    setFormData({ firstName: '', lastName: '', email: '', message: '', permission: false });
  };

  const socials = [
    { label: 'Email', href: contact.email ? `mailto:${contact.email}` : '', display: contact.email },
    { label: 'GitHub', href: contact.github, display: contact.github?.replace(/^https?:\/\//, '') },
    { label: 'LinkedIn', href: contact.linkedin, display: contact.linkedin?.replace(/^https?:\/\//, '') },
  ].filter((s) => s.href);

  return (
    <section ref={ref} id="contact" className="bg-[#0b0b0b] w-full min-h-screen min-h-[100svh] relative overflow-hidden flex items-end pt-32 pb-0 border-t border-white/10 select-none">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/15 rounded-full blur-[160px] pointer-events-none z-0"></div>

      <motion.div
        style={{ y }}
        className="absolute top-0 left-0 w-full h-full flex flex-col justify-start items-center overflow-hidden pointer-events-none z-0 pt-16 md:pt-12 opacity-10"
      >
        <h1
          className="text-[25vw] leading-[0.75] font-black text-red-600 uppercase tracking-tighter select-none scale-y-[1.6] origin-top"
          style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
        >
          CONTACT
        </h1>
      </motion.div>

      <div className="relative z-10 w-full flex justify-end items-end">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="bg-[#141414]/95 backdrop-blur-2xl border-t border-l border-white/15 w-full md:w-[90%] lg:w-[82%] p-6 sm:p-8 md:p-16 text-white flex flex-col justify-between rounded-tl-[3rem] shadow-[0_-25px_60px_rgba(0,0,0,0.9)] relative overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent opacity-90"></div>

          <div className="flex flex-col gap-2 mb-10 md:mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded bg-red-600/10 border border-red-600/30 text-xs font-mono uppercase tracking-widest text-red-500 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping"></span>
              <span>06 // GET IN TOUCH</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white">{contact.heading}</h2>
            <p className="text-lg md:text-xl text-white/85 font-medium">{contact.mainText}</p>
            <p className="text-sm md:text-base text-white/60 font-light leading-relaxed max-w-xl">{contact.description}</p>
          </div>

          {socials.length > 0 && (
            <div className="flex flex-wrap gap-4 md:gap-6 mb-10 text-xs font-mono uppercase tracking-widest">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.label === 'Email' ? undefined : '_blank'}
                  rel={s.label === 'Email' ? undefined : 'noopener noreferrer'}
                  className="flex min-w-0 max-w-full items-center gap-2 px-4 py-2 rounded bg-white/5 border border-white/10 text-white/80 hover:text-red-500 hover:border-red-600/40 transition-colors"
                >
                  {s.label} <span className="min-w-0 break-all text-white/40 normal-case">{s.display}</span>
                </a>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-12 md:gap-16 w-full">
            <div className="flex flex-col md:flex-row gap-12 md:gap-20 w-full">
              <div className="flex-1 flex flex-col gap-10">
                <div className="relative">
                  <input
                    type="text"
                    id="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="First Name"
                    required
                    className="w-full bg-transparent border-b border-white/20 pb-3 text-lg focus:outline-none focus:border-red-600 transition-colors placeholder-white/40 font-medium rounded-none text-white"
                  />
                </div>
                <div className="relative">
                  <input
                    type="text"
                    id="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Last Name"
                    required
                    className="w-full bg-transparent border-b border-white/20 pb-3 text-lg focus:outline-none focus:border-red-600 transition-colors placeholder-white/40 font-medium rounded-none text-white"
                  />
                </div>
                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email Address"
                    required
                    className="w-full bg-transparent border-b border-white/20 pb-3 text-lg focus:outline-none focus:border-red-600 transition-colors placeholder-white/40 font-medium rounded-none text-white"
                  />
                </div>
              </div>

              <div className="flex-1 flex flex-col">
                <div className="relative h-full flex flex-col">
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Type your message here..."
                    required
                    className="w-full h-full min-h-[140px] bg-transparent border-b border-white/20 pb-3 text-lg focus:outline-none focus:border-red-600 transition-colors placeholder-white/40 font-medium resize-none rounded-none text-white"
                  ></textarea>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-12 mt-4 pt-6 border-t border-white/10">
              <div className="flex-1 flex items-start gap-4 text-sm font-light text-white/70">
                <input
                  type="checkbox"
                  id="permission"
                  checked={formData.permission}
                  onChange={handleChange}
                  className="mt-1 w-4 h-4 rounded-sm border-white/30 bg-transparent text-red-600 focus:ring-0 focus:ring-offset-0 cursor-pointer"
                  style={{ accentColor: '#E50914' }}
                />
                <label htmlFor="permission" className="cursor-pointer max-w-[280px] leading-snug">
                  I give permission to contact me at this email address.
                </label>
              </div>

              <div className="flex-1 flex flex-col gap-8 text-xs text-white/50 font-light">
                <p className="leading-relaxed max-w-[400px]">
                  Submitting opens your email client with this message pre-filled — this site has no backend server.
                </p>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-6">
                  <p className="max-w-[250px] leading-relaxed">Ready to start a project or collaboration? Send a direct signal.</p>

                  <button
                    type="submit"
                    className="px-8 py-3.5 rounded bg-red-600 text-white font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-red-700 transition-all duration-300 group whitespace-nowrap shadow-[0_0_20px_rgba(229,9,20,0.6)] hover:scale-105"
                  >
                    Send Message
                    <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
