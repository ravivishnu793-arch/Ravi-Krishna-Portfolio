import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CertificateModal = ({ certificate, onClose }) => {
  useEffect(() => {
    if (!certificate) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${certificate.title} certificate`}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose}></div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#141414] border border-white/15 rounded-3xl shadow-[0_40px_100px_rgba(0,0,0,0.9)] p-4 md:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate"
              className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-white/5 border border-white/15 text-white hover:bg-red-600 hover:border-red-600 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500 z-10"
            >
              ✕
            </button>

            <div className="space-y-6 pt-6">
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/40 flex items-center justify-center min-h-[260px]">
                {certificate.image ? (
                  <img src={certificate.image} alt={`${certificate.title} certificate`} className="w-full h-auto object-contain" />
                ) : (
                  <div className="py-16 flex flex-col items-center gap-3 text-white/30">
                    <svg className="w-16 h-16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span className="text-xs font-mono uppercase tracking-widest">Certificate image not added yet</span>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <h3 className="text-xl md:text-2xl font-black text-white">{certificate.title}</h3>
                <p className="text-sm text-white/70">{certificate.organization}</p>
                <div className="flex flex-wrap gap-2 text-xs font-mono text-white/50 pt-1">
                  <span>{certificate.date}</span>
                  {certificate.credentialId && (
                    <>
                      <span>•</span>
                      <span>ID: {certificate.credentialId}</span>
                    </>
                  )}
                </div>
              </div>

              {certificate.description && (
                <p className="text-sm text-white/70 font-light leading-relaxed">{certificate.description}</p>
              )}

              {certificate.topics?.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {certificate.topics.map((topic) => (
                    <span key={topic} className="text-xs font-mono text-white/80 bg-white/5 border border-white/10 px-3 py-1 rounded">
                      {topic}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
                {certificate.image && (
                  <a
                    href={certificate.image}
                    download={`${certificate.title}.png`}
                    className="px-5 py-2.5 rounded bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-red-600 hover:text-white transition-colors"
                  >
                    Download
                  </a>
                )}
                {certificate.verificationLink ? (
                  <a
                    href={certificate.verificationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded bg-transparent border border-red-600/60 text-white font-bold text-xs uppercase tracking-widest hover:bg-red-600/10 transition-colors"
                  >
                    Verify
                  </a>
                ) : null}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CertificateModal;
