import Section from '../components/Section.jsx';

export default function Challenge01Welcome() {
  function Welcome({ name, role }) {
    return <p>Welcome {name} — {role}</p>;
  }

  return (
    <Section title="New worker" description="here will appear the new worker">
      <Welcome name="Nader" role="Software Engineer" />
      <Welcome name="Saleh" role="Frontend Developer" />
      <Welcome name="Ahmad" role="Computer Science Student" />
    </Section>
  );
}
