import { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import { Link } from 'react-router-dom';

const emailRegex = /^[^\s@]+@[^\s@]+\.(edu|ac\.[a-z]{2}|org|com)$/i;

export default function ContactPage() {
  useScrollReveal();

  const [form, setForm] = useState({
    name: '',
    email: '',
    type: 'Sponsorship',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const emailInvalid = form.email.length > 0 && !emailRegex.test(form.email);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="page contact-page">
      <Link className="back-link" to="/">
        Return to Command Center
      </Link>

      <form className="panel contact-form" onSubmit={handleSubmit} data-reveal>
        <h1>Secure Portal</h1>
        <p>Submit your inquiry below. Our operational team will respond via your provided channels.</p>

        <label htmlFor="name">Full Name</label>
        <input id="name" name="name" value={form.name} onChange={handleChange} placeholder="Jane Doe" required />

        <label htmlFor="email">Institutional Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="jane@university.edu"
          className={emailInvalid ? 'error' : ''}
          required
        />
        {emailInvalid && <p className="error-text">Valid university or corporate domain required.</p>}

        <label htmlFor="type">Inquiry Type</label>
        <select id="type" name="type" value={form.type} onChange={handleChange}>
          <option>Sponsorship</option>
          <option>Membership</option>
          <option>Partnership</option>
          <option>General</option>
        </select>

        <label htmlFor="message">Message Payload</label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Enter transmission details..."
          rows={5}
          required
        />

        <button className="cta-btn" type="submit" disabled={emailInvalid}>
          Send Message
        </button>

        {submitted && !emailInvalid && <p className="success-text">Message queued successfully.</p>}
      </form>
    </section>
  );
}
