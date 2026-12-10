const steps = [
  "Call or message us on WhatsApp with your child’s class.",
  "Visit the center at SB-16, Block “M” and meet the teachers.",
  "Join the batch for your class and start the same week.",
];

export default function About() {
  return (
    <section id="about" className="sec sec--wash">
      <div className="container about">
        <div>
          <h2>About the center</h2>
          <p>
            Sir Wasif Tuition Center is in North Nazimabad, Karachi. We teach students from Class I to X, and
            Commerce in XI and XII, with Science and General groups for BSEK, AKUEB, ZUEB and CAIE.
          </p>
          <p>
            We keep batches small so teachers can see where each student is stuck. Alongside the syllabus we work on
            discipline, manners and planning for what comes after school.
          </p>
        </div>
        <div>
          <h3 className="about__h">How to join</h3>
          <ol className="steps">
            {steps.map((s) => <li key={s}>{s}</li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}
