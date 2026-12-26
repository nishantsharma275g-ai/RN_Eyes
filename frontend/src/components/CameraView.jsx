
import { useEffect } from "react";

function CameraView({ videoRef, canvasRef, detections, active }) {

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (!active) return;

    detections.forEach((item) => {
      const [x1, y1, x2, y2] = item.bbox;

      const width = x2 - x1;
      const height = y2 - y1;

      const label = item.track_id !== null
        ? `${item.label} #${item.track_id}`
        : item.label;

      ctx.strokeStyle = "#36E7A5";
      ctx.lineWidth = 2;

      ctx.strokeRect(x1, y1, width, height);

      // Label background
      ctx.font = "14px Arial";

      const textWidth = ctx.measureText(label).width;

      ctx.fillStyle = "#36E7A5";
      ctx.fillRect(x1, Math.max(0, y1 - 25), textWidth + 12, 25);

      // Label text
      ctx.fillStyle = "#071510";
      ctx.fillText(label, x1 + 6, Math.max(17, y1 - 8));
    });

  }, [detections, active, canvasRef]);

  return (
    <div className="camera-container">
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="camera-video"
      />

      <canvas
        ref={canvasRef}
        width="640"
        height="480"
        className="detection-overlay"
      />

      {!active && (
        <div className="camera-placeholder">
          <div className="camera-icon">◉</div>
          <h3>Camera is offline</h3>
          <p>Start detection to activate your camera.</p>
        </div>
      )}
    </div>
  );
}

export default CameraView;
