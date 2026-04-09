import { executives } from '../data/siteData';
import useScrollReveal from '../hooks/useScrollReveal';

export default function AboutPage() {
  useScrollReveal();

  return (
    <section className="page about-split">
      <div className="about-copy" data-reveal>
        <p className="kicker">About Us</p>
        <h1>Engineering the Future of IT.</h1>
        <p>
          We are a collective of developers, researchers, and technical leaders committed to advancing
          computer science.
        </p>
        <hr />
        <p>
          Founded with a mandate to bridge the gap between academic theory and industry reality, ARICT
          serves as the foundational architecture for technical excellence within our institution.
        </p>
        <p>
          Our mission is to deploy highly-scalable educational networks, open-source initiatives, and
          rigorous technical symposiums that empower the next generation of engineers.
        </p>
      </div>

      <div className="team-grid">
        {executives.map((person, index) => (
          <article className="panel team-card" data-reveal style={{ '--delay': `${index * 70}ms` }} key={person.name}>
            <div className="avatar">{person.name.split(' ').map((part) => part[0]).join('')}</div>
            <h3>{person.name}</h3>
            <p className="role">{person.role}</p>
            <p>{person.bio}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
