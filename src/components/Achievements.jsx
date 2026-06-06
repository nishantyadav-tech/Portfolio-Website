// ============================================================
//  Achievements.jsx  –  Awards, research & competitive wins
// ============================================================
import { achievements } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";

export default function Achievements() {
  const ref = useReveal();

  return (
    <section id="achievements">
      <div className="section-label">Recognition</div>
      <h2 className="section-title">Achievements &amp; Research</h2>

      <div className="achievements-grid" ref={ref}>
        {achievements.map(({ icon, title, detail, badge, badgeType }, i) => (
          <div className="achievement-card reveal" key={i}>
            <span className="achievement-icon">{icon}</span>
            <div className="achievement-title">{title}</div>
            <p className="achievement-detail">{detail}</p>
            <span className={`achievement-badge ${badgeType}`}>{badge}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
