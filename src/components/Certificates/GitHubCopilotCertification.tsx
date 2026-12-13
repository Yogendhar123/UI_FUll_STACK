import { motion } from 'framer-motion';
import { ArrowUpRight, BadgeCheck, CalendarDays, ExternalLink, ShieldCheck } from 'lucide-react';
import './GitHubCopilotCertification.css';

const verificationUrl =
  'https://learn.microsoft.com/api/credentials/share/en-us/YogendharBolisetti-7164/F5BF18518083CAA?sharingId=20E0F9020461AC31';

/**
 * Drop this component into the existing Certificates section/grid.
 * The certificate image and PDF are stored in /public/images/.
 */
export default function GitHubCopilotCertification() {
  return (
    <motion.article
      className="copilot-cert-card"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -7 }}
    >
      <div className="copilot-cert-card__glow" aria-hidden="true" />
      <div className="copilot-cert-card__topline">
        <span className="copilot-cert-card__issuer">
          <span className="copilot-cert-card__ms-mark" aria-hidden="true">
            <i /><i /><i /><i />
          </span>
          Microsoft
        </span>
        <span className="copilot-cert-card__verified">
          <BadgeCheck size={15} /> Online verifiable
        </span>
      </div>

      <div className="copilot-cert-card__content">
        <div className="copilot-cert-card__details">
          <span className="copilot-cert-card__eyebrow">Professional certification</span>
          <h3>GitHub Copilot</h3>
          <p className="copilot-cert-card__description">
            Successfully passed all requirements for the GitHub Copilot certification program.
          </p>

          <div className="copilot-cert-card__dates">
            <div>
              <CalendarDays size={16} />
              <span><small>Earned</small>December 13, 2026</span>
            </div>
            <div>
              <ShieldCheck size={16} />
              <span><small>Expires</small>December 14, 2027</span>
            </div>
          </div>

          <p className="copilot-cert-card__credential">
            Credential ID <span>F5BF18518083CAA</span>
          </p>

          <a
            className="copilot-cert-card__button"
            href={verificationUrl}
            target="_blank"
            rel="noreferrer"
          >
            Verify credential <ArrowUpRight size={17} />
          </a>
        </div>

        <motion.a
          className="copilot-cert-card__image-wrap"
          href={verificationUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Open the Microsoft Learn verification page for GitHub Copilot certification"
          whileHover={{ scale: 1.025 }}
          transition={{ duration: 0.25 }}
        >
          <img
            src="/images/github-copilot-certification.webp"
            alt="Microsoft GitHub Copilot certification awarded to Yogendhar Bolisetti"
            loading="lazy"
          />
          <span className="copilot-cert-card__image-hint">
            <ExternalLink size={14} /> View credential
          </span>
        </motion.a>
      </div>

      <div className="copilot-cert-card__footer">
        <span>Microsoft Learn</span>
        <span>Certification · 2026</span>
      </div>
    </motion.article>
  );
}
