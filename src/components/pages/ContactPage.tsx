import { ArrowUpRight, Download, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile, resumeDownload } from '@/data/portfolio';
import { PageIntro } from '@/components/ui/PageIntro';
import { getTranslations } from 'next-intl/server';

export async function ContactPage() {
  const t = await getTranslations('Contact');
  return <>
    <PageIntro label={t('label')} title={t('title')}>
      <p>{t('intro')}</p>
      <p>{t('interestBody')}</p>
      <p>{t('availabilityBody')}</p>
    </PageIntro>
    <section className="contact-interests wrap" aria-labelledby="contact-interests-heading">
      <div className="contact-interest-heading"><span className="section-label">{t('interestLabel')}</span><h2 id="contact-interests-heading">{t('interestTitle')}</h2></div>
      <ul className="contact-interest-list">
        {(t.raw('interestItems') as string[]).map((interest) => <li key={interest}>{interest}</li>)}
      </ul>
      <div className="contact-location"><MapPin size={17} aria-hidden="true" /><span><strong>{t('location')}</strong><small>{t('remote')}</small></span></div>
    </section>
    <section className="contact-options wrap" aria-label={t('methods')}>
      <a className="contact-option email-option" href={`mailto:${profile.email}`}><span className="contact-option-icon"><Mail size={20} aria-hidden="true" /></span><span className="contact-option-copy"><small>{t('email')}</small><strong>{profile.email}</strong></span><ArrowUpRight size={18} aria-hidden="true" /></a>
      <a className="contact-option" href={profile.linkedin} target="_blank" rel="noreferrer"><span className="contact-option-icon"><Linkedin size={20} aria-hidden="true" /></span><span className="contact-option-copy"><small>{t('linkedin')}</small><strong>{t('connect')}</strong></span><ArrowUpRight size={18} aria-hidden="true" /></a>
      <a className="contact-option" href={resumeDownload.href} download={resumeDownload.filename}><span className="contact-option-icon"><Download size={20} aria-hidden="true" /></span><span className="contact-option-copy"><small>{t('resume')}</small><strong>{t('download')}</strong></span><ArrowUpRight size={18} aria-hidden="true" /></a>
    </section>
  </>;
}
