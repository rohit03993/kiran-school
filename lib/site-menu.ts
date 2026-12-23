export type MenuLink = { label: string; href: string };

export type MenuItem = MenuLink & { links?: MenuLink[] };

export type TopLink = MenuLink & { icon: string };

export type HeaderPhoto = { src: string; alt: string };

export type BannerFigure = { value: string; label: string; kind?: "cal" | "legacy" | "students" | "educators" };

export type SiteMenu = {
  top: TopLink[];
  items: MenuItem[];
  photos: HeaderPhoto[];
  figures: BannerFigure[];
  footer: MenuLink[];
  footerSchools: MenuLink[];
};

export const defaultMenu: SiteMenu = {
  top: [
    { label: "CBSE", href: "/schools/cbse-mainpuri", icon: "cap" },
    { label: "ICSE", href: "/schools/icse-mainpuri", icon: "book" },
    { label: "State Board", href: "/schools/adarsh-rashtriya-aavasiya-vidyalay", icon: "columns" },
    { label: "Coaching", href: "/info/coaching", icon: "chart" },
    { label: "Hostel", href: "/info/hostel", icon: "bed" },
    { label: "Skill Development", href: "/info/skills", icon: "gear" },
    { label: "Sports", href: "/info/sports", icon: "trophy" },
  ],
  items: [
    { label: "Home", href: "/#home" },
    {
      label: "About Us",
      href: "/info/legacy",
      links: [
        { label: "Our Legacy", href: "/info/legacy" },
        { label: "Vision & Mission", href: "/info/vision" },
        { label: "Core Values", href: "/info/values" },
        { label: "Management", href: "/info/management" },
        { label: "Leadership Team", href: "/leadership" },
        { label: "Achievements", href: "/info/achievements" },
      ],
    },
    {
      label: "Our Institutions",
      href: "/schools",
      links: [
        { label: "CBSE Schools", href: "/schools/cbse-mainpuri" },
        { label: "ICSE Schools", href: "/schools/icse-mainpuri" },
        { label: "State Board Schools", href: "/schools/adarsh-rashtriya-aavasiya-vidyalay" },
        { label: "Coaching & Competitive Programs", href: "/info/coaching" },
        { label: "Hostel & Boarding", href: "/info/hostel" },
        { label: "All Campuses", href: "/schools" },
      ],
    },
    {
      label: "Academics",
      href: "/info/programs",
      links: [
        { label: "Curriculum & Pedagogy", href: "/info/curriculum" },
        { label: "Academic Programs", href: "/info/programs" },
        { label: "Subject Offerings", href: "/info/subjects" },
        { label: "Examination & Assessment", href: "/info/assessment" },
        { label: "School Toppers", href: "/info/achievements" },
        { label: "Academic Calendar", href: "/info/calendar" },
        { label: "Learning Resources (LMS)", href: "/info/learning" },
        { label: "Skill Development", href: "/info/skills" },
      ],
    },
    {
      label: "Admissions",
      href: "/info/admissions",
      links: [
        { label: "Admission Process", href: "/info/admissions" },
        { label: "Eligibility Criteria", href: "/info/eligibility" },
        { label: "Fee Structure", href: "/info/fees" },
        { label: "Required Documents", href: "/info/documents" },
        { label: "Important Dates", href: "/info/dates" },
        { label: "Enquiry / Apply Now", href: "/contact" },
      ],
    },
    {
      label: "Campus Life",
      href: "/info/facilities",
      links: [
        { label: "Infrastructure & Facilities", href: "/info/facilities" },
        { label: "Smart Classes and Laboratories", href: "/info/labs" },
        { label: "Library", href: "/info/library" },
        { label: "Transport", href: "/info/transport" },
        { label: "Sports", href: "/info/sports" },
        { label: "Hostel Life", href: "/info/hostel" },
        { label: "Co-Curricular Activities", href: "/info/activities" },
        { label: "Clubs & Societies", href: "/info/activities" },
        { label: "Health, Safety & Wellness", href: "/info/wellness" },
        { label: "Student Life at Saujiyans", href: "/info/student-life" },
      ],
    },
    {
      label: "News & Events",
      href: "/insights",
      links: [
        { label: "Latest News", href: "/insights" },
        { label: "Upcoming Events", href: "/info/events" },
        { label: "School Activities", href: "/info/activities" },
        { label: "Awards & Recognition", href: "/info/achievements" },
        { label: "Media Gallery", href: "/info/gallery" },
        { label: "Circulars & Notices", href: "/info/circulars" },
      ],
    },
    {
      label: "Careers",
      href: "/careers",
      links: [
        { label: "Current Openings", href: "/careers" },
        { label: "Why Work With Us", href: "/careers" },
        { label: "Apply Online", href: "/careers" },
        { label: "Faculty Development", href: "/careers" },
        { label: "Life at Saujiyans", href: "/careers" },
      ],
    },
    {
      label: "Contact",
      href: "/contact",
      links: [
        { label: "Get in Touch", href: "/contact" },
        { label: "Campus Locations", href: "/schools" },
        { label: "Enquiry Form", href: "/contact" },
        { label: "Feedback / Grievance", href: "/info/feedback" },
        { label: "Map & Directions", href: "/info/map" },
      ],
    },
  ],
  photos: [
    { src: "/gallery/campus-building.jpg", alt: "Dr. Kiran Saujiya CBSE school building in Mainpuri" },
    { src: "/header/building-2.jpg", alt: "ICSE Dr. Kiran Saujiya School building" },
    { src: "/gallery/biology-lab.jpg", alt: "Students in the biology laboratory" },
  ],
  figures: [
    { kind: "cal", value: "1995", label: "Since" },
    { kind: "legacy", value: "30+", label: "Years of Legacy" },
    { kind: "students", value: "10K+", label: "Students" },
    { kind: "educators", value: "500+", label: "Educators" },
  ],
  footer: [
    { label: "About", href: "/#about" },
    { label: "Academics", href: "/#academics" },
    { label: "Leadership", href: "/#leadership" },
    { label: "Admissions", href: "/#admissions" },
    { label: "News", href: "/#news" },
  ],
  footerSchools: [
    { label: "CBSE, Mainpuri", href: "/schools/cbse-mainpuri" },
    { label: "ICSE, Mainpuri", href: "/schools/icse-mainpuri" },
    { label: "UP Board, Mainpuri", href: "/schools/adarsh-rashtriya-aavasiya-vidyalay" },
    { label: "CBSE, Agra", href: "/schools/cbse-agra" },
  ],
};
