"use client";
import { useState } from "react";
import { site } from "@/config/site";
import Logo from "./Logo";
import { FormButton, wrap } from "./ui";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink">
      <div className={`${wrap} flex h-16 items-center justify-between gap-4`}>
        <a href="#top" aria-label={`${site.name} home`}><Logo /></a>
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {site.nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium text-white/85 hover:text-white">{n.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <FormButton url={site.links.participantRegistrationUrl} fallbackHref="#register" className="!px-4 !py-2 !text-sm">
            Register for Free
          </FormButton>
          <button
            type="button" className="rounded-lg border border-white/30 px-3 py-2 text-sm font-medium text-white lg:hidden"
            aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-white/10 bg-ink lg:hidden">
          <ul className={`${wrap} py-3`}>
            {site.nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)} className="block py-3 text-base font-medium text-white/90">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
