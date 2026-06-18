import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Phone } from "lucide-react";
import logo from "@/assets/slglogo.jpeg.asset.json";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/why-us", label: "Why Us" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-xl">
      <div className="container-px mx-auto flex h-16 max-w-7xl items-center justify-between gap-4">
        <Link to="/" className="flex min-w-0 items-center gap-2" onClick={() => setOpen(false)}>
          <img
            src={logo.url}
            alt="SGL Enterprise"
            className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-border"
          />
          <div className="min-w-0 leading-tight">
            <div className="truncate text-sm font-bold text-navy">SGL Enterprise</div>
            <div className="truncate text-[10px] uppercase tracking-widest text-muted-foreground">
              Solar Solution Odisha
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              activeProps={{ className: "text-navy bg-primary/20" }}
              inactiveProps={{ className: "text-muted-foreground hover:text-navy hover:bg-muted" }}
              className="rounded-md px-3 py-2 text-sm font-medium transition-colors"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="tel:+918908596892"
            className="hidden items-center gap-2 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-navy-foreground transition hover:bg-navy/90 md:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" /> Call Now
          </a>
          <Link
            to="/contact"
            className="hidden rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition hover:brightness-95 md:inline-flex"
          >
            Free Quote
          </Link>
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-navy lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <div className="container-px mx-auto flex max-w-7xl flex-col gap-1 py-3">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: n.to === "/" }}
                activeProps={{ className: "bg-primary/20 text-navy" }}
                inactiveProps={{ className: "text-foreground hover:bg-muted" }}
                className="rounded-md px-3 py-2.5 text-sm font-medium"
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-primary px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground"
            >
              Request Free Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
