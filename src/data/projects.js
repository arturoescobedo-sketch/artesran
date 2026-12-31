// Project data for the list and details pages. Replace with API calls once they exist.
import ironValkyrieDescription from './descriptions/ironValkyrie';

// Categories shown in the sidebar.
export const categories = [
  'CRM',
  'Python',
  'YAML',
  'CiviCRM APIv4',
  'MCP',
  'LangGraph',
  'React',
  'PHP',
  'Games & Entertainment',
  'Unity',
  'C#',
];

// Project content, keyed by project id. `title`, `slug`, `categories`, `image` and `gallery` are required
// (`gallery` only for projects shown on the shared details page; Movesmith has its own page, see App.jsx).
// `slug` is the project's address (/projects/movesmith); the old number address (/projects/1) still works.
// `categories` lists the project's categories (names from the `categories` list above); `status` is shown on
// the details page (hidden when not set); `facts` adds more label/value lines under it, e.g.
// { label: 'Released', value: 'March 2027' } or { label: 'Licence', value: 'Open source' };
// `link` adds a button next to Get in touch on the details page ({ label, url }, e.g. a store page);
// `ribbon` is a short status note shown over the top of the card image (hidden when not set);
// `tagline` is the short description under the title on the project card; `summary` replaces the sample paragraph next to
// the image on the details page; `description` is the long write-up for the Description tab (see
// data/descriptions/); `icon` is the Font Awesome icon in the card's
// corner button (default fa-folder-open); `image` is the card picture and `gallery` the details-page pictures ({ thumb, full, caption? });
// `videos` are YouTube videos above the details, in order ({ id, title, heading?, caption? }; `id` is the part
// after watch?v=, `title` is for screen readers, `heading` is the bold line above it and `caption` the line under it);
// `invite` is a line under the videos that ends with Get in touch and the email address ({ lead, text }; `lead` is bold);
// `preview` is what a link to the page shows when pasted into a chat, and the page's title and description
// ({ title, description, image, width?, height? }; `width`/`height` are the image's size in pixels; written into
// dist/projects/<slug>.html at build time, see vite.config.js);
// `updates` is the Updates tab, newest first ({ date: 'YYYY-MM', text, avatar }); the header's
// Latest updates dropdown lists every project's updates too.
const projectData = {
  1: {
    title: 'Movesmith for CiviCRM',
    slug: 'movesmith',
    tagline: 'Spend your day on donors not data entry.',
    ribbon: 'Working pilot',
    categories: ['CRM', 'Python', 'MCP', 'LangGraph', 'React', 'PHP', 'YAML', 'CiviCRM APIv4'],
    // Has its own page (pages/movesmith/), so no details-page fields here.
    preview: {
      title: 'Movesmith: an AI assistant for CiviCRM',
      description:
        'Ask about your donors in your own words, inside CiviCRM. Movesmith finds the answer in your records, and ' +
        'nothing is saved until you approve it.',
      image: 'https://artesran.com/img/movesmith/share.png',
      width: 1200,
      height: 630,
    },
    icon: 'fa-address-card',
    updates: [
      {
        date: '2026-12',
        text:
          'Three new videos, a guide with pictures, a menu of ready-made questions, a list of gifts with no thank-you, ' +
          'and a panel in French. Now tested on Drupal too.',
        avatar: '/img/avatars/avatar-14.jpg',
      },
      {
        date: '2026-12',
        text:
          'Movesmith can brief you on a donor and suggest the next step, with each step checked before you see it. ' +
          'It can also open a record when you ask. New video: How Should I Approach This Donor?',
        avatar: '/img/avatars/avatar-03.jpg',
      },
      {
        date: '2026-12',
        text:
          'Every CRM request now runs as the signed-in user, with their own CiviCRM permissions. Added "Review in CRM", ' +
          "which opens CiviCRM's own form already filled in. The full 64-case QA run passes.",
        avatar: '/img/avatars/avatar-11.jpg',
      },
      {
        date: '2026-11',
        text: 'Assistant panel running inside CiviCRM, with approval cards for every change. First complete QA run against a live CiviCRM.',
        avatar: '/img/avatars/avatar-19.jpg',
      },
      {
        date: '2026-10',
        text: 'First working MCP server: CiviCRM tools for contacts, activities and contributions, against a local CiviCRM sandbox.',
        avatar: '/img/avatars/avatar-14.jpg',
      },
      { date: '2026-09', text: 'Started building Movesmith for CiviCRM.', avatar: '/img/avatars/avatar-08.jpg' },
    ],
    image: '/img/artesranCiviCRM.png',
  },
  2: {
    title: 'Iron Valkyrie',
    slug: 'iron-valkyrie',
    tagline: 'Available on the App Store',
    ribbon: 'Now on the App Store',
    categories: ['Games & Entertainment', 'Unity', 'C#'],
    status: 'Available on the App Store',
    facts: [
      { label: 'Platforms', value: 'iPhone, iPad (Apple Pencil supported)' },
      { label: 'Price', value: '$2.99, one-time purchase' },
    ],
    link: { label: 'View on the App Store', url: 'https://apps.apple.com/us/app/iron-valkyrie/id6800208584' },
    summary:
      'Iron Valkyrie is a story-driven mech match-3 RPG. Match gems, power up your pilots\' abilities, and fight ' +
      'through two campaigns and 65 battles to uncover the truth behind a war. One purchase, no loot boxes, ' +
      'Apple Pencil supported.',
    description: ironValkyrieDescription,
    icon: 'fa-gamepad',
    updates: [
      { date: '2026-10', text: 'Iron Valkyrie is out on the App Store.', avatar: '/img/avatars/avatar-19.jpg' },
      { date: '2026-10', text: 'Submitted Iron Valkyrie to the Apple App Store.', avatar: '/img/avatars/avatar-08.jpg' },
      { date: '2026-09', text: 'Submitted for testing.', avatar: '/img/avatars/avatar-14.jpg' },
      { date: '2026-08', text: 'Original design.', avatar: '/img/avatars/avatar-03.jpg' },
    ],
    image: '/img/kira_volkov.png',
    gallery: [
      { thumb: '/img/kira_volkov.png', full: '/img/kira_volkov.png' },
      { thumb: '/img/iron-valkyrie-screen-3.png', full: '/img/iron-valkyrie-screen-3.png' },
      { thumb: '/img/iron-valkyrie-screen-1.png', full: '/img/iron-valkyrie-screen-1.png' },
      { thumb: '/img/iron-valkyrie-screen-2.png', full: '/img/iron-valkyrie-screen-2.png' },
      { thumb: '/img/iron-valkyrie-screen-4.png', full: '/img/iron-valkyrie-screen-4.png' },
      { thumb: '/img/iron-valkyrie-screen-5.png', full: '/img/iron-valkyrie-screen-5.png' },
      { thumb: '/img/splash_intro.png', full: '/img/splash_intro.png' },
    ],
  },
};

