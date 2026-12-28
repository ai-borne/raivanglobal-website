import { verify as c } from "../extended";
import { Reveal } from "./UI";

/** Presence on the left, performance on the right. */
export default function Verify() {
  return (
    <section id="verify" className="verify" aria-labelledby="verify-heading">
      <Reveal className="shell">
        <h2 id="verify-heading">{c.title}</h2>
      </Reveal>
      <div className="shell">
        <table className="proof">
          <thead>
            <tr>
              {c.heads.map((h) => (
                <th key={h} scope="col">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {c.rows.map(([seen, tested]) => (
              <tr key={seen}>
                <td>{seen}</td>
                <td>{tested}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="proof-how">{c.how}</p>
      </div>
    </section>
  );
}
