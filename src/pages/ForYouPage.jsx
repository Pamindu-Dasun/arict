import useScrollReveal from '../hooks/useScrollReveal';

const schedule = [
  { date: 'OCT 24', time: '14:00 GMT', event: 'Advanced System Architecture Workshop', place: 'Virtual Lab' },
  { date: 'NOV 02', time: '09:00 GMT', event: 'Annual Hackathon Kickoff', place: 'Main Auditorium' },
];

export default function ForYouPage() {
  useScrollReveal();

  return (
    <section className="page dashboard-shell">
      <aside className="panel dashboard-side" data-reveal>
        <div className="profile-box">
          <div className="avatar">AM</div>
          <div>
            <h3>Alex Mercer</h3>
            <p className="microcopy">Active Member</p>
          </div>
        </div>
        <ul className="side-menu">
          <li className="active">Overview</li>
          <li>My Events</li>
          <li>Saved Resources</li>
          <li>Settings</li>
        </ul>
      </aside>

      <div className="dashboard-main" data-reveal>
        <div className="dash-head">
          <div>
            <h1>Welcome back, Alex.</h1>
            <p>Here is your technical engagement overview.</p>
          </div>
          <button className="cta-btn">Browse New Events</button>
        </div>

        <article className="panel">
          <h2>Upcoming Registrations</h2>
          <div className="registration-list">
            {schedule.map((item) => (
              <div className="registration-row" key={item.event}>
                <div className="time-col">
                  <strong>{item.date}</strong>
                  <span>{item.time}</span>
                </div>
                <div>
                  <strong>{item.event}</strong>
                  <p>{item.place}</p>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="resource-grid">
          <div className="panel">
            <h3>Society API Keys</h3>
            <p>Access your development tokens for internal hackathon projects and sandboxes.</p>
          </div>
          <div className="panel">
            <h3>Member Directory</h3>
            <p>Find and connect with active members, search by technical stack or role.</p>
          </div>
        </article>
      </div>
    </section>
  );
}
