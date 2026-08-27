import { useState } from 'react';
import Section from '../components/Section.jsx';

function getGrade(score) {
  if (score < 0 || score > 100) return 'Invalid';
  if (score >= 90) return 'Excellent';
  if (score >= 80) return 'Very Good';
  if (score >= 70) return 'Good';
  if (score >= 60) return 'Pass';
  return 'Fail';
}

export default function Challenge07StudentGrade() {
  const [name, setName] = useState('John');
  const [score, setScore] = useState(82);

  return (
    <Section title=" Student Grade" description="you can change the grade.">
      <div className="form-grid">
        <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Student name" />
        <input type="number" min="0" max="100" value={score} onChange={(event) => setScore(Number(event.target.value))} />
      </div>
      <div className="result-box">
        Student Name: <strong>{name}</strong> | Score: <strong>{score}</strong> | Result: <strong>{getGrade(score)}</strong>
      </div>
    </Section>
  );
}
