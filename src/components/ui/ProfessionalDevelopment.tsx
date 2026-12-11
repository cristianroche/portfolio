import Image from 'next/image';
import { formalEducation, formatCompletionDate, getPublishedCourses, professionalDevelopment, type DevelopmentGroup } from '@/data/professional-development';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { getLocale, getTranslations } from 'next-intl/server';

async function DevelopmentGroups({ compact = false }: { compact?: boolean }) {
  const locale = await getLocale();
  const t = await getTranslations('Development');
  return (
    <div className={`development-groups${compact ? ' development-groups-compact' : ''}`}>
      {professionalDevelopment.map((group, index) => <DevelopmentGroupView group={group} compact={compact} locale={locale} labels={t} index={index} key={group.title} />)}
    </div>
  );
}

function DevelopmentGroupView({ group, compact, locale, labels, index }: { group: DevelopmentGroup; compact: boolean; locale: string; labels: Awaited<ReturnType<typeof getTranslations>>; index: number }) {
  const courses = getPublishedCourses(group);
  const titles = labels.raw('groupTitles') as string[];
  return (
    <section className="development-group">
      <div className="development-group-heading"><h3>{titles[index] ?? group.title}</h3>{group.status && <span>{labels('ongoing')}</span>}</div>
      {group.provider && <p className="development-provider">{group.provider}</p>}
      {group.type === 'self-directed' && <p className="development-provider">{labels('selfDirected')}</p>}
      {courses.length > 0 && <><span className="development-course-label">{labels('completed')}</span><ul>{courses.map((course) => <li key={course.title}>
        <span>{course.title}</span>
        {course.completionDate && <time dateTime={course.completionDate}>{formatCompletionDate(course.completionDate, locale)}</time>}
        {course.credentialUrl && <a href={course.credentialUrl} target="_blank" rel="noreferrer">{labels('credential')}</a>}
        {course.credentialId && <span className="development-credential-id">{labels('credentialId', { id: course.credentialId })}</span>}
        {course.certificateImage && <Image className="development-certificate" src={course.certificateImage} alt={labels('certificate', { title: course.title })} width={480} height={320} />}
      </li>)}</ul></>}
      {group.description && <p>{labels('description')}</p>}
      {compact && courses.length > 0 && <span className="development-course-count">{labels('completedCount', { count: courses.length })}</span>}
    </section>
  );
}

export async function ProfessionalDevelopment({ compact = false }: { compact?: boolean }) {
  const t = await getTranslations('Development');
  return (
    <section className={`professional-development${compact ? ' professional-development-compact' : ''}`} aria-labelledby="professional-development-heading">
      <div className="professional-development-intro">
        {!compact && <SectionLabel>{t('continuous')}</SectionLabel>}
        <h2 id="professional-development-heading">{compact ? t('professional') : t('learning')}</h2>
        {!compact && <p>{t('growth')}</p>}
      </div>
      <div className="development-education">
        <span className="development-type">{t('formal')}</span>
        <h3>{t('degree')}</h3>
        <p>{formalEducation.institution} <span aria-hidden="true">·</span> {t('graduated')} {formalEducation.graduationYear}</p>
      </div>
      <DevelopmentGroups compact={compact} />
    </section>
  );
}

export async function ResumeDevelopment() {
  const t = await getTranslations('Development');
  return (
    <div className="resume-development-content">
      <div className="resume-development-education">
        <span className="development-type">{t('formal')}</span>
        <h3>{t('degree')}</h3>
        <p>{formalEducation.institution} · {t('graduated')} {formalEducation.graduationYear}</p>
      </div>
      <DevelopmentGroups compact />
    </div>
  );
}
