import resumeEs from '@/assets/CV_Luis_Castro_ES.pdf';
import resumeEn from '@/assets/CV_Luis_Castro_EN.pdf';

/**
 * Datos de identidad del sitio. Todo lo traducible vive en src/i18n/locales;
 * aquí sólo hay hechos y URLs.
 */
export const SITE_URL = 'https://mrlacc.com';

export const profile = {
  name: 'Luis Armando Castro Cota',
  shortName: 'Luis Castro',
  email: 'luisarmandocastro12@gmail.com',
  phone: '+52 668 397 7444',
  whatsapp: 'https://wa.me/526683977444',
  city: 'Los Mochis, Sinaloa',
  country: 'México',
  birthDate: '1999-10-29',
  careerStart: '2018-08-01',
  available: true,
  resume: {
    es: resumeEs,
    en: resumeEn,
  },
  social: [
    { id: 'github', url: 'https://github.com/luiscastro8p' },
    { id: 'whatsapp', url: 'https://wa.me/526683977444' },
    { id: 'facebook', url: 'https://www.facebook.com/luiscastro8p/' },
    { id: 'instagram', url: 'https://www.instagram.com/luiscastro8p' },
  ],
};
