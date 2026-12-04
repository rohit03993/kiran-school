export type AdminStep = {
  href: string;
  label: string;
  note: string;
};

export type AdminGuideGroup = {
  title: string;
  steps: AdminStep[];
};

export const adminGuide: AdminGuideGroup[] = [
  {
    title: "Home page",
    steps: [
      { href: "/admin/hero", label: "Top photo", note: "The first picture and the large words." },
      { href: "/admin/intro", label: "First words", note: "The heading and paragraph under the photo." },
      { href: "/admin/stats", label: "Four numbers", note: "PG–XII, 3 Boards, 2,200+, and 2014." },
      { href: "/admin/schools", label: "Schools", note: "Names, photos, and the line above the schools." },
      { href: "/admin/benefits", label: "Teaching", note: "The six coloured cards." },
      { href: "/admin/collaborations", label: "Boards", note: "CBSE, ICSE, and the UP Board." },
      { href: "/admin/leaders", label: "Leaders", note: "Names, roles, and photographs." },
      { href: "/admin/toppers", label: "Toppers", note: "Student names, marks, and photos." },
      { href: "/admin/join", label: "Admissions", note: "The purple band, phones, and background photo." },
      { href: "/admin/insights", label: "News", note: "The news cards at the bottom of the home page." },
    ],
  },
  {
    title: "Menu and other pages",
    steps: [
      { href: "/admin/menu", label: "Menu and its pages", note: "The purple menu, every page under it, and the gold links." },
      { href: "/admin/brand", label: "Phone and address", note: "Shown at the bottom of every page." },
      { href: "/admin/gallery", label: "Photos", note: "The pictures on the gallery page." },
      { href: "/admin/jobs", label: "Jobs", note: "The teaching posts." },
      { href: "/admin/contact", label: "Contact", note: "The words around the contact form." },
      { href: "/admin/edge", label: "Academics", note: "The academics page." },
      { href: "/admin/enquiries", label: "Messages", note: "Forms sent by parents." },
    ],
  },
];
