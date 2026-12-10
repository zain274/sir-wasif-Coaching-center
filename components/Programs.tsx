import Image from "next/image";
import { waLink } from "@/lib/site";

const programs = [
  {
    img: "/gallery/g06.jpg",
    alt: "English Language Course poster with books and Big Ben",
    title: "English language course",
    text: "Speaking, listening, reading and writing practice for children aged 7 to 12 and for adults. Classes run at the center and online, taught by Ms. Wajiha Hussain, a B.Ed qualified teacher with 10 years of experience.",
    msg: "Assalam o Alaikum! I want details about the English language course.",
    cta: "Ask about the English course",
  },
  {
    img: "/gallery/g15.jpg",
    alt: "Kids summer camp collage",
    title: "Kids summer camp",
    text: "A seasonal camp with painting, clay art, play dough, collage, rhymes, music, games and mental maths. Dates change every year, so message us to hear about the next one.",
    msg: "Assalam o Alaikum! Please share details of the next kids summer camp.",
    cta: "Ask about the next camp",
  },
];

export default function Programs() {
  return (
    <section id="programs" className="sec">
      <div className="container">
        <h2>English course and summer camp</h2>
        <ul className="prog">
          {programs.map((p) => (
            <li key={p.title} className="prog__row">
              <Image src={p.img} alt={p.alt} width={206} height={206} className="prog__img" />
              <div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <a className="btn btn--line" href={waLink(p.msg)} target="_blank" rel="noopener noreferrer">{p.cta}</a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
