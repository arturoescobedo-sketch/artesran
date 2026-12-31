// Text, pictures and videos for the Movesmith page (/projects/movesmith, pages/movesmith/MovesmithPage.jsx).
// Pictures are in public/img/movesmith/, the guide is public/Movesmith-Guide.pdf.
// Videos: `id` is the part of the YouTube address after watch?v=, `title` is read out by screen readers,
// `caption` has a bold `lead` and a plain `text`. List items work the same way ({ lead, text }).

export const movesmithPage = {
  top: {
    eyebrow: 'Movesmith for CiviCRM',
    heading: 'Ask about your donors. Approve every change.',
    text:
      'Movesmith is an AI assistant that lives inside CiviCRM. Fundraisers ask in their own words, and the answers ' +
      'come from their own records. Nothing is saved until you approve it.',
  },

  // Subject line for every Get in touch button on the page.
  emailSubject: 'Movesmith for CiviCRM',

  mainVideo: {
    id: '93NS4dok-5Y',
    title: 'Movesmith demo: who still needs a thank-you?',
    caption: {
      lead: 'Who still needs a thank-you?',
      text: 'From the question to a ready email, in under a minute. All donors shown are fictional.',
    },
  },

  // Pictures are 600 x 1020.
  benefits: [
    {
      image: '/img/movesmith/advice-panel.jpg',
      alt: 'Movesmith suggests a phone call to a donor and shows the record the advice is based on',
      heading: 'Know what to do next',
      text:
        'Ask "How should I approach this donor?" It reads their giving, calls and notes, suggests a next step, and ' +
        'shows which record it is based on. Sometimes the advice is to wait.',
    },
    {
      image: '/img/movesmith/approve-card-panel.jpg',
      alt: 'A card shows a job title change, with Approve and Cancel buttons',
      heading: 'You approve every change',
      text:
        'Type the change you want. You see exactly what will be saved, and nothing happens until you choose Approve.',
    },
    {
      image: '/img/movesmith/thank-you-list-panel.jpg',
      alt: 'A list of recent gifts with no thank-you recorded',
      heading: 'Find what was missed',
      text:
        'Gifts with no thank-you recorded, donors who gave last year but not this year, work that is overdue. Every ' +
        'name links to the record.',
    },
  ],

  more: {
    heading: 'More of what it does',
    image: '/img/movesmith/menu-panel.jpg',
    alt: 'The Questions menu, with ready-made questions',
    items: [
      { lead: 'Ready-made questions.', text: 'Pick one from the menu, or type your own.' },
      { lead: 'Opens the record you ask for.', text: '"Open Lucinda Farrow" takes CiviCRM to her page.' },
      { lead: 'Drafts the email, and you send it.', text: "It opens in CiviCRM's own form, already filled in." },
      {
        lead: 'Closes your open work.',
        text: '"Let\'s close out my check-in call with him" finds the call and prepares the update.',
      },
      { lead: 'Shows its steps.', text: 'You can see what it looked up, above every answer.' },
      { lead: 'English and French.', text: 'The panel is in both, and it answers in the language you ask in.' },
    ],
  },

  data: {
    heading: "Your donors' data",
    items: [
      {
        lead: 'It can only do what you can do.',
        text:
          'Every request runs as the person signed in, with their CiviCRM permissions. Movesmith holds no CiviCRM ' +
          'password.',
      },
      {
        lead: 'You choose the AI company.',
        text: 'Use your own Google or Anthropic account. The key is not kept in CiviCRM.',
      },
      { lead: 'You can hold things back.', text: 'Notes, contact details or gift amounts can be kept from the AI.' },
      {
        lead: 'What passes through.',
        text:
          'Your question, and the records needed to answer it, go through the Movesmith service to the AI company ' +
          "you chose. Conversations are kept in memory only, and the service's log holds no questions, answers, " +
          'names or amounts.',
      },
    ],
  },

  setup: {
    heading: 'How it is set up',
    text: 'You install a small extension in CiviCRM, and we run the service for you. The guide shows each step, with pictures.',
    guide: { label: 'Read the guide (PDF)', url: '/Movesmith-Guide.pdf' },
    facts: [
      { label: 'Works with', value: 'CiviCRM 6.18 or later, on Standalone or Drupal. WordPress and Joomla are planned.' },
      { label: 'AI models tested', value: 'Gemini 3.1 Flash-Lite, Gemini 3.5 Flash-Lite, Claude Haiku 5.5' },
      { label: 'Languages', value: 'English and French' },
      { label: 'Status', value: 'Early version, tried with made-up data so far' },
    ],
  },

  moreVideos: [
    {
      id: 'AZ3d_9ZIwTc',
      title: 'Movesmith demo: how should I approach this donor?',
      caption: {
        lead: 'How should I approach this donor?',
        text: 'Advice based on the record, and the call scheduled once you approve it.',
      },
    },
    {
      id: 'pUOUdeU9idQ',
      title: 'Movesmith demo: it asks before it changes anything',
      caption: {
        lead: 'It asks before it changes anything.',
        text: "Two ways to save a change: approve it, or check it in CiviCRM's own form.",
      },
    },
  ],

  tryIt: {
    heading: 'Looking for three organizations to try Movesmith',
    // Followed by "Get in touch at <email>." with the address as a link.
    text: "I'll set it up for free on a test copy of your CiviCRM.",
  },

  developers: {
    heading: 'For developers',
    items: [
      {
        lead: 'MCP server (Python):',
        text: 'CiviCRM API v4 as 43 purpose-built tools. Each has a reviewed definition of what it reads and writes.',
      },
      {
        lead: 'Service (Python, LangGraph):',
        text:
          'runs the conversation and pauses for approval before any change. It checks each reply against what really ' +
          "happened, so it can't say it opened a record unless it did.",
      },
      { lead: 'Panel (React):', text: 'streaming answers and approval cards. It knows nothing about CiviCRM.' },
      {
        lead: 'CiviCRM extension (PHP):',
        text:
          'makes room for the panel, tells it which contact is on screen, and signs the person in with a token that ' +
          'lasts five minutes. It is open source (AGPL); the service is not.',
      },
      {
        lead: 'Tested by',
        text: 'more than 2,200 automated tests, and by hand against a live CiviCRM, including as a view-only user.',
      },
    ],
  },
};
