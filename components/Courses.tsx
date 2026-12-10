import { SITE, waLink } from "@/lib/site";

const rows = [
  ["Classes I to X", "All subjects", SITE.timing],
  ["Classes XI to XII, Commerce", "All subjects", SITE.timing],
  ["Science group", "BSEK, AKUEB, ZUEB and CAIE", SITE.timing],
  ["General group", "BSEK, AKUEB, ZUEB and CAIE", SITE.timing],
  ["English language course", "Speaking, listening, reading and writing", "Ask for batch timing"],
];

export default function Courses() {
  return (
    <section id="courses" className="sec">
      <div className="container courses">
        <div className="courses__lead">
          <h2>Classes we offer</h2>
          <p>
            From Class I to XII (Commerce) we coach all subjects, with separate Science and General groups for
            board students.
          </p>
          <a className="btn btn--maroon" href={waLink("Assalam o Alaikum! I want admission details.")} target="_blank" rel="noopener noreferrer">
            Ask about admission
          </a>
        </div>

        <table className="tt">
          <caption className="sr">Classes, subjects covered and timing</caption>
          <thead>
            <tr><th scope="col">Class or group</th><th scope="col">Covers</th><th scope="col">Timing</th></tr>
          </thead>
          <tbody>
            {rows.map(([a, b, c]) => (
              <tr key={a}>
                <th scope="row">{a}</th>
                <td data-label="Covers">{b}</td>
                <td data-label="Timing">{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
