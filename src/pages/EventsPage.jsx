import { useMemo, useState } from 'react';
import { events } from '../data/siteData';
import useScrollReveal from '../hooks/useScrollReveal';

const tabs = ['upcoming', 'past', 'workshops', 'social'];

export default function EventsPage() {
  const [activeTab, setActiveTab] = useState('upcoming');
  useScrollReveal();

  const filteredEvents = useMemo(() => {
    if (activeTab === 'upcoming') return events;
    return events.filter((event) => event.tab === activeTab);
  }, [activeTab]);

  return (
    <section className="page page-light">
      <header className="title-block" data-reveal>
        <h1>Events</h1>
        <p>
          Discover upcoming technical workshops, guest lectures, and community gatherings designed to
          elevate your engineering skills.
        </p>
      </header>

      <div className="tab-row" data-reveal>
        {tabs.map((tab) => (
          <button
            className={`tab-btn ${tab === activeTab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
            key={tab}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="event-grid">
        {filteredEvents.map((event, index) => (
          <article className="event-card" data-reveal style={{ '--delay': `${index * 60}ms` }} key={event.id}>
            <div className="event-thumb">
              <span className="event-date">{event.date}</span>
            </div>
            <div className="event-body">
              <div className="chip-row">
                <span className="chip">{event.type}</span>
                <span className="chip">{event.time}</span>
              </div>
              <h3>{event.title}</h3>
              <p>{event.description}</p>
              <button className="ghost-btn">View Details</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
