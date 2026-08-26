import { useMemo, useState } from 'react';
import Section from '../components/Section.jsx';
import StudentCard from '../components/StudentCard.jsx';
const initialStudents = [
  { id: 1, name: 'Saleh', score: 91 },
  { id: 2, name: 'Ahmad', score: 78 },
  { id: 3, name: 'Sarah', score: 55 },
];
export default function StudentManagement() {
  const [students, setStudents] = useState(initialStudents);
  const [name, setName] = useState('');
  const [score, setScore] = useState('');
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  function addStudent(event) {
    event.preventDefault();
    const trimmedName = name.trim();
    const numericScore = Number(score);
    if (!trimmedName) {
      setError('Student name is required.');
      return;
    }
    if (score === '' || numericScore < 0 || numericScore > 100) {
      setError('Score must be between 0 and 100.');
      return;
    }
    setStudents((currentStudents) => [
      ...currentStudents,
      { id: Date.now(), name: trimmedName, score: numericScore },
    ]);
    setName('');
    setScore('');
    setError('');
  }
  function deleteStudent(id) {
    setStudents((currentStudents) => currentStudents.filter((student) => student.id !== id));
  }
  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return students;
    return students.filter((student) => student.name.toLowerCase().includes(query));
  }, [students, search]);

  const totalStudents = students.length;
  const passedStudents = students.filter((student) => student.score >= 60).length;
  const failedStudents = totalStudents - passedStudents;
  const averageScore = totalStudents
    ? (students.reduce((total, student) => total + student.score, 0) / totalStudents).toFixed(2)
    : '0.00';

  return (
    <Section
      title="Student Management App"
      description="here you can manage all the student ."
    >
      <form onSubmit={addStudent} className="form-row">
        <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Student name" />
        <input type="number" min="0" max="100" value={score} onChange={(event) => setScore(event.target.value)} placeholder="Score" />
        <button type="submit">Add Student</button>
      </form>
      {error && <p className="message error-text">{error}</p>}
      <div className="stats-grid">
        <div className="stat-card"><span>Total</span><strong>{totalStudents}</strong></div>
        <div className="stat-card"><span>Passed</span><strong>{passedStudents}</strong></div>
        <div className="stat-card"><span>Failed</span><strong>{failedStudents}</strong></div>
        <div className="stat-card"><span>Average</span><strong>{averageScore}</strong></div>
      </div>
      <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search students" />
      <div className="student-list">
        {filteredStudents.map((student) => (
          <StudentCard
            key={student.id}
            name={student.name}
            score={student.score}
            onDelete={() => deleteStudent(student.id)}
          />
        ))}
      </div>
      {!filteredStudents.length && <p className="message">No students match your search.</p>}
    </Section>
  );
}
