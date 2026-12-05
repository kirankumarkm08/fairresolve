import { Mail, Phone } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { site, type NavGroup, type NavLink } from "@/config/site";

const footerGroups = site.nav.filter((entry): entry is NavGroup => "items" in entry);
const standaloneLinks = site.nav.filter((entry): entry is NavLink => !("items" in entry));

function FooterLink({ link }: { link: NavLink }) {
  return (
    <Link
      to={link.to}
      {...(link.hash ? { hash: link.hash } : {})}
      className="inline-flex min-h-8 items-center text-sm text-ink-foreground/70 transition-colors hover:text-accent focus-visible:text-accent"
    >
      {link.label}
    </Link>
  );
}

export function Disclaimer() {
  return (
    <aside aria-label="Disclaimer" className="bg-accent text-accent-foreground">
      <p className="mx-auto max-w-6xl px-5 py-3 text-center text-sm font-medium">
        Not legal advice. Participation is voluntary. Both parties keep their legal rights.
      </p>
    </aside>
  );
}

export function Footer() {
  return (
    <footer className="border-t-4 border-accent bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 sm:py-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="inline-flex rounded-xl bg-white p-2 shadow-soft ring-1 ring-white/20">
            <img
              src="/fairresolve-logo.png"
              alt={site.name}
              className="h-10 w-auto max-w-[180px] object-contain"
              width="240"
              height="78"
              loading="lazy"
            />
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-foreground/75">
            {site.tagline}. We help parties talk and settle. We do not decide who is right.
          </p>

          <address className="mt-7 max-w-md space-y-2 border-l-2 border-accent/80 pl-4 text-sm leading-relaxed not-italic text-ink-foreground/70">
            <p className="font-semibold text-ink-foreground">{site.company.legalName}</p>
            <p className="text-xs tracking-wide">CIN: {site.company.cin}</p>
            <p>{site.company.address}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-2">
              <a
                className="inline-flex min-w-0 items-center gap-2 break-all transition-colors hover:text-accent sm:whitespace-nowrap"
                href={`mailto:${site.company.email}`}
              >
                <Mail className="size-4 shrink-0" aria-hidden />
                {site.company.email}
              </a>
              <a
                className="inline-flex items-center gap-2 whitespace-nowrap transition-colors hover:text-accent"
                href={`tel:${site.company.phone.replace(/\s+/g, "")}`}
              >
                <Phone className="size-4 shrink-0" aria-hidden />
                {site.company.phone}
              </a>
            </div>
          </address>
        </div>

        <nav aria-label="Footer" className="lg:col-span-7">
          <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {footerGroups.map((group) => (
              <div key={group.label}>
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-foreground/50">
                  {group.label}
                </h2>
                <ul className="mt-3 space-y-1">
                  {group.items.map((link) => (
                    <li key={link.label}><FooterLink link={link} /></li>
                  ))}
                </ul>
              </div>
            ))}
            {standaloneLinks.length > 0 && (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-foreground/50">
                  More
                </h2>
                <ul className="mt-3 space-y-1">
                  {standaloneLinks.map((link) => (
                    <li key={link.label}><FooterLink link={link} /></li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </nav>
      </div>

      <div className="border-t border-ink-foreground/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-ink-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}.</p>
          <p>Not a law firm, court or regulator-approved body.</p>
        </div>
      </div>
    </footer>
  );
}

