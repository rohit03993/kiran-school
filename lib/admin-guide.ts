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
    title: "Settings",
    steps: [
      { href: "/admin/settings", label: "Site settings", note: "Upload the logo and the tab icon, set the home page title, and change the gold ribbon." },
      { href: "/admin/form", label: "Enquiry form", note: "The question names on the apply form." },
    ],
  },
  {
    title: "Home page",
    steps: [
      { href: "/admin/home", label: "Home page", note: "Pick one part. Only that part opens. The gold Apply button is under Banner." },
    ],
  },
  {
    title: "Menu and other pages",
    steps: [
      { href: "/admin/menu", label: "Menu and its pages", note: "Pick one part of the menu. Only that part opens." },
      { href: "/admin/brand", label: "Phone and address", note: "Shown at the bottom of every page." },
      { href: "/admin/gallery", label: "Photos", note: "The pictures on the gallery page." },
      { href: "/admin/jobs", label: "Jobs", note: "The teaching posts." },
      { href: "/admin/contact", label: "Contact", note: "The words around the contact form." },
      { href: "/admin/edge", label: "Academics", note: "The academics page." },
      { href: "/admin/enquiries", label: "Leads", note: "Forms parents send. Each card shows the class, the school, and the phone." },
      { href: "/admin/accounts", label: "Accounts", note: "Change the password, or add another person who can sign in." },
    ],
  },
];
