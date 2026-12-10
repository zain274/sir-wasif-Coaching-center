import Image from "next/image";
import { Clock } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__in">
        <div className="hero__text">
          <p className="hero__vision">
            Our vision is to develop the educational,<br />social and ethical skills in students
          </p>
          <h1 className="hero__title">
            <span className="hero__title-a">SIR WASIF</span>
            <span className="hero__title-b">TUITION CENTER</span>
          </h1>

          <div className="ribbon">
            <p>
              For classes <em>I to X</em> <span className="dots" aria-hidden>………</span> <em>XI to XII</em>
              <small>(Commerce)</small>
            </p>
          </div>

          <p className="hero__groups">Science and General group</p>
          <p className="hero__boards">BSEK, AKUEB, ZUEB and CAIE</p>

          <a href="#contact" className="btn btn--maroon btn--lg">Enroll now</a>
        </div>

        <div className="hero__photo">
          <Image
            src="/graduates.jpg"
            alt="Three smiling graduates in caps and gowns holding diplomas"
            width={580}
            height={405}
            priority
            sizes="(max-width: 900px) 100vw, 45vw"
          />
        </div>

        <aside className="hero__panel" aria-label="Timing">
          <div className="hero__panel-in">
            <p className="hero__timing-h"><Clock size={32} aria-hidden /> Timing</p>
            <p className="hero__timing-pill">2:30 PM to 7 PM</p>
            <p className="hero__join">Join today<br />for a brighter<br />future</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
