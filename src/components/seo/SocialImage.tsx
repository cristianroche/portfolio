import { ImageResponse } from 'next/og';
import { profile } from '@/data/portfolio';

export const socialImageSize = { width: 1200, height: 630 } as const;

type SocialImageProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  location?: string;
  locale?: 'en' | 'es';
};

export function createSocialImage({
  eyebrow = 'ENGINEERING LEADERSHIP',
  title = profile.name,
  description = profile.headline,
  location = profile.location,
  locale = 'en',
}: SocialImageProps = {}) {
  const localized = locale === 'es';
  const role = localized ? 'Liderazgo en Ingeniería | CTO | Gestión de Ingeniería' : 'Engineering Leader | CTO | Engineering Manager';
  const headline = localized ? 'Formar equipos. Impulsar la tecnología. Generar valor de negocio.' : profile.headline;
  const socialDescription = localized
    ? title !== profile.name ? description : 'Líder de ingeniería y CTO con más de 16 años de experiencia en desarrollo de software, gestión de ingeniería, arquitectura y liderazgo práctico.'
    : profile.heroSummary;
  return new ImageResponse(
    (
      <div style={{
        width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        padding: '62px 76px', color: '#fff', background: 'linear-gradient(125deg, #142B46 0%, #193B60 72%, #315D91 100%)',
        fontFamily: 'Arial, sans-serif',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ width: 62, height: 62, border: '1px solid #ffffff75', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 27, fontWeight: 700, letterSpacing: -2 }}>
            CR<span style={{ color: '#8fb7e7' }}>.</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <span style={{ fontSize: 23, fontWeight: 700 }}>{profile.name}</span>
            <span style={{ fontSize: 16, color: '#c9d7e8' }}>{role}</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 1030, gap: 19 }}>
          <span style={{ color: '#a9c8ec', fontSize: 15, fontWeight: 700, letterSpacing: 3 }}>{(localized ? 'LIDERAZGO EN INGENIERÍA' : eyebrow).toUpperCase()}</span>
          <span style={{ fontSize: title.length > 46 ? 47 : 58, fontWeight: 700, lineHeight: 1.12, letterSpacing: -1.8 }}>{title}</span>
          <span style={{ maxWidth: 950, color: '#e0e9f4', fontSize: 24, lineHeight: 1.4 }}>{localized ? socialDescription : description}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #ffffff38', paddingTop: 20, color: '#d8e3f0', fontSize: 17 }}>
          <span>{location}</span>
          <span>{headline}</span>
        </div>
      </div>
    ),
    { ...socialImageSize },
  );
}
