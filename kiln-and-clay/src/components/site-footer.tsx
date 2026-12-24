import { Link } from "@tanstack/react-router";

import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-forest text-forest-foreground">
      <div className="container-site grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl">
            Kiln <span className="italic text-clay">&amp;</span> Clay
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-forest-muted">
            A small studio making stoneware by hand and teaching anyone who wants to get their
            hands muddy.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-clay">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/" className="hover:underline">Home</Link></li>
            <li><Link to="/about" className="hover:underline">About</Link></li>
            <li><Link to="/services" className="hover:underline">Services</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-clay">Studio hours</p>
          <ul className="mt-4 space-y-2 text-sm">
            {site.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4">
                <span className="text-forest-muted">{h.days}</span>
                <span>{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-forest-foreground/15">
        <p className="container-site py-5 text-xs text-forest-muted">
          © {site.name}, {site.city}. Made by hand.
        </p>
      </div>
    </footer>
  );
}
