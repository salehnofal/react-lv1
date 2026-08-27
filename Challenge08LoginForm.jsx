import { useState } from 'react';
import Section from '../components/Section.jsx';

export default function Challenge08LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Email and password are required.');
      setSubmittedEmail('');
      return;
    }
    setError('');
    setSubmittedEmail(email);
  }

  return (
    <Section title=" Login Form" description="type your email and pass here">
      <form onSubmit={handleSubmit} className="form-stack">
        <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" />
        <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" />
        <button type="submit">Submit</button>
        {error && <p className="message error-text">{error}</p>}
        {submittedEmail && <p className="message success-text">Submitted email: {submittedEmail}</p>}
      </form>
    </Section>
  );
}
