import { useState } from 'react';
import Section from '../components/Section.jsx';

export default function Challenge10StudentSearch() {
  const students = ['Ahmed', 'John', 'Sarah', 'Mohammed', 'David'];
  const [search, setSearch] = useState('');

  const filteredStudents = students.filter((student) =>
    student.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Section title=" Our Student " description="you can find any student here">
      <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search students" />
      <p className="muted">Matches: {filteredStudents.length}</p>

      {filteredStudents.length ? (
        <ul className="simple-list">
          {filteredStudents.map((student) => <li key={student}>{student}</li>)}
        </ul>
      ) : (
        <p className="message">No matches found.</p>
      )}
    </Section>
  );
}
