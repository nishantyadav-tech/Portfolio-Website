// ============================================================
//  Projects.jsx  –  Featured projects list
// ============================================================
import { projects } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";

export default function Projects() {
  const ref = useReveal();

  return (
    <section id="projects">
      <div className="section-label">What I've Built</div>
      <h2 className="section-title">Featured Projects</h2>

      <div className="projects-list" ref={ref}>
        {projects.map(({ num, title, description, bullets, stack }) => (
          <div className="project-card reveal" key={num}>
            {/* Main content */}
            <div>
              <div className="project-num">// PROJECT {num}</div>
              <h3 className="project-title">{title}</h3>
              <p className="project-desc">{description}</p>

              <ul className="project-bullets">
                {bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>

              <div className="project-stack">
                {stack.map((s) => (
                  <span className="stack-tag" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Large decorative number */}
            <div className="project-idx">{num}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
