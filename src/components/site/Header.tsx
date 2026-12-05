import { useEffect, useState, type ReactNode, type MouseEventHandler } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Menu } from "lucide-react";
import { site, type NavLink } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

function NavA({ l, className, children, onClick }: { l: NavLink; className?: string; children?: ReactNode; onClick?: MouseEventHandler<HTMLAnchorElement> }) {
  return (
    <Link to={l.to} {...(l.hash ? { hash: l.hash } : {})} className={className} onClick={onClick}>
      {children ?? l.label}
    </Link>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 px-3 transition-[padding] duration-500", scrolled ? "pt-2" : "pt-4")}>
      <div className={cn("glass mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-full border border-border px-3 transition-[background-color,border-color,box-shadow,padding] duration-500 sm:flex sm:justify-between sm:gap-4 sm:px-5", scrolled ? "py-2 shadow-elevated" : "py-2.5 shadow-soft")}>
        <Link to="/" className="group flex min-w-0 items-center" aria-label="FairResolve.org home"><img src="/fairresolve-logo.png" alt="FairResolve.org" className="h-10 w-auto max-w-[168px] object-contain transition-transform duration-300 group-hover:scale-[1.02]" width="240" height="78" fetchPriority="high" /></Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 text-sm">
            {site.nav.map((n) => (
              <li key={n.label}>
                {"items" in n ? (
                  <DropdownMenu modal={false}>
                    <DropdownMenuTrigger className="group inline-flex items-center gap-1 rounded-full px-3 py-2 text-muted-foreground outline-hidden transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring data-[state=open]:bg-secondary data-[state=open]:text-foreground">
                      {n.label}<ChevronDown className="size-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180" aria-hidden />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" sideOffset={10} className="w-[22rem] overflow-hidden rounded-3xl glass p-0 shadow-elevated">
                      <p className="border-b px-5 py-3 text-xs text-muted-foreground">{n.intro}</p>
                      <div className="p-2">
                        {n.items.map((i) => {
                          const Icon = i.icon;
                          return (
                            <DropdownMenuItem key={i.label} asChild className="group/item cursor-pointer gap-3 rounded-2xl p-3 focus:bg-secondary">
                              <NavA l={i} className="flex items-start">
                                {Icon && (
                                  <span className="grid size-9 shrink-0 place-items-center rounded-xl border bg-background text-ring transition-colors group-focus/item:border-ring">
                                    <Icon className="size-4" aria-hidden />
                                  </span>
                                )}
                                <span className="min-w-0">
                                  <span className="block font-medium text-foreground">{i.label}</span>
                                  {i.desc && <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">{i.desc}</span>}
                                </span>
                              </NavA>
                            </DropdownMenuItem>
                          );
                        })}
                      </div>
                      <DropdownMenuItem asChild className="cursor-pointer rounded-none border-t bg-secondary px-5 py-3 text-sm font-medium focus:bg-secondary">
                        <NavA l={n.footer} className="flex items-center justify-between">
                          {n.footer.label}<ArrowRight className="size-4 text-ring" aria-hidden />
                        </NavA>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <NavA l={n} className="rounded-md px-3 py-2 text-muted-foreground transition-colors hover:text-foreground" />
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex active:scale-[0.97]">
            <Link to="/" hash="contact">Pilot enquiry</Link>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="size-11 lg:hidden" aria-label="Open menu"><Menu /></Button>
            </SheetTrigger>
            <SheetContent className="w-full max-w-sm overflow-y-auto px-5 pt-8 pb-6">
              <SheetTitle className="pr-10">{site.name}</SheetTitle>
              <nav aria-label="Mobile" className="mt-6 flex min-w-0 flex-col gap-5 pb-8">
                {site.nav.map((n) => (
                  <div key={n.label}>
                    {"items" in n ? (
                      <>
                        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{n.label}</p>
                        <ul className="mt-2">
                          {n.items.map((i) => <li key={i.label}><SheetClose asChild><NavA l={i} className="flex min-h-11 items-center rounded-lg px-2 py-2 text-base hover:bg-secondary" /></SheetClose></li>)}
                        </ul>
                      </>
                    ) : (
                      <SheetClose asChild><NavA l={n} className="flex min-h-11 items-center px-2 text-base" /></SheetClose>
                    )}
                  </div>
                ))}
                <Button asChild size="lg"><SheetClose asChild><Link to="/" hash="contact">Pilot enquiry</Link></SheetClose></Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

