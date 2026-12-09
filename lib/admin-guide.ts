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
      { href: "/admin/home", label: "Home page", note: "Every photo and every line on the front page, from top to bottom." },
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
