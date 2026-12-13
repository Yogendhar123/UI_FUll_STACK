import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, ExternalLink, Download, CheckCircle2, FileText, ShieldCheck } from 'lucide-react';
import { certifications, credlyProfileUrl } from '../constants';

export const Certifications: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  return (
    <section id="certifications" className="section-shell py-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="section-kicker justify-center"><ShieldCheck size={13} /> CONTINUOUS LEARNING</div>
          <h2 className="mt-4 text-3xl md:text-5xl font-display font-bold tracking-tight text-gray-900 dark:text-white mb-4">
            Credentials & <span className="gradient-text">certifications</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Credentials that validate my expertise in building with and applying
            modern AI tools.
          </p>
        </motion.div>

        <div ref={ref} className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              whileHover={{ scale: 1.02, y: -4 }}
              className={`credential-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white p-6 text-center shadow-[0_12px_35px_rgba(20,25,35,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(20,25,35,0.12)] dark:border-dark-border dark:bg-dark-card ${cert.shortName === 'GitHub Copilot' ? 'ring-1 ring-primary-500/40' : ''}`}
            >
              {cert.shortName === 'GitHub Copilot' && <div className="absolute right-4 top-4 z-10 rounded-full border border-primary-500/30 bg-primary-500/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.15em] text-primary-700 dark:text-primary-300">Latest</div>}
              <div className={`mb-5 flex w-full items-center justify-center overflow-hidden rounded-xl bg-gray-50 dark:bg-dark-surface ${cert.shortName === 'GitHub Copilot' ? 'aspect-[16/9] p-1' : 'h-32 p-4'}`}>
                {cert.shortName === 'GitHub Copilot' && 'certificatePreviewImage' in cert && cert.certificatePreviewImage ? (
                  <div className="flex h-full w-full items-center justify-center gap-3 px-3 py-2">
                    <img
                      src={cert.badgeImage}
                      alt="GitHub Copilot certification badge"
                      loading="lazy"
                      className="h-full w-auto max-w-[34%] object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* <div className="h-[82%] min-w-0 flex-1 overflow-hidden rounded-lg border border-gray-200/80 bg-white shadow-sm dark:border-dark-border">
                      <img
                        src={cert.certificatePreviewImage}
                        alt="Microsoft GitHub Copilot certificate for Yogendhar Bolisetti"
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div> */}
                  </div>
                ) : (
                  <img
                    src={cert.badgeImage}
                    alt={`${cert.title} credential`}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
                  />
                )}
              </div>

              <div className="flex items-center gap-2 mb-2">
                <Award size={16} className="text-primary-500" />
                <span className="text-xs font-medium uppercase tracking-wide text-primary-600 dark:text-primary-400">
                  {cert.issuer}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                {cert.title}
              </h3>

              <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1 mb-4">
                <p>
                  Issued {cert.issueDate} &middot; Expires {cert.expiryDate}
                </p>
                {cert.credentialId && (
                  <p className="font-mono text-xs text-gray-500 dark:text-gray-500">
                    Credential ID: {cert.credentialId}
                  </p>
                )}
                {"certificationNumber" in cert && cert.certificationNumber && <p className="font-mono text-[11px] text-gray-500 dark:text-gray-500">Certification No: {cert.certificationNumber}</p>}
                {cert.score && (
                  <p className="flex items-center justify-center gap-1 text-primary-600 dark:text-primary-400 font-medium">
                    <CheckCircle2 size={14} />
                    {cert.score}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 mt-auto">
                {cert.credentialUrl && (
                  <motion.a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-gray-100 dark:bg-dark-surface text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-dark-border hover:border-primary-500 dark:hover:border-primary-500 transition-colors"
                  >
                    <ExternalLink size={14} />
                    Verify credential
                  </motion.a>
                )}
                <motion.a
                  href={cert.certificateFile}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-gray-100 dark:bg-dark-surface text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-dark-border hover:border-primary-500 dark:hover:border-primary-500 transition-colors"
                >
                  <Download size={14} />
                  Certificate
                </motion.a>
                {"scoreReportFile" in cert && cert.scoreReportFile && (
                  <motion.a
                    href={cert.scoreReportFile}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-gray-100 dark:bg-dark-surface text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-dark-border hover:border-primary-500 dark:hover:border-primary-500 transition-colors"
                  >
                    <FileText size={14} />
                    Score Report
                  </motion.a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-10 text-center"
        >
          <motion.a
            href={credlyProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-gradient-to-r from-primary-500 to-accent-500 text-on-accent shadow-md hover:shadow-lg transition-shadow"
          >
            <Award size={16} />
            View Full Profile on Credly
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};
