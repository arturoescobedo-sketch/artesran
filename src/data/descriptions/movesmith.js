// Full write-up for the Description tab on Movesmith for CiviCRM's project page.
// Same format as ironValkyrie.js: sections with `text` (a paragraph) or `items` (a bullet list;
// `label` is optional).
export default {
  title: 'Movesmith for CiviCRM: AI Assistant for Donor CRM',
  subtitle: 'Working pilot, built under Artesran',
  sections: [
    {
      heading: 'Overview',
      text:
        'Movesmith adds an AI assistant panel to CiviCRM, the open-source CRM used by nonprofits worldwide. It sits ' +
        "beside whatever record you're viewing, knows which contact is on screen, and answers questions about that " +
        'donor or about the whole organization. It was built for fundraisers, so it understands how gifts, pledges, ' +
        'memberships, activities and relationships connect, rather than treating the CRM as generic tables.',
    },
    {
      heading: 'What it does',
      items: [
        {
          label: 'Briefs you on a donor',
          text:
            'Ask "How should I approach this donor?" and it sums up their giving, conversations and notes, then suggests ' +
            'at most two next steps. Sometimes the advice is to wait.',
        },
        {
          label: 'Checks its advice before you see it',
          text:
            'Is this a contact method the donor accepts? Is the date a working day? Is there a real record behind it? ' +
            "If not, the step isn't shown. It never suggests how much to ask for; that stays with you.",
        },
        {
          label: 'Answers questions from live data',
          text:
            'Donor summaries, giving totals, breakdowns by type or campaign, open work, memberships, pledges, events ' +
            "and relationships, all through 42 purpose-built tools. Every figure comes from a CiviCRM query, not from the model's memory.",
        },
        {
          label: 'Shows its working',
          text: 'Each lookup appears above the answer, so a user can see where a number came from.',
        },
        {
          label: 'Opens the record you ask for',
          text: "\"Open Lucinda Farrow\" takes CiviCRM to her page. It won't move you away from a form you haven't saved.",
        },
        {
          label: "Doesn't claim what it didn't do",
          text:
            "Before a reply is shown, it is checked against what really happened. It can't say it opened a record " +
            'unless it did.',
        },
        {
          label: 'Knows whose work it is',
          text: "\"What's on my plate?\" means the signed-in user's own open activities, sorted into overdue and upcoming.",
        },
        {
          label: 'Saves the clicks',
          text:
            "\"Let's close out my check-in call with him, he's confirmed for the gala\", typed on a donor's summary page, " +
            "finds the open call and prepares the update. There's no need to open the Activities tab.",
        },
        {
          label: 'Never changes anything on its own',
          text:
            'Updates, notes, activities and tags appear first as a card showing exactly what will be written, with three ' +
            'choices. Approve makes the change and refreshes the record on screen. Cancel does nothing. Review in CRM ' +
            "opens CiviCRM's own form, already filled in, for the user to check and save themselves.",
        },
        {
          label: "Drafts, but doesn't send",
          text: "Asked to email a donor, it writes the draft and opens CiviCRM's Send Email screen. The user sends it.",
        },
        {
          label: 'Acts as the signed-in user',
          text:
            "Every CRM call uses a short-lived token issued for that user, so CiviCRM's own permissions apply. A view-only " +
            'user stays view-only.',
        },
      ],
    },
    {
      heading: "How it's built",
      items: [
        {
          label: 'MCP server (Python)',
          text: 'Wraps CiviCRM API v4 as a set of tools. Each tool has a reviewed definition of exactly what it reads and writes.',
        },
        {
          label: 'Host (Python, LangGraph)',
          text:
            'Runs the conversation, pauses for approval before any write, and falls back to another model provider when ' +
            'one is busy. If no model is available, the user gets a plain message, not an error dump.',
        },
        {
          label: 'Panel (React, Vite)',
          text: 'The chat UI, streaming replies and approval cards. It knows nothing about CiviCRM specifically.',
        },
        {
          label: 'CiviCRM shim (PHP)',
          text:
            "One small extension that mounts the panel, tells it which contact is on screen, matches CiviCRM's theme, and " +
            'issues the per-user token. It holds no prompts, tools or donor data, so supporting another CRM means writing ' +
            'another shim, not another product.',
        },
        {
          label: 'CRM knowledge (YAML)',
          text:
            "CiviCRM's schema and fundraising vocabulary are described in YAML, so the tools work from how the data " +
            'actually fits together.',
        },
      ],
    },
    {
      heading: 'Quality',
      items: [
        { text: 'More than 1,900 automated tests, run on Linux and Windows on every pull request.' },
        {
          text:
            'A 64-case manual QA runbook, run end to end against a live CiviCRM, including tests as a view-only user and ' +
            'for an expired sign-in.',
        },
        {
          text:
            'Defects found in QA are fixed and re-tested against the case that found them. The few still open are ' +
            'written up as known issues.',
        },
      ],
    },
    {
      heading: 'Screenshots',
      items: [
        { label: 'Summarize a donor', text: "Ask about the record you're on; the steps taken are shown above the answer." },
        { label: 'Organization-wide totals', text: '$24,390 across 111 gifts, broken down by type.' },
        { label: "What's on my plate", text: 'Your own open work, overdue and upcoming, each person linked to their record.' },
        { label: 'Confirm before changing', text: 'A card shows exactly what will be written.' },
        { label: 'Change applied', text: 'After Approve, the record behind the panel updates straight away.' },
        {
          label: 'One sentence instead of five clicks',
          text: "From the donor's summary page, Movesmith finds the open call and prepares the update.",
        },
        {
          label: 'Review in CRM',
          text: "CiviCRM's own form opens, already filled in. Nothing is saved until you press Save.",
        },
      ],
    },
  ],
};
