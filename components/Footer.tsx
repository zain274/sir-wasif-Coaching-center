import { Phone, MapPin, Clock } from "lucide-react";
import { SITE } from "@/lib/site";
import { Facebook, Instagram } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="container footer__in">
          <span className="footer__line" aria-hidden />
          <p className="footer__quote">“Your success is our mission”</p>
          <span className="footer__line" aria-hidden />
          <a href={`tel:${SITE.tel}`} className="footer__phone"><Phone size={26} fill="currentColor" aria-hidden /> {SITE.phone}</a>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container fcols">
          <div>
            <p className="footer__brand">SIR WASIF</p>
            <p className="footer__sub">TUITION CENTER</p>
            <p className="footer__muted">Develop the educational, social &amp; ethical skills of students.</p>
            <div className="footer__social">
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook page"><Facebook size={20} /></a>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram page"><Instagram size={20} /></a>
            </div>
          </div>
          <div>
            <h4>Pages</h4>
            <ul>
              {[["Home", "#home"], ["About us", "#about"], ["Courses", "#courses"], ["Programs", "#programs"], ["Gallery", "#gallery"], ["Contact", "#contact"]].map(([l, h]) => (
                <li key={h}><a href={h}>{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Visit</h4>
            <p className="footer__row"><MapPin size={16} aria-hidden /> {SITE.address}</p>
            <p className="footer__row"><Clock size={16} aria-hidden /> {SITE.timing}</p>
            <p className="footer__row"><Phone size={16} aria-hidden /> <a href={`tel:${SITE.tel}`}>{SITE.phone}</a></p>
          </div>
        </div>
        <p className="footer__copy container">© {new Date().getFullYear()} Sir Wasif Tuition Center. All rights reserved.</p>
      </div>
    </footer>
  );
}
