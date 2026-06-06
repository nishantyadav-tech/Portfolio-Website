// ============================================================
//  About.jsx  –  About me section with stats
// ============================================================
import { aboutText, stats } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";

export default function About() {
  const ref = useReveal();

  return (
    <section id="about">
      <div className="section-label">Who I Am</div>

      <div className="about-grid">
        {/* Left: text */}
        <div className="about-text">
          <h2 className="section-title">
            Building the web,
            <br />
            one commit at{" "}
            <em style={{ fontFamily: "'Instrument Serif',serif", color: "var(--accent)" }}>
              a time.
            </em>
          </h2>

          {aboutText.map((para, i) => (
            <p key={i} dangerouslySetInnerHTML={{ __html: para }} />
          ))}
        </div>

        {/* Right: stats */}
        <div className="about-stats" ref={ref}>
          {stats.map(({ num, label }, i) => (
            <div className="stat-card reveal" key={i}>
              <div className="stat-num">{num}</div>
              <div className="stat-label">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
