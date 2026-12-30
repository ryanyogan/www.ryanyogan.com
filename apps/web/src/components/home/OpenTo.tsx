import { contactEmail } from "@repo/shared";

/** The classifieds: what I am open to, numbered in a ruled box, and where to write. */
export function OpenTo() {
  return (
    <section aria-labelledby="open-h" className="cls">
      <div>
        <h2 id="open-h" className="sec-h">
          Classifieds &middot; Get in touch
        </h2>
        <p className="stand">Three problems I’d happily spend more time on.</p>
      </div>
      <div className="cls-box">
        <ol>
          <li>
            Coding agents<small>When should an agent stop and ask for help?</small>
          </li>
          <li>
            Evaluations<small>How do we catch a regression before anyone ships it?</small>
          </li>
          <li>
            Memory<small>What should an agent remember after a failed attempt?</small>
          </li>
        </ol>
        <div className="hello">
          <p>Working on one of these? I’d like to hear from you.</p>
          <a className="mail" href={`mailto:${contactEmail}`}>
            <span>{contactEmail}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
