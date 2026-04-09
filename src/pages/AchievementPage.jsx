import { timeline } from '../data/siteData';
import useScrollReveal from '../hooks/useScrollReveal';

export default function AchievementPage() {
  useScrollReveal();

  return (
    <section className="page">
      <header className="title-block" data-reveal>
        <h1>Achievements & Milestones</h1>
        <p>
          A chronological showcase of technical excellence, research breakthroughs, and community growth.
        </p>
      </header>

      <div className="timeline">
        {timeline.map((item, index) => (
          <article className="panel timeline-item" data-reveal style={{ '--delay': `${index * 80}ms` }} key={item.title}>
            <h3>{item.title}</h3>
            <div className="chip-row">
              <span className="chip">{item.date}</span>
              <span className="chip">{item.category}</span>
            </div>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
