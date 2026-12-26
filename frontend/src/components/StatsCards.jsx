
function StatsCards({ fps, totalObjects, status }) {
  const cards = [
    {
      label: "Processing FPS",
      value: fps,
      unit: "FPS",
      icon: "◷"
    },
    {
      label: "Objects detected",
      value: totalObjects,
      unit: "Objects",
      icon: "◈"
    },
    {
      label: "AI engine",
      value: status === "connected" ? "Active" : "Offline",
      unit: "Status",
      icon: "✳"
    }
  ];

  return (
    <div className="stats-grid">
      {cards.map((card) => (
        <div className="stat-card" key={card.label}>
          <div className="stat-icon">{card.icon}</div>
          <p>{card.label}</p>
          <h2>{card.value}</h2>
          <span>{card.unit}</span>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;
