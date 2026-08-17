function SummaryCard({ label, value, detail }) {
  return (
    <div className="summary-card">
      <p className="summary-label">{label}</p>
      <h3>{value}</h3>
      {detail ? <span>{detail}</span> : null}
    </div>
  );
}

export default SummaryCard;
