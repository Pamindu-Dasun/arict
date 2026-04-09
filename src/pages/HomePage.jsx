import { homeStats } from '../data/siteData';
import useScrollReveal from '../hooks/useScrollReveal';
import { Link } from 'react-router-dom';

export default function HomePage() {
  useScrollReveal();

  return (
    <section className="page page-home">
      <div className="hero" data-reveal>
        <h1>Engineering the Future of IT</h1>
        <p>
          A high-performance, authoritative digital presence for the ARICT IT Society showcasing
          technical excellence, community achievements, and upcoming events.
        </p>
        <div className="hero-actions" id="join">
          <button className="cta-btn">Join the Society</button>
          <Link className="ghost-btn" to="/events">
            View Events
          </Link>
        </div>
      </div>

      <div className="stats-grid">
        {homeStats.map((item, index) => (
          <article className="panel stat-card" data-reveal style={{ '--delay': `${index * 70}ms` }} key={item.label}>
            <p className="muted">{item.label}</p>
            <h3>{item.value}</h3>
            <p className="microcopy">{item.sub}</p>
          </article>
        ))}
      </div>

      <article className="panel upcoming" data-reveal>
        <div>
          <h2>Upcoming: Annual Tech Symposium</h2>
          <p>
            Join industry leaders and top developers for a weekend of intensive workshops,
            networking, and a 48-hour hackathon focusing on AI and distributed systems.
          </p>
          <div className="chip-row">
            <span className="chip">Oct 24-26</span>
            <span className="chip">Main Campus</span>
          </div>
        </div>
        <button className="outline-danger">Register Now</button>
      </article>
    </section>
  );
}
