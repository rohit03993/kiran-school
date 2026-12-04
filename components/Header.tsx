"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Logo } from "./ui";

const headerBuildings = [
  { src: "/gallery/campus-building.jpg", alt: "Dr. Kiran Saujiya CBSE school building in Mainpuri" },
  { src: "/header/building-2.jpg", alt: "ICSE Dr. Kiran Saujiya School building" },
  { src: "/gallery/biology-lab.jpg", alt: "Students in the biology laboratory" },
];

const offers = [
  { label: "CBSE", href: "/schools/cbse-mainpuri", icon: "cap" },
  { label: "ICSE", href: "/schools/icse-mainpuri", icon: "book" },
  { label: "State Board", href: "/schools/adarsh-rashtriya-aavasiya-vidyalay", icon: "columns" },
  { label: "Coaching", href: "/info/coaching", icon: "chart" },
  { label: "Hostel", href: "/info/hostel", icon: "bed" },
  { label: "Skill Development", href: "/info/learning", icon: "gear" },
  { label: "Sports", href: "/info/activities", icon: "trophy" },
] as const;

const deskNav: { label: string; href: string; links?: { label: string; href: string }[] }[] = [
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
];

function NavIcon({ name }: { name: string }) {
  const common = { viewBox: "0 0 24 24", className: "h-4 w-4 shrink-0", fill: "none", stroke: "currentColor", strokeWidth: 1.8, "aria-hidden": true } as const;
  if (name === "Home") {
    return (
      <svg {...common}>
        <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name.startsWith("About")) {
    return (
      <svg {...common}>
        <circle cx="12" cy="8" r="3" />
        <path d="M5 19c1.2-3 3.4-4.5 7-4.5S17.8 16 19 19" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "Schools" || name.startsWith("Our")) {
    return (
      <svg {...common}>
        <path d="M4 10 12 5l8 5" strokeLinejoin="round" />
        <path d="M6 10v8h12v-8M10 18v-4h4v4" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === "Academics") {
    return (
      <svg {...common}>
        <path d="M4 7.5 12 4l8 3.5L12 11 4 7.5Z" strokeLinejoin="round" />
        <path d="M8 9.2V14c0 1.4 1.8 3 4 3s4-1.6 4-3V9.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "Leadership" || name.startsWith("Campus")) {
    return (
      <svg {...common}>
        <circle cx="9" cy="9" r="2.2" />
        <circle cx="16" cy="10" r="1.8" />
        <path d="M4.5 18c.8-2.4 2.4-3.5 4.5-3.5s3.7 1.1 4.5 3.5M14 14.6c1.3-.3 2.4.1 3.4 1.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (name.startsWith("News")) {
    return (
      <svg {...common}>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3.5v3M16 3.5v3M4 9h16" strokeLinecap="round" />
      </svg>
    );
  }
  if (name.startsWith("Career")) {
    return (
      <svg {...common}>
        <rect x="3" y="7" width="18" height="12" rx="2" />
        <path d="M8 7V5.5A2 2 0 0 1 10 3.5h4a2 2 0 0 1 2 2V7M3 12h18" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "Admissions") {
    return (
      <svg {...common}>
        <path d="M12 4 4 8l8 4 8-4-8-4Z" strokeLinejoin="round" />
        <path d="M8 10.2V15c0 1.5 1.8 3 4 3s4-1.5 4-3v-4.8" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M8 5h2l1 3-1.5 1a9 9 0 0 0 4.5 4.5L16 12l3 1v2a1.5 1.5 0 0 1-1.6 1.5A13 13 0 0 1 5.5 6.6 1.5 1.5 0 0 1 7 5h1Z" strokeLinejoin="round" />
    </svg>
  );
}

function OfferIcon({ name }: { name: (typeof offers)[number]["icon"] }) {
  const common = { viewBox: "0 0 24 24", className: "h-3.5 w-3.5 shrink-0 lg:h-[18px] lg:w-[18px]", fill: "none", stroke: "currentColor", strokeWidth: 1.7, "aria-hidden": true } as const;
  if (name === "cap") {
    return (
      <svg {...common}>
        <path d="M3 10 12 6l9 4-9 4-9-4Z" strokeLinejoin="round" />
        <path d="M7 12v4.5c0 1 2.2 2.5 5 2.5s5-1.5 5-2.5V12" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "book") {
    return (
      <svg {...common}>
        <path d="M5 5.5h6.5a2 2 0 0 1 2 2V19a2 2 0 0 0-2-2H5V5.5Z" strokeLinejoin="round" />
        <path d="M19 5.5h-6.5a2 2 0 0 0-2 2V19a2 2 0 0 1 2-2H19V5.5Z" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === "columns") {
    return (
      <svg {...common}>
        <path d="M5 19V9M12 19V9M19 19V9M3 19h18M4 9h16L12 4 4 9Z" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === "chart") {
    return (
      <svg {...common}>
        <path d="M4 19V5M4 19h16" strokeLinecap="round" />
        <path d="m7 14 4-4 3 2 5-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === "bed") {
    return (
      <svg {...common}>
        <path d="M3 18V8M3 14h18v4M7 14v-2a2 2 0 0 1 2-2h3v4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === "gear") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3.5v2.2M12 18.3v2.2M4.8 6.2l1.6 1.6M17.6 16.2l1.6 1.6M3.5 12h2.2M18.3 12h2.2M4.8 17.8l1.6-1.6M17.6 7.8l1.6-1.6" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M8 20h8M12 16v4M7 5h10v3a5 5 0 0 1-10 0V5Z" strokeLinejoin="round" />
      <path d="M7 7H5.5A2.5 2.5 0 0 0 7 11M17 7h1.5A2.5 2.5 0 0 1 17 11" strokeLinecap="round" />
    </svg>
  );
}

function OfferStrip({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="relative bg-[#FFF5E3]">
      <div className="flex h-9 snap-x items-center gap-1.5 overflow-x-auto px-3 [scrollbar-width:none] lg:h-[46px] lg:snap-none lg:items-stretch lg:gap-0 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
        {offers.map((item, index) => (
          <MenuLink
            key={item.label}
            href={item.href}
            onClick={onNavigate}
            className={`inline-flex shrink-0 items-center font-condensed font-bold uppercase text-[#30002F] max-lg:snap-start max-lg:gap-1 max-lg:rounded-full max-lg:border max-lg:border-[#E5BD65] max-lg:bg-white max-lg:px-2.5 max-lg:py-1 max-lg:text-[11px] max-lg:tracking-[0.02em] lg:h-full lg:flex-1 lg:justify-center lg:gap-2 lg:px-2 lg:text-[14px] lg:tracking-[0.04em] xl:text-[15px] ${
              index > 0 ? "lg:border-l lg:border-[#E5BD65]" : ""
            }`}
          >
            <OfferIcon name={item.icon} />
            {item.label}
          </MenuLink>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-[#FFF5E3] lg:hidden" aria-hidden="true" />
    </div>
  );
}

function StatIcon({ kind }: { kind: "cal" | "legacy" | "students" | "educators" }) {
  const common = { viewBox: "0 0 24 24", className: "h-5 w-5", fill: "none", stroke: "currentColor", strokeWidth: 1.6, "aria-hidden": true } as const;
  if (kind === "cal") {
    return (
      <svg {...common}>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3.5v3M16 3.5v3M4 9h16" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "legacy") {
    return (
      <svg {...common}>
        <path d="M12 20v-8" strokeLinecap="round" />
        <path d="M12 13.5C9.2 12 7 9.4 7 6.6c2.4.2 4.1 1.8 5 3.6 1-1.8 2.6-3.4 5-3.6 0 2.8-2.2 5.4-5 6.9Z" strokeLinejoin="round" />
        <path d="M12 16.8c-2.4-.8-4.4-2.6-5.2-5 2.2.5 3.8 1.8 4.6 3.4 1-1.6 2.4-2.9 4.6-3.4-.8 2.4-2.8 4.2-5.2 5Z" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === "students") {
    return (
      <svg {...common}>
        <circle cx="9" cy="9" r="2.2" />
        <circle cx="16" cy="10" r="1.7" />
        <path d="M4.5 18c.8-2.4 2.4-3.5 4.5-3.5s3.7 1.1 4.5 3.5M13.5 14.8c1.2-.4 2.3 0 3.5 1.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M3 10 12 6l9 4-9 4-9-4Z" strokeLinejoin="round" />
      <path d="M7 12v4c0 1 2.2 2.5 5 2.5s5-1.5 5-2.5v-4" strokeLinecap="round" />
    </svg>
  );
}

const bannerStats = [
  { kind: "cal" as const, value: "1995", label: "Since" },
  { kind: "legacy" as const, value: "30+", label: "Years of Legacy" },
  { kind: "students" as const, value: "10K+", label: "Students" },
  { kind: "educators" as const, value: "500+", label: "Educators" },
];

function Masthead() {
  const [shot, setShot] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setShot((current) => (current + 1) % headerBuildings.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[158px] overflow-hidden bg-gradient-to-r from-[#2A041F] via-[#55143F] to-[#2A041F]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_46%_50%,rgba(140,45,95,0.34),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[320px]">
        <div className="absolute inset-0" style={{ clipPath: "path('M90 0 C 46 46 28 103 64 158 L 320 158 L 320 0 Z')" }}>
          {headerBuildings.map((building, index) => (
            <Image
              key={building.src}
              src={building.src}
              alt={index === shot ? building.alt : ""}
              fill
              priority={index === 0}
              sizes="320px"
              className={`object-cover object-center transition-opacity duration-700 ${index === shot ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          <div className="absolute inset-y-0 left-0 w-[30%] bg-gradient-to-r from-[#2A041F] to-transparent" />
        </div>
        <svg viewBox="0 0 320 158" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path d="M90 0C46 46 28 103 64 158" fill="none" stroke="#E5BD65" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <svg viewBox="0 0 640 46" className="pointer-events-none absolute bottom-0 right-0 z-[6] h-[26px] w-[34%]" aria-hidden="true">
        <defs>
          <linearGradient id="base-arc" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#E5BD65" stopOpacity="0" />
            <stop offset="35%" stopColor="#C4963A" stopOpacity="0.45" />
            <stop offset="70%" stopColor="#E5BD65" />
            <stop offset="100%" stopColor="#F8E7B0" />
          </linearGradient>
        </defs>
        <path d="M0 40C190 40 330 34 450 20C540 8 600 2 640 0L640 46L0 46Z" fill="url(#base-arc)" />
      </svg>
      <div className="relative z-10 flex h-full items-center justify-center pr-[300px]">
        <Link href="/" className="shrink-0">
          <Logo decorative className="h-[138px] w-[138px] rounded-full object-cover" />
        </Link>
        <svg viewBox="0 0 8 160" className="mx-2.5 h-[118px] w-[8px] shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="spine-gold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F8E7B0" />
              <stop offset="50%" stopColor="#E5BD65" />
              <stop offset="100%" stopColor="#A97828" />
            </linearGradient>
          </defs>
          <path d="M4 1Q7.2 80 4 159Q0.8 80 4 1Z" fill="url(#spine-gold)" />
        </svg>
        <div className="flex items-center gap-4 xl:gap-7">
          <Link href="/" className="flex flex-col items-center text-center">
            <span className="relative block whitespace-nowrap font-display text-[30px] font-bold leading-[0.8] tracking-[0.03em] xl:text-[52px] 2xl:text-[68px]">
              <span className="absolute left-0 top-[2px] text-[#6A3A12]" aria-hidden="true">
                SAUJIYANS
              </span>
              <span className="relative bg-gradient-to-b from-[#FFF8DC] via-[#F0D48A] to-[#A97828] bg-clip-text text-transparent">
                SAUJIYANS
              </span>
            </span>
            <span className="mt-1 flex items-center justify-center gap-3 whitespace-nowrap font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E5BD65] xl:text-[14px] 2xl:text-[16px]">
              <span className="h-px w-8 bg-[#E5BD65] xl:w-14 2xl:w-16" />
              Group of Institutions
              <span className="h-px w-8 bg-[#E5BD65] xl:w-14 2xl:w-16" />
            </span>
            <span className="mt-1.5 inline-flex h-6 min-w-[16rem] items-center justify-center bg-gradient-to-b from-[#F8E3A4] to-[#C4963A] px-5 font-display text-[10px] font-bold uppercase tracking-[0.12em] text-[#2A041F] xl:h-7 xl:min-w-[22rem] xl:text-[12px] 2xl:min-w-[28rem] 2xl:text-[13px] [clip-path:polygon(12px_0,calc(100%-12px)_0,100%_50%,calc(100%-12px)_100%,12px_100%,0_50%)]">
              A legacy of quality education, since 1995
            </span>
          </Link>
          <div className="flex shrink-0 items-center rounded-2xl border border-[#E5BD65] bg-[#1A0616]/45 px-2 py-1.5 text-[#E5BD65] xl:px-3 xl:py-2">
            {bannerStats.map((stat) => (
              <div key={stat.value} className="flex w-[56px] flex-col items-center text-center xl:w-[72px] 2xl:w-[80px]">
                <StatIcon kind={stat.kind} />
                <span className="mt-1 font-display text-[14px] font-bold leading-none xl:text-[18px] 2xl:text-[20px]">{stat.value}</span>
                <span className="mt-1 max-w-[76px] font-condensed text-[10px] font-medium leading-tight text-[#F3DC96] xl:text-[11px]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function itemClass(active: boolean) {
  return `inline-flex items-center gap-1.5 whitespace-nowrap px-1.5 py-1.5 font-condensed text-[13px] font-bold uppercase tracking-[0.02em] text-white xl:px-2 xl:text-[14px] 2xl:text-[15px] ${
    active ? "rounded-xl bg-[#D4AF37] px-3 text-[#30002F]" : ""
  }`;
}

function isActive(pathname: string, href: string) {
  if (href === "/#home" || href === "/") return pathname === "/";
  const path = href.split("#")[0];
  if (!path || path === "/") return false;
  return pathname === path || pathname.startsWith(`${path}/`);
}

function MenuLink({
  href,
  className,
  children,
  onClick,
  current,
}: {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  current?: boolean;
}) {
  if (href.includes("#")) {
    return (
      <a
        href={href}
        className={className}
        aria-current={current ? "page" : undefined}
        onClick={(event) => {
          const id = href.split("#")[1];
          const target = id ? document.getElementById(id) : null;
          if (target && window.location.pathname === "/") {
            event.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
            window.history.pushState(null, "", href);
          }
          onClick?.();
        }}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} onClick={onClick} aria-current={current ? "page" : undefined}>
      {children}
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [deskOpen, setDeskOpen] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
    setOpenSection(null);
    setDeskOpen(null);
  }, [pathname]);

  useEffect(() => {
    const apply = () => {
      const brand = brandRef.current?.offsetHeight ?? 0;
      const bar = barRef.current?.offsetHeight ?? 0;
      const phone = headerRef.current?.querySelector("[data-mobile-bar]")?.getBoundingClientRect().height ?? 0;
      const hide = open ? 0 : Math.min(window.scrollY, brand);
      if (frameRef.current) frameRef.current.style.transform = `translateY(-${hide}px)`;
      if (headerRef.current) headerRef.current.style.height = `${phone + brand + bar - hide}px`;
      setScrolled(window.scrollY > 8);
    };
    apply();
    window.addEventListener("scroll", apply, { passive: true });
    window.addEventListener("resize", apply);
    return () => {
      window.removeEventListener("scroll", apply);
      window.removeEventListener("resize", apply);
    };
  }, [open, scrolled]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-[80] bg-[#FFF5E3] max-lg:overflow-hidden ${
        scrolled ? "shadow-[0_10px_28px_rgba(48,0,47,0.16)]" : ""
      }`}
    >
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <div data-mobile-bar className={`relative z-10 flex items-center bg-[#30002F] px-2 lg:hidden ${scrolled ? "h-20 gap-1.5" : "h-[100px] gap-2"}`}>
        <Link href="/" className="flex min-w-0 flex-1 items-center gap-1.5">
          <Logo decorative className={`shrink-0 rounded-full object-cover ${scrolled ? "h-14 w-14" : "h-[78px] w-[78px]"}`} />
          <span className="flex min-w-0 flex-1 flex-col justify-center text-center text-[#E5BD65]">
            <span className={`block whitespace-nowrap bg-gradient-to-b from-[#FFF8DC] via-[#F0D48A] to-[#A97828] bg-clip-text text-center font-display font-bold leading-none tracking-[0.02em] text-transparent ${scrolled ? "text-[length:min(1.9rem,calc((100vw-7.6rem)/6.2))]" : "text-[length:min(2.7rem,calc((100vw-8.7rem)/6.05))]"}`}>
              SAUJIYANS
            </span>
            <span className={`flex w-full items-center justify-center gap-1.5 font-semibold uppercase leading-none text-[#E5BD65] ${scrolled ? "mt-1 text-[length:min(0.82rem,calc((100vw-7.6rem)/17))] tracking-[0.04em]" : "mt-1.5 text-[length:min(0.98rem,calc((100vw-8.7rem)/15.5))] tracking-[0.05em]"}`}>
              <span className="h-px min-w-2 flex-1 bg-[#E5BD65]" aria-hidden="true" />
              <span className="shrink-0 whitespace-nowrap">Group of Institutions</span>
              <span className="h-px min-w-2 flex-1 bg-[#E5BD65]" aria-hidden="true" />
            </span>
          </span>
        </Link>
        <button
          type="button"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#D4AF37] text-[#30002F]"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      <div ref={frameRef} className="will-change-transform">
      <div ref={brandRef}>
        <div className="hidden lg:block">
          <Masthead />
        </div>
        <OfferStrip onNavigate={() => setOpen(false)} />
      </div>
      <div ref={barRef}>
      <div className="hidden lg:block">
        <div className="flex h-[68px] items-center bg-[#FFF5E3] px-3">
          <nav aria-label="Header menu" className="flex h-[58px] w-full items-center justify-evenly rounded-[20px] border border-[#D4AF37] bg-[#30002F] px-2 shadow-[0_6px_14px_rgba(48,0,47,0.22)]">
            {deskNav.map((item, index) => {
              const active = isActive(pathname, item.href);
              const caret = Boolean(item.links);
              const alignEnd = index >= deskNav.length - 2;
              const shown = deskOpen === item.label;
              return (
                <div
                  key={item.label}
                  className="relative flex shrink-0 items-center"
                  onMouseEnter={() => setDeskOpen(item.links ? item.label : null)}
                  onMouseLeave={() => setDeskOpen(null)}
                >
                  {index > 0 ? <span className="mr-1.5 h-4 w-px shrink-0 bg-[#D4AF37] xl:mr-3 xl:h-5" aria-hidden="true" /> : null}
                  <MenuLink href={item.href} current={active} onClick={() => setDeskOpen(null)} className={itemClass(active)}>
                    <NavIcon name={item.label} />
                    {item.label}
                    {caret ? (
                      <svg viewBox="0 0 12 12" className={`h-2.5 w-2.5 transition-transform ${active ? "text-[#30002F]" : "text-[#D4AF37]"} ${shown ? "rotate-180" : ""}`} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
                        <path d="M2 4.5 6 8l4-3.5" strokeLinecap="round" />
                      </svg>
                    ) : null}
                  </MenuLink>
                  {item.links ? (
                    <div className={`absolute top-full z-50 w-80 pt-3 transition duration-150 ${alignEnd ? "right-0" : "left-1/2 -translate-x-1/2"} ${shown ? "visible opacity-100" : "invisible pointer-events-none opacity-0"}`}>
                      <div className="overflow-hidden rounded-2xl border border-[#E8D7A8] bg-white shadow-[0_20px_44px_rgba(48,0,47,0.18)]">
                        <div className="h-1 bg-[#D4AF37]" />
                        <p className="px-4 pb-1 pt-3 font-condensed text-xs font-bold uppercase tracking-[0.14em] text-[#A97828]">
                          {item.label}
                        </p>
                        <ul className="space-y-1 p-2">
                          {item.links.map((link) => {
                            const current = pathname === link.href.split("#")[0];
                            return (
                              <li key={link.label}>
                                <MenuLink
                                  href={link.href}
                                  current={current}
                                  onClick={() => setDeskOpen(null)}
                                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-semibold leading-5 transition ${
                                    current ? "bg-[#30002F] text-[#F8E3A4]" : "text-[#2A1224] hover:bg-[#30002F] hover:text-white"
                                  }`}
                                >
                                  <span aria-hidden="true" className={`h-1.5 w-1.5 shrink-0 rounded-full ${current ? "bg-[#D4AF37]" : "bg-[#A97828]"}`} />
                                  {link.label}
                                </MenuLink>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>
        </div>
      </div>
      </div>
      </div>

      {open ? (
        <div id="mobile-menu" className={`fixed inset-x-0 bottom-0 z-[70] overflow-y-auto bg-[#1A0614] px-3 py-3 lg:hidden ${scrolled ? "top-20" : "top-[100px]"}`}>
          <nav aria-label="Header menu" className="flex flex-col gap-2">
            {deskNav.map((item) =>
              item.links ? (
                <div key={item.label} className="overflow-hidden rounded-2xl border border-[#D4AF37]/45 bg-white/5">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-3 px-3 py-3.5 text-left text-base font-semibold text-white"
                    aria-expanded={openSection === item.label}
                    onClick={() => setOpenSection((value) => (value === item.label ? null : item.label))}
                  >
                    <span className="inline-flex items-center gap-2">
                      <NavIcon name={item.label} />
                      {item.label}
                    </span>
                    <svg viewBox="0 0 12 12" className={`h-3.5 w-3.5 shrink-0 text-[#D4AF37] transition-transform ${openSection === item.label ? "rotate-180" : ""}`} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M2 4.5 6 8l4-3.5" strokeLinecap="round" />
                    </svg>
                  </button>
                  {openSection === item.label ? (
                    <div className="space-y-1 px-2 pb-2">
                      {item.links.map((child) => {
                        const current = pathname === child.href.split("#")[0];
                        return (
                          <MenuLink
                            key={child.label}
                            href={child.href}
                            current={current}
                            onClick={() => {
                              setOpen(false);
                              setOpenSection(null);
                            }}
                            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-base font-medium leading-6 ${
                              current ? "bg-[#D4AF37] text-[#30002F]" : "bg-white/10 text-[#F8E7C8]"
                            }`}
                          >
                            <span aria-hidden="true" className={`h-1.5 w-1.5 shrink-0 rounded-full ${current ? "bg-[#30002F]" : "bg-[#D4AF37]"}`} />
                            {child.label}
                          </MenuLink>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              ) : (
                <MenuLink
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    setOpen(false);
                    setOpenSection(null);
                  }}
                  className={`inline-flex items-center gap-2 rounded-2xl px-4 py-3.5 text-base font-semibold ${
                    isActive(pathname, item.href) ? "bg-[#D4AF37] text-[#30002F]" : "border border-[#D4AF37]/45 text-white"
                  }`}
                >
                  <NavIcon name={item.label} />
                  {item.label}
                </MenuLink>
              ),
            )}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
