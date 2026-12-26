
function DetectionPanel({ detections }) {
  const counts = detections.reduce((acc, item) => {
    acc[item.label] = (acc[item.label] || 0) + 1;
    return acc;
  }, {});

  return (
    <section className="detection-panel">
      <div className="panel-heading">
        <h3>Detected Objects</h3>
        <span>{detections.length} found</span>
      </div>

      {Object.entries(counts).length === 0 ? (
        <p className="empty-state">
          No objects detected yet.
        </p>
      ) : (
        Object.entries(counts).map(([label, count]) => (
          <div className="object-row" key={label}>
            <div>
              <span className="object-indicator" />
              <strong>{label}</strong>
            </div>

            <span className="object-count">
              {count}
            </span>
          </div>
        ))
      )}
    </section>
  );
}

export default DetectionPanel;
