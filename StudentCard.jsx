export default function StudentCard({ name, score, onDelete }) {
  const getGrade = (value) => {
    if (value < 0 || value > 100) return 'Invalid';
    if (value >= 90) return 'Excellent';
    if (value >= 80) return 'Very Good';
    if (value >= 70) return 'Good';
    if (value >= 60) return 'Pass';
    return 'Fail';
  };

  return (
    <article className="student-card">
      <div>
        <h3>{name}</h3>
        <p>Score: {score}</p>
        <p>Grade: <strong>{getGrade(score)}</strong></p>
      </div>
      {onDelete && <button className="danger-button" onClick={onDelete}>Delete</button>}
    </article>
  );
}