export const projects = Object.entries(projectData).map(([id, project]) => ({ id: Number(id), ...project }));

// A project's details page address.
export function projectUrl(project) {
  return `/projects/${project.slug}`;
}

// The project a /projects/:id address points to, by slug or by number.
export function findProject(idOrSlug) {
  return projects.find((p) => p.slug === idOrSlug || String(p.id) === idOrSlug);
}

// Every project's updates, newest first, for the header dropdown.
export const latestUpdates = projects
  .flatMap((p) => (p.updates ?? []).map((u) => ({ ...u, project: p.title, to: projectUrl(p) })))
  .sort((a, b) => b.date.localeCompare(a.date));

// '2026-10' -> 'Oct 2026'.
export function formatMonth(date) {
  const [year, month] = date.split('-').map(Number);
  return new Date(year, month - 1).toLocaleString('en-US', { month: 'short', year: 'numeric' });
}

// Placeholder summary/description for projects that don't set their own.
export const sampleDetails = {
  summary:
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's " +
    'standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make ' +
    'a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, ' +
    'remaining essentially unchanged.',
  description: [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla ac nisi purus. Aliquam eget suscipit ligula. ' +
      'Donec convallis vestibulum egestas. Morbi molestie dapibus lorem et congue. Morbi rhoncus euismod tortor, ac ' +
      'ullamcorper mauris sagittis vitae. Pellentesque et nibh sed nunc sagittis euismod. In hac habitasse platea dictumst.',
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla ac nisi purus. Aliquam eget suscipit ligula. ' +
      'Donec convallis vestibulum egestas. Morbi molestie dapibus lorem et congue. In hac habitasse platea dictumst.',
  ],
};

// Projects shown in the sidebar's Featured panel, in this order (by id).
export const featuredIds = [1, 2];
