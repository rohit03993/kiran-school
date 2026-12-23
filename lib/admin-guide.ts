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
    title: "Daily work",
    steps: [
      { href: "/admin/enquiries", label: "Leads", note: "Forms parents send. Each card shows the class, the school, and the phone." },
      { href: "/admin/schools", label: "Schools", note: "Open one school. Change the logo, photo, principal, phone, and words." },
      { href: "/admin/pages", label: "Pages", note: "Open Coaching, Hostel, Sports, or any other menu page. Change the words and photos." },
    ],
  },
  {
    title: "Home page",
    steps: [
      { href: "/admin/home", label: "Home page", note: "Banner, film, numbers, teaching cards, leaders, toppers, and news." },
      { href: "/admin/gallery", label: "Photos", note: "The pictures on the gallery page." },
    ],
  },
  {
    title: "Website settings",
    steps: [
      { href: "/admin/settings", label: "Site settings", note: "Logo, WhatsApp, Call Now, and social links." },
      { href: "/admin/menu", label: "Menu", note: "The gold links, the purple menu, and the footer links." },
      { href: "/admin/brand", label: "Phone and address", note: "Shown at the bottom of every page." },
      { href: "/admin/contact", label: "Contact", note: "The words around the contact form." },
      { href: "/admin/jobs", label: "Jobs", note: "The teaching posts." },
      { href: "/admin/form", label: "Enquiry form", note: "The question names on the apply form." },
      { href: "/admin/accounts", label: "Accounts", note: "Change the password, or add another person who can sign in." },
    ],
  },
];
