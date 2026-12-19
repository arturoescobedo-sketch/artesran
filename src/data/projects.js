// Project data for the list and details pages. Replace with API calls once they exist.
import ironValkyrieDescription from './descriptions/ironValkyrie';
import movesmithDescription from './descriptions/movesmith';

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

// Project content, keyed by project id. `title`, `slug`, `categories`, `image` and `gallery` are required.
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
// `preview` is what a link to the page shows when pasted into a chat ({ title, description, image }; written into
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
    status: 'Working pilot — full QA run passed, December 2026',
    facts: [
      { label: 'Works with', value: 'CiviCRM Standalone, tested on 6.18. WordPress and Drupal are not tested yet.' },
    ],
    summary:
      'Movesmith is an assistant that lives inside CiviCRM. Fundraisers ask in plain English: how should I approach ' +
      "this donor, what's on my plate, how much have we raised by type? The answers come from their own records, " +
      'with the steps behind each one shown. When an answer leads to an update, Movesmith prepares it and waits. ' +
      "Nothing is written until you approve it, or open it in CiviCRM's own form and save it yourself. Every request " +
      'runs as you, with your CiviCRM permissions, so it can never see or do more than you could.',
    description: movesmithDescription,
    videos: [
      {
        id: '3hSNkWJ3-_8',
        title: 'Movesmith demo: deciding what to do next with a donor',
        heading: 'New: know what to do next with a donor',
        caption:
          "Movesmith reads a donor's record, suggests the next step, shows which record that step is based on, and " +
          'schedules the call once you approve it. All donors shown are fictional.',
      },
      {
        id: 'BjcchpU5JI0',
        title: 'Movesmith demo: an AI assistant inside CiviCRM',
        heading: 'Updating records, with your approval on every change',
        caption: 'Shown with sample data. Waits shortened.',
      },
    ],
    invite: {
      lead: 'Looking for three organizations to try Movesmith.',
      text: "I'll set it up for free on a test copy of your CiviCRM.",
    },
    preview: {
      title: 'Movesmith: an AI assistant inside CiviCRM',
      description: "Know what to do next with every donor, and approve every change before it's saved.",
      image: 'https://artesran.com/img/movesmith/01-summarise-a-donor.jpg',
    },
    icon: 'fa-address-card',
    updates: [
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
    gallery: [
      {
        thumb: '/img/movesmith/01-summarise-a-donor-thumb.jpg',
        full: '/img/movesmith/01-summarise-a-donor.jpg',
        caption: 'Summarize a donor: the steps taken are shown above the answer.',
      },
      {
        thumb: '/img/movesmith/02-totals-by-type-thumb.jpg',
        full: '/img/movesmith/02-totals-by-type.jpg',
        caption: 'Organization-wide totals: $24,390 across 111 gifts, broken down by type.',
      },
      {
        thumb: '/img/movesmith/03-whats-on-my-plate-thumb.jpg',
        full: '/img/movesmith/03-whats-on-my-plate.jpg',
        caption: "What's on my plate: your own open work, overdue and upcoming.",
      },
      {
        thumb: '/img/movesmith/04-confirm-before-changing-thumb.jpg',
        full: '/img/movesmith/04-confirm-before-changing.jpg',
        caption: 'Confirm before changing: a card shows exactly what will be written.',
      },
      {
        thumb: '/img/movesmith/05-change-applied-thumb.jpg',
        full: '/img/movesmith/05-change-applied.jpg',
        caption: 'Change applied: after Approve, the record behind the panel updates straight away.',
      },
      {
        thumb: '/img/movesmith/06-review-in-crm-before-thumb.jpg',
        full: '/img/movesmith/06-review-in-crm-before.jpg',
        caption: 'One sentence instead of five clicks: Movesmith finds the open call and prepares the update.',
      },
      {
        thumb: '/img/movesmith/07-review-in-crm-after-thumb.jpg',
        full: '/img/movesmith/07-review-in-crm-after.jpg',
        caption: "Review in CRM: CiviCRM's own form opens, already filled in. Nothing is saved until you press Save.",
      },
    ],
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
