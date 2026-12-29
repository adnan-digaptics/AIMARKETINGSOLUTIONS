// Shared labels and static content. Safe to import anywhere: listings are NOT here (see lib/source.js).
import { categories, industries, kinds, kindLabels, kindRoutes, categoryName, slugify } from './catalog';
export { categories, industries, kinds, kindLabels, kindRoutes, categoryName, slugify };
export { collections, useCases, faqs } from './collections';
export { articles } from './resources';
export { brandMarks } from './brands';

export const tones = { violet: '#ce1820', pink: '#ce1820', orange: '#ce1820', blue: '#ce1820', green: '#8a8789', indigo: '#ce1820', cyan: '#8a8789', rose: '#ce1820', amber: '#a3121a', slate: '#8b93a7', lime: '#a3121a' };
export const toneOf = (categorySlug) => tones[categories.find((c) => c.slug === categorySlug)?.color] || tones.violet;
export const pricings = ['Free', 'Freemium', 'Paid', 'Custom'];

export const kindIntro = {
  tool: ['AI tools', 'Software you can put to work today', 'Assistants, studios and editors for writing, design, code, research and more.'],
  agent: ['AI agents', 'Delegate the repetitive parts', 'Task and support agents that take on defined work, with people in the loop.'],
  agency: ['AI agencies', 'Teams that ship it with you', 'Implementation and strategy partners for when you want hands on the build.'],
  expert: ['AI experts', 'One sharp mind, on demand', 'Specialists in workflows, models, voice and adoption.'],
  automation: ['Automations', 'Workflows, ready to adapt', 'Templates that connect your apps and remove the copy-paste.'],
  job: ['AI jobs', 'Work on what comes next', 'Roles building and running AI-powered workflows.'],
  course: ['AI courses', 'Learn by building', 'Hands-on training for teams and individuals.'],
};
