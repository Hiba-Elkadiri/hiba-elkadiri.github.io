import { site } from './site.js';
import { education } from './content.js';
export const person = (l) => ({
  '@type': 'Person', '@id': site.url + '/#person', name: site.name, givenName: 'Hiba', familyName: 'El Kadiri', alternateName: ['Hiba Elkadiri', 'Hiba EL KADIRI'],
  url: site.url + '/', image: site.url + '/img/hiba-el-kadiri.jpg',
  jobTitle: l === 'fr' ? 'Élève ingénieure en Data Science et Intelligence Artificielle' : 'Engineering student in Data Science and Artificial Intelligence',
  sameAs: [site.linkedin, site.github],
  address: { '@type': 'PostalAddress', addressLocality: 'Marrakech', addressCountry: 'MA' },
  affiliation: { '@type': 'CollegeOrUniversity', name: 'École Marocaine des Sciences de l’Ingénieur (EMSI)' },
  knowsAbout: ['Data Science', 'Artificial Intelligence', 'Generative AI', 'Machine Learning', 'Deep Learning', 'Natural Language Processing', 'Data Engineering', 'Python'],
  knowsLanguage: ['ar', 'fr', 'en', 'es'],
});
