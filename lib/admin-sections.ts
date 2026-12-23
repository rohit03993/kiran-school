export type Field =
  | { type: "text" | "textarea"; name: string; label: string; hint?: string }
  | { type: "image"; name: string; label: string; hint?: string; keep?: boolean }
  | { type: "video"; name: string; label: string; hint?: string }
  | { type: "lines"; name: string; label: string; hint?: string }
  | { type: "select"; name: string; label: string; options: string[]; optionLabels?: Record<string, string>; hint?: string }
  | { type: "list"; name: string; label: string; itemLabel: string; fields: Field[]; hint?: string };

export type AdminSection = {
  key: string;
  label: string;
  hint: string;
  group: "Menu" | "Home page" | "People" | "Other pages";
  view: string;
  fields: Field[];
};

const slideFields: Field[] = [
  { type: "image", name: "src", label: "Photo" },
  { type: "text", name: "alt", label: "What is in the photo", hint: "A short description for people who cannot see the picture." },
];

export const adminSections: AdminSection[] = [
  {
    key: "settings",
    label: "Site settings",
    hint: "The round seal, the small picture in the browser tab, the words in the home tab, and the gold ribbon under the name.",
    group: "Other pages",
    view: "/",
    fields: [
      {
        type: "image",
        name: "logo",
        label: "Logo",
        hint: "The round seal in the top bar, the footer, and the admin sign-in page. A square PNG keeps the gold edge clear.",
        keep: true,
      },
      {
        type: "image",
        name: "favicon",
        label: "Favicon",
        hint: "The small picture beside the page name in the browser tab. The same seal, saved as a PNG, works well.",
        keep: true,
      },
      {
        type: "text",
        name: "homeTitle",
        label: "Home page title",
        hint: "The words in the browser tab on the home page. Other pages put their own name in front of this line.",
      },
      {
        type: "textarea",
        name: "homeDescription",
        label: "Google description",
        hint: "The short line Google can show under the website name.",
      },
      {
        type: "text",
        name: "whatsapp",
        label: "WhatsApp number",
        hint: "Digits only, with country code. For example 919458473347.",
      },
      {
        type: "text",
        name: "callNumber",
        label: "Call Now number",
        hint: "The number on the Call Now button. For example +91 94584 73347.",
      },
      { type: "text", name: "facebook", label: "Facebook link", hint: "Leave empty until the office shares the page. Starts with https://." },
      { type: "text", name: "instagram", label: "Instagram link", hint: "Leave empty until the office shares the page. Starts with https://." },
      { type: "text", name: "youtube", label: "YouTube link", hint: "Leave empty until the office shares the page. Starts with https://." },
      {
        type: "text",
        name: "ribbon",
        label: "Gold ribbon",
        hint: "The gold line under the school name on a large screen. For example: A legacy of quality education, since 1995.",
      },
    ],
  },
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
      { type: "text", name: "applyLabel", label: "Gold Apply button", hint: "The gold button under the banner. For example: Apply for 2027–28." },
      { type: "list", name: "slides", label: "Banner photos", itemLabel: "Photo", hint: "These play one after another in the large picture.", fields: slideFields },
      { type: "video", name: "video", label: "Homepage video", hint: "The film under the banner. Use an MP4 or WebM file." },
      { type: "text", name: "videoTitle", label: "Video heading" },
      { type: "textarea", name: "videoText", label: "Video sentence" },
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
          { type: "lines", name: "points", label: "List on the back of the card", hint: "One line each, for example CBSE. Leave this empty if the card should only show the note." },
          { type: "image", name: "image", label: "Photo", hint: "Shown on the card. A plum or gold wash keeps the number easy to read." },
          { type: "text", name: "imageAlt", label: "What is in the photo" },
        ],
      },
    ],
  },
  {
    key: "schools",
    label: "Schools and photos",
    hint: "Each school logo, photo, and the words on that school’s page. The home page shows the four logos in one school section.",
    group: "Home page",
    view: "/#schools",
    fields: [
      { type: "text", name: "title", label: "Old home heading", hint: "The home page no longer shows this line. The one school section uses the Campus map heading." },
      { type: "textarea", name: "text", label: "Old home sentence", hint: "The home page no longer shows this sentence." },
      {
        type: "list",
        name: "items",
        label: "School photos",
        itemLabel: "School",
        hint: "The photo is the large picture, the round campus picture, and the top of the school page. Press Add school for another card.",
        fields: [
          { type: "image", name: "image", label: "Photo", hint: "A wide photo of the building works best." },
          { type: "image", name: "logo", label: "School logo", hint: "Shown on the homepage and on the school page. The office can replace the demo seal.", keep: true },
          { type: "text", name: "name", label: "School name" },
          { type: "text", name: "board", label: "Board", hint: "Shown on the photo, for example CBSE or ICSE." },
          { type: "text", name: "city", label: "City" },
          { type: "text", name: "slug", label: "Web address", hint: "Leave this as it is for a school already on the site. For a new school, use short words with dashes, such as cbse-agra." },
          { type: "text", name: "state", label: "State" },
          { type: "text", name: "grades", label: "Classes", hint: "For example PG to Class 12." },
          { type: "text", name: "students", label: "Students" },
          { type: "textarea", name: "blurb", label: "Description on the school page" },
          { type: "text", name: "address", label: "School address" },
          { type: "text", name: "phone", label: "School phone" },
          { type: "text", name: "email", label: "School email" },
          { type: "text", name: "website", label: "School website", hint: "A page on this site starts with /. A separate school website starts with https://." },
          { type: "text", name: "principalName", label: "Principal name" },
          { type: "image", name: "principalPhoto", label: "Principal photograph" },
          { type: "textarea", name: "principalMessage", label: "Principal message" },
          { type: "textarea", name: "achievements", label: "Achievements and results" },
          { type: "textarea", name: "activities", label: "Activities and awards" },
          { type: "text", name: "imageAlt", label: "What is in the photo" },
          { type: "lines", name: "facilities", label: "Facilities", hint: "One facility on each line, such as Library." },
        ],
      },
      { type: "text", name: "pageKicker", label: "Small label on the schools page" },
      { type: "text", name: "pageTitle", label: "Heading on the schools page" },
      { type: "textarea", name: "pageText", label: "Sentence on the schools page" },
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
    hint: "The heading and sentence above the four school logos on the home page. The logos and names come from Schools and photos.",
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
      { type: "textarea", name: "body", label: "Sentence", hint: "This sentence is kept with the section. The names and photos are edited under People." },
    ],
  },
  {
    key: "join",
    label: "Admissions band",
    hint: "The left side is the heading, the paragraph, and each phone button. The right side is the apply form. School names in the form come from Schools.",
    group: "Home page",
    view: "/#admissions",
    fields: [
      { type: "text", name: "title", label: "Heading on the left" },
      { type: "text", name: "lead", label: "Line under the heading" },
      { type: "textarea", name: "body", label: "Paragraph on the left", hint: "The words beside the form. Phone buttons are the rows below, not this paragraph." },
      {
        type: "list",
        name: "phones",
        label: "Phone buttons",
        itemLabel: "Phone",
        hint: "Each row is one gold button. Write the desk name, then the number as +91 and the digits.",
        fields: [
          { type: "text", name: "label", label: "Desk name", hint: "For example CBSE – Mainpuri Campus Admission Helpline." },
          { type: "text", name: "number", label: "Phone number", hint: "For example +91 94584 73347." },
        ],
      },
      { type: "text", name: "formTitle", label: "Heading on the form" },
      { type: "text", name: "formText", label: "Line under the form heading" },
      { type: "image", name: "image", label: "Background photo" },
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
    hint: "The leaders on the home page, and the full notes on the leadership page.",
    group: "People",
    view: "/#leadership",
    fields: [
      { type: "text", name: "kicker", label: "Small label on the leadership page" },
      { type: "text", name: "title", label: "Heading on the leadership page" },
      { type: "textarea", name: "text", label: "Sentence on the leadership page", hint: "This is the line under the heading. For example: The leaders are above. Each school principal is listed once below." },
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
      {
        type: "list",
        name: "directors",
        label: "Leaders on the home page",
        itemLabel: "Leader",
        hint: "These are the large photo cards. Upload a photo, or leave the photo empty to show initials.",
        fields: [
          { type: "text", name: "name", label: "Name" },
          { type: "text", name: "role", label: "Role", hint: "For example Director." },
          { type: "text", name: "place", label: "Line under the name" },
          { type: "image", name: "image", label: "Photograph" },
          { type: "text", name: "imageAlt", label: "What is in the photograph" },
        ],
      },
      {
        type: "list",
        name: "principals",
        label: "Principals",
        itemLabel: "Principal",
        hint: "One card for each school. Leave the photograph empty until the office shares a name and a picture.",
        fields: [
          { type: "text", name: "name", label: "School", hint: "For example CBSE, Mainpuri." },
          { type: "text", name: "role", label: "Role" },
          { type: "text", name: "place", label: "Line under the name" },
          { type: "image", name: "image", label: "Photograph" },
          { type: "text", name: "imageAlt", label: "What is in the photograph" },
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

const linkFields: Field[] = [
  { type: "text", name: "label", label: "Words the visitor sees" },
  { type: "text", name: "href", label: "Page link", hint: "A page on this site starts with /. An outside page starts with https://." },
];

adminSections.unshift(
  {
    key: "menu",
    label: "Menu",
    hint: "The gold row under the logo, the purple menu, its dropdown lists, the header photos, and the footer links.",
    group: "Menu",
    view: "/",
    fields: [
      {
        type: "list",
        name: "top",
        label: "Short links under the logo",
        itemLabel: "Link",
        hint: "CBSE, ICSE, State Board, and the rest of that row.",
        fields: [
          ...linkFields,
          {
            type: "select",
            name: "icon",
            label: "Small picture",
            options: ["cap", "book", "columns", "chart", "bed", "gear", "trophy"],
            optionLabels: { cap: "Cap", book: "Book", columns: "Building", chart: "Chart", bed: "Bed", gear: "Gear", trophy: "Cup" },
          },
        ],
      },
      {
        type: "list",
        name: "items",
        label: "Main menu",
        itemLabel: "Menu item",
        hint: "Home, About Us, Our Institutions, and the rest. Open an item to edit the list that drops down.",
        fields: [
          ...linkFields,
          { type: "list", name: "links", label: "Dropdown list", itemLabel: "Line", fields: linkFields },
        ],
      },
      {
        type: "list",
        name: "photos",
        label: "Photos beside the logo",
        itemLabel: "Photo",
        hint: "These change on their own in the top bar on a large screen.",
        fields: [
          { type: "image", name: "src", label: "Photo" },
          { type: "text", name: "alt", label: "What is in the photo" },
        ],
      },
      {
        type: "list",
        name: "figures",
        label: "Small figures beside the name",
        itemLabel: "Figure",
        hint: "The four small numbers in the top bar, such as 1995.",
        fields: [
          { type: "text", name: "value", label: "Number" },
          { type: "text", name: "label", label: "Words under the number" },
        ],
      },
      { type: "list", name: "footer", label: "Footer links", itemLabel: "Link", fields: linkFields },
      { type: "list", name: "footerSchools", label: "Footer school links", itemLabel: "School", fields: linkFields },
    ],
  },
);

adminSections.push(
  {
    key: "toppers",
    label: "Toppers",
    hint: "The student cards on the home page. Each class is a group. Each student has a name, a class, marks, and a photo.",
    group: "People",
    view: "/#toppers",
    fields: [
      { type: "text", name: "session", label: "Session", hint: "For example 2025–26." },
      { type: "text", name: "place", label: "School line", hint: "Shown next to the session, for example CBSE, Mainpuri." },
      { type: "text", name: "title", label: "Heading" },
      { type: "textarea", name: "text", label: "Sentence under the heading" },
      {
        type: "list",
        name: "groups",
        label: "Classes",
        itemLabel: "Class",
        fields: [
          { type: "text", name: "id", label: "Short name", hint: "No spaces. Leave class-10 as class-10." },
          { type: "text", name: "label", label: "Tab name", hint: "The word on the button, for example Class 10." },
          {
            type: "list",
            name: "students",
            label: "Students",
            itemLabel: "Student",
            fields: [
              { type: "text", name: "name", label: "Name" },
              { type: "text", name: "section", label: "Class and section", hint: "For example 10th-A." },
              { type: "text", name: "percent", label: "Marks", hint: "The number only, for example 96." },
              { type: "image", name: "photo", label: "Photograph" },
            ],
          },
        ],
      },
    ],
  },
  {
    key: "gallery",
    label: "Photo gallery",
    hint: "The photographs on the Media Gallery page.",
    group: "Other pages",
    view: "/info/gallery",
    fields: [
      {
        type: "list",
        name: "items",
        label: "Photographs",
        itemLabel: "Photograph",
        fields: [
          { type: "image", name: "src", label: "Photo" },
          { type: "text", name: "alt", label: "What is in the photo" },
        ],
      },
    ],
  },
  {
    key: "pages",
    label: "Menu pages",
    hint: "The words on every page opened from the menu, such as Our Legacy or Hostel. The web address should stay as it is.",
    group: "Other pages",
    view: "/info/legacy",
    fields: [
      {
        type: "list",
        name: "items",
        label: "Pages",
        itemLabel: "Page",
        fields: [
          { type: "text", name: "slug", label: "Web address", hint: "Leave this as it is. legacy means the page /info/legacy." },
          { type: "text", name: "kicker", label: "Small label" },
          { type: "text", name: "title", label: "Heading" },
          { type: "textarea", name: "text", label: "First sentence" },
          { type: "lines", name: "paragraphs", label: "Paragraphs", hint: "One paragraph on each line." },
          {
            type: "list",
            name: "photos",
            label: "Page photographs",
            itemLabel: "Photograph",
            hint: "The first photo is the large picture at the top of the page. The other photos sit below.",
            fields: [
              { type: "image", name: "src", label: "Photo" },
              { type: "text", name: "alt", label: "What is in the photo" },
            ],
          },
        ],
      },
    ],
  },
);

adminSections.push({
  key: "form",
  label: "Enquiry form",
  hint: "The question names on the apply form, on the home page and on the contact page.",
  group: "Other pages",
  view: "/contact",
  fields: [
    { type: "text", name: "about", label: "First question" },
    { type: "text", name: "studentName", label: "Student name" },
    { type: "text", name: "parentName", label: "Parent name" },
    { type: "text", name: "parentMobile", label: "Parent mobile number" },
    { type: "text", name: "className", label: "Class" },
    { type: "text", name: "chooseClass", label: "Empty class choice" },
    { type: "text", name: "city", label: "City" },
    { type: "text", name: "yourName", label: "Your name" },
    { type: "text", name: "mobile", label: "Mobile number" },
    { type: "text", name: "visitDay", label: "Visit day" },
    { type: "text", name: "email", label: "Email" },
    { type: "text", name: "post", label: "Post you want" },
    { type: "text", name: "school", label: "Which school?" },
    { type: "text", name: "chooseSchool", label: "Empty school choice" },
    { type: "text", name: "question", label: "Your question" },
    { type: "text", name: "message", label: "Message" },
    { type: "text", name: "submit", label: "Submit button" },
    { type: "text", name: "receivedTitle", label: "Thank-you heading" },
    { type: "text", name: "receivedText", label: "Thank-you sentence" },
    { type: "text", name: "emailButton", label: "Email button" },
  ],
});

export function findSection(key: string) {
  return adminSections.find((section) => section.key === key);
}
