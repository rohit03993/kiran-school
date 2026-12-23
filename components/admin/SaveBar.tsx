export function SaveBar({
  saving,
  status,
  viewHref,
}: {
  saving: boolean;
  status: string;
  viewHref?: string;
}) {
  return (
    <div className="mt-2 flex flex-wrap items-center gap-3 rounded-[24px] bg-[#30002F] px-3 py-3 shadow-card">
      <button
        type="submit"
        className="rounded-full bg-gold px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-maroon disabled:opacity-60"
        disabled={saving}
      >
        {saving ? "Saving…" : "Save"}
      </button>
      {status === "Saved." ? (
        <p className="text-sm font-medium text-white">
          Saved.
          {viewHref ? (
            <>
              {" "}
              <a className="underline" href={viewHref} target="_blank" rel="noreferrer">
                See this on the website
              </a>
            </>
          ) : (
            " Refresh the website to see the change."
          )}
        </p>
      ) : status ? (
        <p className="text-sm font-medium text-white">{status}</p>
      ) : (
        <p className="text-sm text-white/70">Nothing is public until you press Save.</p>
      )}
    </div>
  );
}
