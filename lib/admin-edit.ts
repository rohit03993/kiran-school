export function adminEditHref(href: string) {
  if (href.startsWith("/info/")) {
    const slug = href.slice("/info/".length).split(/[?#]/)[0];
    return slug ? `/admin/pages/${slug}` : "";
  }
  if (href === "/schools") return "/admin/schools";
  if (href.startsWith("/schools/")) {
    const slug = href.slice("/schools/".length).split(/[?#]/)[0];
    return slug ? `/admin/schools?school=${encodeURIComponent(slug)}` : "/admin/schools";
  }
  if (href === "/contact") return "/admin/contact";
  if (href === "/careers") return "/admin/jobs";
  if (href === "/leadership") return "/admin/home?part=leaders";
  if (href === "/insights") return "/admin/home?part=news";
  return "";
}
