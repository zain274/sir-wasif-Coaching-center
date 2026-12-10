"use client";

import { useState } from "react";
import { Phone, MapPin, Clock, Menu, X } from "lucide-react";
import { Facebook, Instagram } from "./Icons";
import { SITE } from "@/lib/site";

const nav = [
  { label: "Home", href: "#home" },
  { label: "About us", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Programs", href: "#programs" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="topbar">
        <div className="container topbar__in">
          <div className="topbar__left">
            <a href="tel:+923452377176" className="topbar__item"><Phone size={18} aria-hidden /> 0345-2377176</a>
            <span className="topbar__sep" aria-hidden />
            <span className="topbar__item topbar__addr"><MapPin size={18} aria-hidden /> SB-16, Block “M”, North Nazimabad, Karachi</span>
          </div>
          <div className="topbar__right">
            <span className="topbar__item"><Clock size={18} aria-hidden /> Timing: 2:30 PM to 7 PM</span>
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook page" className="social"><Facebook /></a>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram page" className="social"><Instagram /></a>
          </div>
        </div>
      </div>

      <div className="navbar">
        <div className="container navbar__in">
          <a href="#home" className="logo" aria-label="Sir Wasif Tuition Center home">
            <span className="logo__name">SIR WASIF</span>
            <span className="logo__sub">TUITION CENTER</span>
          </a>

          <nav aria-label="Primary" className={`nav ${open ? "nav--open" : ""}`}>
            <ul>
              {nav.map((n, i) => (
                <li key={n.label}>
                  <a href={n.href} className={i === 0 ? "nav__link nav__link--active" : "nav__link"} onClick={() => setOpen(false)}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#contact" className="btn btn--maroon nav__cta-mobile">Enroll now</a>
          </nav>

          <a href="#contact" className="btn btn--maroon navbar__cta">
            Enroll now
          </a>

          <button
            className="burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>
    </header>
  );
}
