import { ArrowUpRight, BriefcaseBusiness, Download } from 'lucide-react';
import { expertiseAreas, profile, resumeDownload, technicalResumeDownload, technicalStack } from '@/data/portfolio';
import { PrintButton } from '@/components/resume/PrintButton';
import { Timeline } from '@/components/ui/Timeline';
import { PageIntro } from '@/components/ui/PageIntro';
import { ResumeDevelopment } from '@/components/ui/ProfessionalDevelopment';

export function ResumePage() {
  return <div className="resume-page">
    <PageIntro label="RESUME" title="Cristian Roche">
      <p className="resume-role">{profile.title} <span>·</span> {profile.location}</p>
      <p className="resume-availability"><BriefcaseBusiness size={14} aria-hidden="true" /> Open to full-time engineering leadership opportunities.</p>
      <p>{profile.email} <span>·</span> <a href={profile.linkedin}>LinkedIn <ArrowUpRight size={14} /></a></p>
    </PageIntro>
    <section className="resume-downloads wrap" aria-label="Download resume versions">
      <article className="resume-download-option resume-download-primary">
        <div><h2>Executive Resume</h2><p>For Engineering Manager, Head of Engineering, Director of Engineering, and CTO opportunities.</p></div>
        <a className="button button-primary" href={resumeDownload.href} download={resumeDownload.filename}><Download size={16} aria-hidden="true" /> Download Executive Resume</a>
      </article>
      <article className="resume-download-option">
        <div><h2>Technical Resume</h2><p>For Lead Software Engineer, Staff Software Engineer, Technical Lead, and Software Architect opportunities.</p></div>
        <a className="button button-quiet" href={technicalResumeDownload.href} download={technicalResumeDownload.filename}><Download size={16} aria-hidden="true" /> Download Technical Resume</a>
      </article>
      <div className="resume-print-action"><PrintButton /></div>
    </section>
    <section className="resume-content wrap">
      <section className="resume-block"><h2 className="section-label">Profile</h2><p className="resume-profile">{profile.summary}</p></section>
      <section className="resume-block"><h2 className="section-label">Experience</h2><Timeline compact resume /></section>
      <section className="resume-block"><h2 className="section-label">Core competencies</h2><div className="resume-expertise-grid">{expertiseAreas.map(area => <section key={area.title}><h3>{area.title}</h3><p>{area.capabilities.join(' · ')}</p></section>)}</div></section>
      <section className="resume-block"><h2 className="section-label">Technical stack</h2><div className="resume-stack">{technicalStack.map(group => <p key={group.area}><strong>{group.area}:</strong> {group.items.join(', ')}</p>)}</div></section>
      <section className="resume-block"><h2 className="section-label">Education &amp; professional development</h2><ResumeDevelopment /></section>
      <p className="resume-update-note">The web résumé and downloadable executive résumé share the same verified employment history, education, and professional development. This version remains selectable and print-ready.</p>
    </section>
  </div>;
}
