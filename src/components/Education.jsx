// ============================================================
//  Education.jsx  –  Education, Leadership & Certifications
// ============================================================
import {
  education,
  leadership,
  certifications,
} from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";

export default function Education() {
  const ref = useReveal();

  return (
    <section id="education" ref={ref}>
      {/* ── Education ── */}
      <div className="section-label">Academic Background</div>
      <h2 className="section-title">Education</h2>

      <div className="edu-list">
        {education.map(({ degree, school, year, score, scoreColor }, i) => (
          <div className="edu-card reveal" key={i}>
            <div>
              <div className="edu-degree">{degree}</div>
              <div className="edu-school">{school}</div>
              <div className="edu-year">{year}</div>
            </div>
            <div className={`edu-score ${scoreColor === "green" ? "green" : ""}`}>
              {score}
            </div>
          </div>
        ))}
      </div>

      {/* ── Leadership ── */}
      <div className="leadership-section" id="leadership">
        <div className="section-label">Leadership</div>
        <div className="leadership-card reveal">
          <div className="leadership-icon-wrap">{leadership.icon}</div>
          <div>
            <div className="leadership-role">{leadership.role}</div>
            <div className="leadership-org">{leadership.org}</div>
            <p className="leadership-desc">{leadership.desc}</p>
          </div>
        </div>
      </div>

      {/* ── Certifications ── */}
      <div className="certs-section" id="certifications">
        <div className="section-label">Certifications</div>
        <div className="certs-grid reveal">
          {certifications.map((cert, i) => (
            <span className="cert-tag" key={i}>
              {cert}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
