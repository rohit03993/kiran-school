import Link from "next/link";
import { brand as defaultBrand } from "@/lib/data";
import { Logo } from "./ui";

const explore = [
  { label: "About", href: "/#about" },
  { label: "Academics", href: "/#academics" },
  { label: "Leadership", href: "/#leadership" },
  { label: "Admissions", href: "/#admissions" },
  { label: "News", href: "/#news" },
];

const schools = [
  { label: "CBSE, Mainpuri", href: "/schools/cbse-mainpuri" },
  { label: "ICSE, Mainpuri", href: "/schools/icse-mainpuri" },
  { label: "UP Board, Mainpuri", href: "/schools/adarsh-rashtriya-aavasiya-vidyalay" },
  { label: "CBSE, Agra", href: "/schools/cbse-agra" },
];

type FooterLinkItem = { label: string; href: string };

function FooterLink({ href, children }: { href: string; children: string }) {
  const className = "text-[15px] leading-7 text-white/88 hover:text-[#E5BD65]";
  if (href.includes("#")) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="font-condensed text-[13px] font-bold uppercase tracking-[0.16em] text-[#E5BD65]">{title}</h2>
      <ul className="mt-2 space-y-0.5">
        {links.map((link) => (
          <li key={link.href}>
            <FooterLink href={link.href}>{link.label}</FooterLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

function phones(value: string) {
  return value
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
}

export function Footer({
  brand = defaultBrand,
  exploreLinks = explore,
  schoolLinks = schools,
  logo = "/logo.png",
  facebook = "",
  instagram = "",
  youtube = "",
}: {
  brand?: typeof defaultBrand;
  exploreLinks?: FooterLinkItem[];
  schoolLinks?: FooterLinkItem[];
  logo?: string;
  facebook?: string;
  instagram?: string;
  youtube?: string;
}) {
  const year = new Date().getFullYear();
  const numbers = phones(brand.phone);

  return (
    <footer id="contact" className="relative z-40 scroll-mt-24 bg-[#2A041F] text-white">
      <div className="h-1 bg-gradient-to-r from-[#8C6418] via-[#E5BD65] to-[#8C6418]" />
      <div className="mx-auto max-w-[1100px] px-4 py-7 sm:px-8 lg:grid lg:grid-cols-[1.2fr_0.7fr_0.9fr] lg:gap-8 lg:py-12">
        <div>
          <div className="flex items-center gap-3">
            <Logo src={logo} className="h-14 w-14 rounded-full object-contain ring-2 ring-[#E5BD65]" />
            <div className="min-w-0">
              <p className="font-display text-[1.35rem] font-bold leading-none tracking-[0.05em] text-[#E5BD65]">SAUJIYANS</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F6E7C1]">Group of Institutions</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-white/75">{brand.legal}</p>

          <div className="mt-5 grid gap-2.5">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3">
              <p className="font-condensed text-[12px] font-bold uppercase tracking-[0.14em] text-[#E5BD65]">Address</p>
              <p className="mt-1 text-sm leading-6 text-white/90">{brand.address}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3">
              <p className="font-condensed text-[12px] font-bold uppercase tracking-[0.14em] text-[#E5BD65]">Phone</p>
              <div className="mt-2 flex flex-col gap-2">
                {numbers.map((number) => (
                  <a
                    key={number}
                    href={`tel:${number.replace(/[^\d+]/g, "")}`}
                    className="rounded-full border border-[#E5BD65]/50 px-3 py-2 text-sm font-semibold text-white hover:text-[#E5BD65]"
                  >
                    {number}
                  </a>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3">
              <p className="font-condensed text-[12px] font-bold uppercase tracking-[0.14em] text-[#E5BD65]">Email</p>
              <a className="mt-1 block break-all text-sm leading-6 text-white/90 hover:text-[#E5BD65]" href={`mailto:${brand.email}`}>
                {brand.email}
              </a>
            </div>
          </div>
          {[facebook, instagram, youtube].some((link) => link.trim()) ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {facebook.trim() ? (
                <a href={facebook} target="_blank" rel="noreferrer" className="rounded-full border border-[#E5BD65]/50 px-3 py-2 text-sm font-semibold text-white">
                  Facebook
                </a>
              ) : null}
              {instagram.trim() ? (
                <a href={instagram} target="_blank" rel="noreferrer" className="rounded-full border border-[#E5BD65]/50 px-3 py-2 text-sm font-semibold text-white">
                  Instagram
                </a>
              ) : null}
              {youtube.trim() ? (
                <a href={youtube} target="_blank" rel="noreferrer" className="rounded-full border border-[#E5BD65]/50 px-3 py-2 text-sm font-semibold text-white">
                  YouTube
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
        <div className="mt-7 grid grid-cols-2 gap-5 lg:contents">
          <Column title="Explore" links={exploreLinks} />
          <Column title="Schools" links={schoolLinks} />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1100px] flex-col gap-4 px-4 py-5 sm:px-8">
          <div>
            <p className="font-condensed text-[12px] font-bold uppercase tracking-[0.16em] text-[#E5BD65]">Managed & Operated By</p>
            <p className="mt-1 text-sm font-semibold uppercase tracking-[0.04em] text-white sm:text-base">
              SMT. Susheela Yadav and Kitabi Devi Charitable Trust
            </p>
          </div>
          <div className="flex flex-col gap-3 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
            <p>© {year} {brand.legal}</p>
            <div className="flex gap-5">
              <Link href="/privacy" className="font-semibold text-[#E5BD65] hover:text-white">
                Privacy policy
              </Link>
              <Link href="/disclaimer" className="hover:text-[#E5BD65]">
                Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
