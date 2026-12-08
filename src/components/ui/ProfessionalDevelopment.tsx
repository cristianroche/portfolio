import Image from 'next/image';
import { formalEducation, formatCompletionDate, getPublishedCourses, professionalDevelopment, type DevelopmentGroup } from '@/data/professional-development';
import { SectionLabel } from '@/components/ui/SectionLabel';

function DevelopmentGroups({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`development-groups${compact ? ' development-groups-compact' : ''}`}>
      {professionalDevelopment.map((group) => <DevelopmentGroupView group={group} compact={compact} key={group.title} />)}
    </div>
  );
}

function DevelopmentGroupView({ group, compact }: { group: DevelopmentGroup; compact: boolean }) {
  const courses = getPublishedCourses(group);
  return (
    <section className="development-group">
      <div className="development-group-heading"><h3>{group.title}</h3>{group.status && <span>{group.status}</span>}</div>
      {group.provider && <p className="development-provider">{group.provider}</p>}
      {group.type === 'self-directed' && <p className="development-provider">Self-directed professional development</p>}
      {courses.length > 0 && <><span className="development-course-label">Completed courses</span><ul>{courses.map((course) => <li key={course.title}>
        <span>{course.title}</span>
        {course.completionDate && <time dateTime={course.completionDate}>{formatCompletionDate(course.completionDate)}</time>}
        {course.credentialUrl && <a href={course.credentialUrl} target="_blank" rel="noreferrer">Credential</a>}
        {course.credentialId && <span className="development-credential-id">Credential ID: {course.credentialId}</span>}
        {course.certificateImage && <Image className="development-certificate" src={course.certificateImage} alt={`Certificate for ${course.title}`} width={480} height={320} />}
      </li>)}</ul></>}
      {group.description && <p>{group.description}</p>}
      {compact && courses.length > 0 && <span className="development-course-count">{courses.length} completed courses</span>}
    </section>
  );
}

export function ProfessionalDevelopment({ compact = false }: { compact?: boolean }) {
  return (
    <section className={`professional-development${compact ? ' professional-development-compact' : ''}`} aria-labelledby="professional-development-heading">
      <div className="professional-development-intro">
        {!compact && <SectionLabel>CONTINUOUS LEARNING</SectionLabel>}
        <h2 id="professional-development-heading">{compact ? 'Professional development' : 'Learning through study, experimentation, and reflection.'}</h2>
        {!compact && <p>Technology evolves. Leadership evolves. I believe professional growth requires continuous learning, experimentation, and reflection.</p>}
      </div>
      <div className="development-education">
        <span className="development-type">FORMAL EDUCATION</span>
        <h3>{formalEducation.degree}</h3>
        <p>{formalEducation.institution} <span aria-hidden="true">·</span> Graduated {formalEducation.graduationYear}</p>
      </div>
      <DevelopmentGroups compact={compact} />
    </section>
  );
}

export function ResumeDevelopment() {
  return (
    <div className="resume-development-content">
      <div className="resume-development-education">
        <span className="development-type">FORMAL EDUCATION</span>
        <h3>{formalEducation.degree}</h3>
        <p>{formalEducation.institution} · Graduated {formalEducation.graduationYear}</p>
      </div>
      <DevelopmentGroups compact />
    </div>
  );
}
