import Link from "next/link";

export function ChoiceList({
  title,
  intro,
  items,
}: {
  title: string;
  intro: string;
  items: { href: string; title: string; note: string }[];
}) {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-bold tracking-tight text-maroon">{title}</h1>
      <p className="mt-2 max-w-2xl text-ink/70">{intro}</p>
      <ol className="mt-6 overflow-hidden rounded-[28px] bg-white shadow-card">
        {items.map((item, index) => (
          <li key={item.href} className="border-t border-black/5 first:border-t-0">
            <Link href={item.href} className="flex items-center gap-4 px-4 py-4 hover:bg-[#FFF8EA] sm:px-6">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#FFF6DE] text-sm font-bold text-maroon">
                {index + 1}
              </span>
              <span className="min-w-0">
                <span className="block text-lg font-semibold text-maroon">{item.title}</span>
                <span className="mt-0.5 block text-sm leading-5 text-ink/60">{item.note}</span>
              </span>
              <span className="ml-auto text-xl leading-none text-maroon/40" aria-hidden>
                ›
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function PartFrame({
  backHref,
  backLabel,
  title,
  note,
  prev,
  next,
  wide = false,
  children,
}: {
  backHref: string;
  backLabel: string;
  title: string;
  note: string;
  prev?: { href: string; title: string };
  next?: { href: string; title: string };
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={`mx-auto ${wide ? "max-w-5xl" : "max-w-3xl"}`}>
      <Link href={backHref} className="text-sm font-semibold text-maroon">
        {backLabel}
      </Link>
      <div className="mt-4 flex items-center justify-between gap-4 text-sm font-semibold text-maroon">
        {prev ? <Link href={prev.href}>← {prev.title}</Link> : <span />}
        {next ? <Link href={next.href}>{next.title} →</Link> : <span />}
      </div>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-maroon">{title}</h1>
      <p className="mt-2 text-ink/70">{note}</p>
      <div className="mt-6 rounded-[28px] bg-white p-5 shadow-card sm:p-8">{children}</div>
    </div>
  );
}
