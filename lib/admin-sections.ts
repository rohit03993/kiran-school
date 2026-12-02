export type Field =
  | { type: "text" | "textarea"; name: string; label: string; hint?: string }
  | { type: "image"; name: string; label: string; hint?: string }
  | { type: "lines"; name: string; label: string; hint?: string }
  | { type: "select"; name: string; label: string; options: string[]; hint?: string }
  | { type: "list"; name: string; label: string; itemLabel: string; fields: Field[]; hint?: string };

export type AdminSection = {
  key: string;
  label: string;
  hint: string;
  group: "Home page" | "Other pages";
  view: string;
  fields: Field[];
};

const slideFields: Field[] = [
  { type: "image", name: "src", label: "Photo" },
  { type: "text", name: "alt", label: "What is in the photo", hint: "A short description for people who cannot see the picture." },
];

export const adminSections: AdminSection[] = [
  {
    key: "brand",
    label: "Footer contact",
    hint: "The name, address, phone numbers, and email at the bottom of every page.",
    group: "Home page",
    view: "/#contact",
    fields: [
      { type: "text", name: "name", label: "Short name" },
      { type: "text", name: "legal", label: "Full legal name", hint: "Shown under the logo in the footer." },
      { type: "text", name: "email", label: "Email" },
      { type: "text", name: "phone", label: "Phone numbers", hint: "Separate two numbers with a comma." },
      { type: "text", name: "address", label: "Address" },
    ],
  },
  {
    key: "hero",
    label: "Top banner",
    hint: "The large words on the left and the photos on the right. On a phone the words are hidden and only the photos show.",
    group: "Home page",
    view: "/#home",
    fields: [
      { type: "text", name: "line1", label: "First word" },
      { type: "text", name: "line2", label: "Second word" },
      { type: "text", name: "line3", label: "Third word", hint: "This word is shown in italic." },
      { type: "text", name: "accent", label: "Last word" },
      { type: "list", name: "slides", label: "Banner photos", itemLabel: "Photo", hint: "These play one after another in the large picture.", fields: slideFields },
    ],
  },
  {
    key: "intro",
    label: "Opening paragraph",
    hint: "The heading “Learning with discipline and care” and the paragraph under the banner.",
    group: "Home page",
    view: "/#about",
    fields: [
      { type: "textarea", name: "heading", label: "Heading" },
      { type: "textarea", name: "body", label: "Paragraph" },
    ],
  },
  {
    key: "stats",
    label: "Four figures",
    hint: "The cards under “A school day, in four figures”. A visitor taps a card to read the note.",
    group: "Home page",
    view: "/#numbers",
    fields: [
      { type: "text", name: "title", label: "Heading" },
      {
        type: "list",
        name: "items",
        label: "Cards",
        itemLabel: "Card",
        hint: "Keep four cards. Plum and gold are the school colours. Photo puts the picture behind the number.",
        fields: [
          { type: "text", name: "value", label: "Big figure", hint: "For example 2,200+ or PG–XII." },
          { type: "text", name: "label", label: "Words under the figure" },
          { type: "select", name: "tone", label: "Card style", options: ["maroon", "gold", "photo"] },
          { type: "textarea", name: "back", label: "Note shown when the card is tapped" },
          { type: "image", name: "image", label: "Photo", hint: "Used when the card style is Photo, and as a faint background on a plum card." },
          { type: "text", name: "imageAlt", label: "What is in the photo" },
        ],
      },
    ],
  },
  {
    key: "schools",
    label: "Schools and photos",
    hint: "“Where students study”, the four campus circles, and each school’s own page. Change the photo here and it updates all three.",
    group: "Home page",
    view: "/#campuses",
    fields: [
      { type: "text", name: "title", label: "Heading on the home page" },
      { type: "textarea", name: "text", label: "Sentence on the home page" },
      { type: "text", name: "pageKicker", label: "Small label on the schools page" },
      { type: "text", name: "pageTitle", label: "Heading on the schools page" },
      { type: "textarea", name: "pageText", label: "Sentence on the schools page" },
      {
        type: "list",
        name: "items",
        label: "Schools",
        itemLabel: "School",
        hint: "The web address should stay as it is. Changing it breaks old links to that school.",
        fields: [
          { type: "text", name: "name", label: "School name" },
          { type: "text", name: "board", label: "Board", hint: "Shown on the photo, for example CBSE or ICSE." },
          { type: "text", name: "slug", label: "Web address", hint: "Leave this as it is. It is the link to the school page." },
          { type: "text", name: "city", label: "City" },
          { type: "text", name: "state", label: "State" },
          { type: "text", name: "grades", label: "Classes", hint: "For example PG to Class 12." },
          { type: "text", name: "students", label: "Students" },
          { type: "textarea", name: "blurb", label: "Description on the school page" },
          { type: "image", name: "image", label: "Photo" },
          { type: "text", name: "imageAlt", label: "What is in the photo" },
          { type: "lines", name: "facilities", label: "Facilities", hint: "One facility on each line, such as Library." },
        ],
      },
    ],
  },
  {
    key: "benefits",
    label: "How children are taught",
    hint: "The six coloured cards in “How children are taught”. The colours stay as they are.",
    group: "Home page",
    view: "/#academics",
    fields: [
      { type: "text", name: "kicker", label: "Small label above the heading" },
      { type: "textarea", name: "title", label: "Heading" },
      {
        type: "list",
        name: "items",
        label: "Cards",
        itemLabel: "Card",
        fields: [
          { type: "text", name: "title", label: "Card title" },
          { type: "textarea", name: "body", label: "Card text" },
        ],
      },
    ],
  },
  {
    key: "network",
    label: "Campus map",
    hint: "The heading and sentence above the four circles. The photos and names come from Schools and photos.",
    group: "Home page",
    view: "/#schools",
    fields: [
      { type: "text", name: "title", label: "Heading" },
      { type: "textarea", name: "text", label: "Sentence" },
    ],
  },
  {
    key: "edge",
    label: "Academics page",
    hint: "A separate page, not a block on the home page.",
    group: "Other pages",
    view: "/network-effect",
    fields: [
      { type: "text", name: "kicker", label: "Small label" },
      { type: "text", name: "title", label: "Heading" },
      { type: "textarea", name: "text", label: "Text" },
      {
        type: "list",
        name: "items",
        label: "Blocks",
        itemLabel: "Block",
        fields: [
          { type: "text", name: "title", label: "Title" },
          { type: "textarea", name: "body", label: "Text" },
        ],
      },
    ],
  },
  {
    key: "collaborations",
    label: "Boards of study",
    hint: "The three cards for CBSE, CISCE, and the UP Board on the home page, and the boards page.",
    group: "Home page",
    view: "/#boards",
    fields: [
      { type: "text", name: "title", label: "Heading on the home page" },
      { type: "textarea", name: "text", label: "Sentence on the home page" },
      { type: "text", name: "kicker", label: "Small label on the boards page" },
      { type: "text", name: "pageTitle", label: "Heading on the boards page" },
      { type: "textarea", name: "pageText", label: "Sentence on the boards page" },
      {
        type: "list",
        name: "items",
        label: "Boards",
        itemLabel: "Board",
        fields: [
          { type: "text", name: "name", label: "Board name", hint: "For example CBSE." },
          { type: "textarea", name: "note", label: "Short note under the name" },
        ],
      },
    ],
  },
  {
    key: "team",
    label: "Leaders introduction",
    hint: "The heading and the sentence above the three names. Edit the names themselves under Leaders.",
    group: "Home page",
    view: "/#leadership",
    fields: [
      { type: "text", name: "title", label: "Heading" },
      { type: "textarea", name: "body", label: "Sentence", hint: "The names are filled in from Leaders. Write the sentence about what they look after." },
    ],
  },
  {
    key: "join",
    label: "Admissions band",
    hint: "The purple band with the heading, the phone buttons, and the apply form. The form fields stay as they are.",
    group: "Home page",
    view: "/#admissions",
    fields: [
      { type: "text", name: "title", label: "Heading" },
      {
        type: "textarea",
        name: "body",
        label: "Note and phone numbers",
        hint: "Keep each number written as +91 followed by the digits. The call buttons are made from those numbers. Name the desk before the number, for example Mainpuri: +91 94584 73347.",
      },
    ],
  },
  {
    key: "insights",
    label: "News",
    hint: "“News from the classroom” on the home page, and each news article.",
    group: "Home page",
    view: "/#news",
    fields: [
      { type: "text", name: "homeLead", label: "Home page words before the coloured part" },
      { type: "text", name: "homeAccent", label: "Home page coloured words" },
      { type: "text", name: "kicker", label: "Small label on the news page" },
      { type: "text", name: "title", label: "Heading on the news page" },
      { type: "textarea", name: "text", label: "Sentence on the news page" },
      {
        type: "list",
        name: "items",
        label: "Stories",
        itemLabel: "Story",
        fields: [
          { type: "text", name: "title", label: "Title" },
          { type: "text", name: "slug", label: "Web address", hint: "Leave this as it is. It is the link to the article." },
          { type: "text", name: "date", label: "Date" },
          { type: "text", name: "campus", label: "Campus" },
          { type: "textarea", name: "excerpt", label: "Short summary" },
          { type: "image", name: "image", label: "Photo" },
          { type: "text", name: "imageAlt", label: "What is in the photo" },
          { type: "lines", name: "body", label: "Article", hint: "One paragraph on each line." },
        ],
      },
    ],
  },
  {
    key: "leaders",
    label: "Leaders",
    hint: "The three names on the home page, and the full notes on the leadership page.",
    group: "Home page",
    view: "/#leadership",
    fields: [
      { type: "text", name: "kicker", label: "Small label on the leadership page" },
      { type: "text", name: "title", label: "Heading on the leadership page" },
      { type: "textarea", name: "text", label: "Sentence on the leadership page" },
      {
        type: "list",
        name: "items",
        label: "People",
        itemLabel: "Person",
        hint: "The role and name appear on the home page. The note appears on the leadership page.",
        fields: [
          { type: "text", name: "name", label: "Name" },
          { type: "text", name: "role", label: "Role", hint: "For example Chairman." },
          { type: "textarea", name: "note", label: "Note on the leadership page" },
        ],
      },
    ],
  },
  {
    key: "jobs",
    label: "Careers",
    hint: "The teaching posts on the careers page.",
    group: "Other pages",
    view: "/careers",
    fields: [
      { type: "text", name: "kicker", label: "Small label" },
      { type: "text", name: "title", label: "Heading" },
      { type: "textarea", name: "text", label: "Sentence" },
      {
        type: "list",
        name: "items",
        label: "Posts",
        itemLabel: "Post",
        fields: [
          { type: "text", name: "title", label: "Post title" },
          { type: "text", name: "campus", label: "Campus" },
          { type: "text", name: "type", label: "Type", hint: "For example Full time." },
          { type: "textarea", name: "summary", label: "Summary" },
        ],
      },
    ],
  },
  {
    key: "contact",
    label: "Contact page",
    hint: "The words around the form on the contact page. The email and phone come from Footer contact.",
    group: "Other pages",
    view: "/contact",
    fields: [
      { type: "text", name: "kicker", label: "Small label" },
      { type: "text", name: "title", label: "Heading" },
      { type: "textarea", name: "text", label: "Sentence" },
      { type: "text", name: "asideTitle", label: "Side box heading" },
      { type: "textarea", name: "asideText", label: "Side box text" },
    ],
  },
];

export function findSection(key: string) {
  return adminSections.find((section) => section.key === key);
}
