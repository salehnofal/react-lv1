export default function Section({ title, children, description }) {
  return (
    <section className="section-card">
      <div className="section-heading">
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      <div className="section-content">{children}</div>
    </section>
  );
}
