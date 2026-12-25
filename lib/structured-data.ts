import { profile } from '@/lib/content/profile';
import type { Project } from '@/lib/content/projects';
import type { Note } from '@/lib/content/notes';
import { siteDescription, siteName, siteUrl } from '@/lib/site';

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

const personStructuredData = {
  '@type': 'Person',
  '@id': personId,
  name: profile.name,
  url: siteUrl,
  email: profile.email,
  description: `${profile.headline}. ${profile.positioning}`,
  homeLocation: {
    '@type': 'Place',
    name: profile.location,
  },
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: profile.education[0].institution,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Dublin',
      addressCountry: 'IE',
    },
  },
  knowsAbout: profile.researchInterests,
  sameAs: [profile.linkedinUrl, profile.githubUrl],
};

const websiteStructuredData = {
  '@type': 'WebSite',
  '@id': websiteId,
  url: siteUrl,
  name: siteName,
  description: siteDescription,
  inLanguage: 'en-IE',
  publisher: { '@id': personId },
  about: { '@id': personId },
};

function profilePageStructuredData(
  path: string,
  name: string,
  description: string,
) {
  const url = new URL(path, `${siteUrl}/`).toString();

  return {
    '@type': 'ProfilePage',
    '@id': `${url}#profile`,
    url,
    name,
    description,
    inLanguage: 'en-IE',
    isPartOf: { '@id': websiteId },
    mainEntity: { '@id': personId },
  };
}

export function homeStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      websiteStructuredData,
      personStructuredData,
      profilePageStructuredData(
        '/',
        `${profile.name} — Research Portfolio`,
        siteDescription,
      ),
    ],
  };
}

export function aboutStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      websiteStructuredData,
      personStructuredData,
      profilePageStructuredData(
        '/about',
        `About ${profile.name}`,
        `${profile.name} — ${profile.headline}. ${profile.positioning}`,
      ),
    ],
  };
}

export function projectBreadcrumbStructuredData(
  project: Pick<Project, 'slug' | 'title'>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Projects',
        item: `${siteUrl}/projects`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: project.title,
        item: `${siteUrl}/projects/${project.slug}`,
      },
    ],
  };
}

export function noteBreadcrumbStructuredData(
  note: Pick<Note, 'slug' | 'title'>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Notes',
        item: `${siteUrl}/notes`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: note.title,
        item: `${siteUrl}/notes/${note.slug}`,
      },
    ],
  };
}
