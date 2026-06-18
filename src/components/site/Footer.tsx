import { Link } from "@tanstack/react-router";
import { Instagram, MapPin, Phone, Mail } from "lucide-react";
import logo from "@/assets/slglogo.jpeg.asset.json";

export function Footer() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="container-px mx-auto grid max-w-7xl gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={logo.url}
              alt="SGL"
              className="h-12 w-12 rounded-full bg-white object-cover"
            />
            <div>
              <div className="font-bold">SGL Enterprise</div>
              <div className="text-xs uppercase tracking-widest text-navy-foreground/60">
                Estd. 2017
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-navy-foreground/70">
            Powering Odisha with smart solar energy — residential, commercial, industrial and
            agricultural installations.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest text-primary">
            Quick Links
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-navy-foreground/80">
            {[
              ["/about", "About Us"],
              ["/services", "Services"],
              ["/projects", "Projects"],
              ["/why-us", "Why Choose Us"],
              ["/faq", "FAQ"],
              ["/contact", "Contact"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="hover:text-primary">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest text-primary">Services</h4>
          <ul className="mt-4 space-y-2 text-sm text-navy-foreground/80">
            <li>Rooftop Solar Systems</li>
            <li>On-Grid / Off-Grid Solar</li>
            <li>Hybrid Solar Solutions</li>
            <li>Solar Water Pumps</li>
            <li>Solar Street Lights</li>
            <li>Inverters, Batteries & AMC</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest text-primary">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-navy-foreground/80">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                HIG-07, Prachi Enclave Road, Niladri Vihar, Chandrasekharpur, Bhubaneswar, Odisha –
                751021
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" />
              <a href="tel:+918908596892" className="hover:text-primary">
                +91 89085 96892
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary" />
              <a href="mailto:info@sglsolarodisha.com" className="hover:text-primary">
                info@sglsolarodisha.com
              </a>
            </li>
            <li className="flex items-center gap-3 pt-1">
              <a
                href="https://www.instagram.com/sgloperation"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-primary hover:text-primary-foreground"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/subratsahoo01"
                target="_blank"
                rel="noreferrer noopener"
                className="text-xs text-navy-foreground/60 hover:text-primary"
              >
                @subratsahoo01 (MD)
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-px mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 py-5 text-xs text-navy-foreground/60 md:flex-row">
          <p>© {new Date().getFullYear()} SGL Enterprise Solar Solution. All rights reserved.</p>
          <p>Bhubaneswar · Odisha · India</p>
        </div>
      </div>
    </footer>
  );
}
