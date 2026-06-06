// ============================================================
//  Skills.jsx  –  Technical skills grouped by category
// ============================================================
import { skillGroups } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";

export default function Skills() {
  const ref = useReveal();

  return (
    <section id="skills">
      <div className="section-label">Technical Arsenal</div>
      <h2 className="section-title">Skills &amp; Technologies</h2>

      <div className="skills-grid" ref={ref}>
        {skillGroups.map(({ icon, title, tags }, i) => (
          <div className="skill-group reveal" key={i}>
            <div className="skill-group-title">
              {icon} {title}
            </div>
            <div className="skill-tags">
              {tags.map((tag) => (
                <span className="skill-tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
