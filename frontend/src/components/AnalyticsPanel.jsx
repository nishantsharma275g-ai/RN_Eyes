function AnalyticsPanel({ sessionStats }) {
  const entries = Object.entries(sessionStats.classCounts);

  const sortedEntries = entries.sort(
    (a, b) => b[1] - a[1]
  );

  return (
    <section className="analytics-panel">
      <div className="panel-heading">
        <div>
          <h3>Session Analytics</h3>
          <p>Unique objects tracked during this session</p>
        </div>

        <span className="analytics-total">
          {sessionStats.totalTracked} Total
        </span>
      </div>

      {sortedEntries.length === 0 ? (
        <p className="empty-state">
          Start detection to collect analytics.
        </p>
      ) : (
        <div className="analytics-list">
          {sortedEntries.map(([label, count]) => {
            const percentage =
              sessionStats.totalTracked > 0
                ? (count / sessionStats.totalTracked) * 100
                : 0;

            return (
              <div className="analytics-item" key={label}>
                <div className="analytics-label">
                  <strong>{label}</strong>
                  <span>{count}</span>
                </div>

                <div className="analytics-track">
                  <div
                    className="analytics-fill"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default AnalyticsPanel;