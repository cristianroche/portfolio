import { ArrowUpRight, BriefcaseBusiness, Download } from 'lucide-react';
import { profile, resumeDownload, technicalResumeDownload, technicalStack } from '@/data/portfolio';
import { PrintButton } from '@/components/resume/PrintButton';
import { Timeline } from '@/components/ui/Timeline';
import { PageIntro } from '@/components/ui/PageIntro';
import { ResumeDevelopment } from '@/components/ui/ProfessionalDevelopment';
import { getTranslations } from 'next-intl/server';

export async function ResumePage() {
  const t = await getTranslations('Resume');
  const common = await getTranslations('Common');
  return <div className="resume-page">
    <PageIntro label={t('label')} title="Cristian Roche">
      <p className="resume-role">{t('title')} <span>·</span> {profile.location}</p>
      <p className="resume-availability"><BriefcaseBusiness size={14} aria-hidden="true" /> {t('availability')}</p>
      <p>{profile.email} <span>·</span> <a href={profile.linkedin}>{t('linkedinLabel')} <ArrowUpRight size={14} /></a></p>
    </PageIntro>
    <section className="resume-downloads wrap" aria-label={common('downloadResumeVersions')}>
      <article className="resume-download-option resume-download-primary">
        <div><h2>{common('executiveResume')}</h2><p>{common('executiveAudience')}</p></div>
        <a className="button button-primary" href={resumeDownload.href} download={resumeDownload.filename}><Download size={16} aria-hidden="true" /> {common('downloadExecutive')}</a>
      </article>
      <article className="resume-download-option">
        <div><h2>{common('technicalResume')}</h2><p>{common('technicalAudience')}</p></div>
        <a className="button button-quiet" href={technicalResumeDownload.href} download={technicalResumeDownload.filename}><Download size={16} aria-hidden="true" /> {common('downloadTechnical')}</a>
      </article>
      <p className="resume-language-note">{common('resumeEnglish')}</p>
      <div className="resume-print-action"><PrintButton /></div>
    </section>
    <section className="resume-content wrap">
      <section className="resume-block"><h2 className="section-label">{t('profile')}</h2><p className="resume-profile">{t('summary')}</p></section>
      <section className="resume-block"><h2 className="section-label">{t('experience')}</h2><Timeline compact resume /></section>
      <section className="resume-block"><h2 className="section-label">{t('competencies')}</h2><div className="resume-expertise-grid">{(t.raw('expertise') as {title:string;capabilities:string}[]).map(area => <section key={area.title}><h3>{area.title}</h3><p>{area.capabilities}</p></section>)}</div></section>
      <section className="resume-block"><h2 className="section-label">{t('stack')}</h2><div className="resume-stack">{technicalStack.map(group => <p key={group.area}><strong>{group.area}:</strong> {group.items.join(', ')}</p>)}</div></section>
      <section className="resume-block"><h2 className="section-label">{t('education')}</h2><ResumeDevelopment /></section>
      <p className="resume-update-note">{t('note')}</p>
    </section>
  </div>;
}
