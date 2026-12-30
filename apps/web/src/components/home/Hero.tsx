import { Link } from "@tanstack/react-router";
import { Lakefront } from "./HomeArt";

const scaleNumbers: { from?: string; value: string; label: string }[] = [
  { from: "8", value: "65+", label: "UI engineers at Procore" },
  { from: "11s", value: "2s", label: "critical page loads at Procore" },
  { value: "900+", label: "EC2 instances replaced at Sonian" },
  { value: "40%+", label: "cost savings from the move to Lambda" },
];

/**
 * The lead story: kicker, headline and deck, then leading and building in two ruled columns.
 * Beside them the lakefront and the numbers, under a heavy rule.
 */
export function Hero() {
  return (
    <section aria-labelledby="home-h" className="lead band">
      <div className="lead-head">
        <div className="kicker">The lead &middot; Chicago</div>
        <h1 id="home-h">I build AI systems.</h1>
        <p className="lede">
          At Chromatic, I build tools for coding agents and test whether they get the job done.
        </p>
      </div>
      <div className="lead-body">
        <div>
          <p className="dropcap">
            A tool can pass every test and still be the wrong tool for the job. I built{" "}
            <Link className="link" to="/projects/$slug" params={{ slug: "switchboard" }}>
              Switchboard
            </Link>{" "}
            so I could replay a failed MCP call and find out what went wrong.
          </p>
          <p>
            With{" "}
            <Link className="link" to="/projects/$slug" params={{ slug: "skillify" }}>
              Skillify
            </Link>
            , I’m working on how teams share what they’ve taught their agents.
          </p>
        </div>
        <div>
          <p>
            I’ve spent more than 20 years writing software. I grew Procore’s UI team from 8 to 65+
            engineers through its IPO and co-founded a startup that automated construction
            purchasing.
          </p>
          <Link to="/work" className="cta">
            <span>My work and experience &rarr;</span>
          </Link>
        </div>
      </div>
      <Lakefront />
      <div className="nums-box">
        <div>
          <div className="nums-h">By the numbers</div>
          <dl className="nums">
            {scaleNumbers.map((item) => (
              <div key={item.label}>
                <dt>
                  {item.from && (
                    <>
                      {item.from} <i aria-hidden="true">&rarr;</i>
                      <span className="sr-only">to</span>{" "}
                    </>
                  )}
                  {item.value}
                </dt>
                <dd>{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
