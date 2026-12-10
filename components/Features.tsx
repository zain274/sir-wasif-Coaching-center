const facts = [
  ["Classes I to XII", "Commerce for XI and XII, plus Science and General groups."],
  ["Four boards", "BSEK, AKUEB, ZUEB and CAIE."],
  ["Small batches", "Each student gets personal attention."],
  ["Guidance", "Academic and career counseling."],
];

export default function Features() {
  return (
    <section className="facts" aria-label="At a glance">
      <ul className="container facts__in">
        {facts.map(([t, d]) => (
          <li key={t}>
            <h3>{t}</h3>
            <p>{d}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
