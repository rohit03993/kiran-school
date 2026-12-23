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
    <div className="mx-auto max-w-5xl">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-maroon/55">Choose one part</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-maroon">{title}</h1>
      <p className="mt-2 max-w-2xl text-ink/70">{intro}</p>
      <ol className="mt-6 grid gap-3 sm:grid-cols-2">
        {items.map((item, index) => (
          <li key={item.href}>
            <Link href={item.href} className="flex h-full items-start gap-4 rounded-[28px] bg-white p-5 shadow-card ring-1 ring-black/5 hover:ring-[#E5BD65]">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-[#30002F] text-sm font-bold text-[#E5BD65]">
                {index + 1}
              </span>
              <span className="min-w-0">
                <span className="block text-lg font-semibold text-maroon">{item.title}</span>
                <span className="mt-1 block text-sm leading-6 text-ink/60">{item.note}</span>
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
      <div className="mt-6 rounded-[28px] bg-white p-5 shadow-card ring-1 ring-black/5 sm:p-8">{children}</div>
    </div>
  );
}
