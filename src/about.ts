// Everything on the About Me page except the opening lines, which are in content/posts/about-me.md.
// All of it is placeholder text for now. To add a picture, save it in src/assets/about/, import it
// at the top of this file (import logo from './assets/about/logo.svg') and set `logo` or `badge` to it.
import type { ImageMetadata } from 'astro';

export const interests: string[] = [
  '[Interest one]',
  '[Interest two]',
  '[Interest three]',
  '[Interest four]',
  '[Interest five]',
];

export const certifications: { title: string; verify?: string; badge?: ImageMetadata; inProgress?: boolean }[] = [
  { title: '[AWS certification one]' },
  { title: '[AWS certification two]' },
  { title: '[AWS certification three]', inProgress: true },
];

/** Most recent first. The first one gets the biggest circle. */
export const history: { title: string; place: string; dates: string; text: string; logo?: ImageMetadata; gained: string[] }[] = [
  {
    title: '[Current job title]',
    place: '[Employer]',
    dates: '[Year] to now',
    text: '[A line or two about what the job involves.]',
    gained: ['[Skill]', '[Project]', '[Technology]', '[Responsibility]', '[Experience]'],
  },
  {
    title: '[Previous job title]',
    place: '[Employer]',
    dates: '[Year] to [year]',
    text: '[A line or two about what the job involved.]',
    gained: ['[Skill]', '[Project]', '[Technology]'],
  },
  {
    title: '[Degree]',
    place: '[University]',
    dates: '[Year] to [year]',
    text: '[A line about the course or thesis.]',
    gained: ['[Subject]', '[Method]', '[Thesis topic]', '[Experience]'],
  },
  {
    title: '[Degree]',
    place: '[University]',
    dates: '[Year] to [year]',
    text: '[A line about the course or thesis.]',
    gained: ['[Subject]', '[Skill]'],
  },
];

export const misc = '[Anything else: this space is open.]';
