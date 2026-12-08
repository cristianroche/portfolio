import { ArrowUpRight, Download, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile, resumeDownload } from '@/data/portfolio';
import { PageIntro } from '@/components/ui/PageIntro';

export function ContactPage() {
  return <>
    <PageIntro label="CONTACT" title="Let's build something meaningful.">
      <p>I am currently open to full-time opportunities in engineering leadership, technology strategy, and software development.</p>
      <p>I am particularly interested in organizations that value people development, engineering excellence, technical innovation, and meaningful business impact.</p>
      <p>While I continue to develop Patitas Seguras as a personal entrepreneurial venture outside my professional working hours, I am fully committed to taking on a new full-time professional role as my primary professional commitment.</p>
    </PageIntro>
    <section className="contact-interests wrap" aria-labelledby="contact-interests-heading">
      <div className="contact-interest-heading"><span className="section-label">AREAS OF INTEREST</span><h2 id="contact-interests-heading">Where I can contribute.</h2></div>
      <ul className="contact-interest-list">
        {['CTO', 'Head of Engineering', 'Director of Engineering', 'Engineering Manager', 'Technical Leadership', 'AI-Augmented Engineering'].map((interest) => <li key={interest}>{interest}</li>)}
      </ul>
      <div className="contact-location"><MapPin size={17} aria-hidden="true" /><span><strong>Mendoza, Argentina</strong><small>Open to remote international opportunities</small></span></div>
    </section>
    <section className="contact-options wrap" aria-label="Professional contact methods">
      <a className="contact-option email-option" href={`mailto:${profile.email}`}><span className="contact-option-icon"><Mail size={20} aria-hidden="true" /></span><span className="contact-option-copy"><small>EMAIL</small><strong>{profile.email}</strong></span><ArrowUpRight size={18} aria-hidden="true" /></a>
      <a className="contact-option" href={profile.linkedin} target="_blank" rel="noreferrer"><span className="contact-option-icon"><Linkedin size={20} aria-hidden="true" /></span><span className="contact-option-copy"><small>LINKEDIN</small><strong>Connect with Cristian</strong></span><ArrowUpRight size={18} aria-hidden="true" /></a>
      <a className="contact-option" href={resumeDownload.href} download={resumeDownload.filename}><span className="contact-option-icon"><Download size={20} aria-hidden="true" /></span><span className="contact-option-copy"><small>RÉSUMÉ</small><strong>Download resume</strong></span><ArrowUpRight size={18} aria-hidden="true" /></a>
    </section>
  </>;
}
