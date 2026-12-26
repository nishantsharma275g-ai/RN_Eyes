
import { useRef, useState } from "react";

import CameraView from "./components/CameraView";
import StatsCards from "./components/StatsCards";
import DetectionPanel from "./components/DetectionPanel";

import { createDetectionSocket } from "./services/detectionService";
import AnalyticsPanel from "./components/AnalyticsPanel";

import "./App.css";

function App() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const socketRef = useRef(null);
  const captureRef = useRef(null);
  const busyRef = useRef(false);
  const lastFrameRef = useRef(0);

  const [status, setStatus] = useState("disconnected");
  const [active, setActive] = useState(false);
  const [detections, setDetections] = useState([]);
  const [fps, setFps] = useState(0);
  const [error, setError] = useState("");

  const seenTracksRef = useRef(new Set());

  const [sessionStats, setSessionStats] = useState({
    totalTracked: 0,
    classCounts: {}
  });

  const startDetection = async () => {
    try {
      setError("");
      seenTracksRef.current.clear();

      setSessionStats({
        totalTracked: 0,
        classCounts: {}
      });

      // Request webcam access
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 }
        },
        audio: false
      });

      videoRef.current.srcObject = stream;
      await videoRef.current.play();

      setStatus("connecting");

      const socket = createDetectionSocket(
        (data) => {
          const frameDetections = data.detections || [];

          setDetections(frameDetections);
          busyRef.current = false;

          // Count each tracked object only once per session.
          const newTracks = frameDetections.filter((item) => {
            if (item.track_id === null || item.track_id === undefined) {
              return false;
            }

            const trackKey = `${item.label}-${item.track_id}`;

            if (seenTracksRef.current.has(trackKey)) {
              return false;
            }

            seenTracksRef.current.add(trackKey);
            return true;
          });

          if (newTracks.length > 0) {
            setSessionStats((previous) => {
              const updatedCounts = { ...previous.classCounts };

              newTracks.forEach((item) => {
                updatedCounts[item.label] =
                  (updatedCounts[item.label] || 0) + 1;
              });

              return {
                totalTracked: previous.totalTracked + newTracks.length,
                classCounts: updatedCounts
              };
            });
          }
          const now = performance.now();

          if (lastFrameRef.current) {
            const currentFps = 1000 / (now - lastFrameRef.current);
            setFps(Math.round(currentFps));
          }

          lastFrameRef.current = now;
        },
        (newStatus) => {
          setStatus(newStatus);

          if (newStatus === "error") {
            setError("WebSocket connection failed.");
          }
        }
      );

      socketRef.current = socket;

      socket.onopen = () => {
        setStatus("connected");
        setActive(true);

        // Capture frames only when previous frame is processed
        captureRef.current = setInterval(async () => {
          if (
            busyRef.current ||
            socket.readyState !== WebSocket.OPEN
          ) return;

          const video = videoRef.current;

          if (!video || video.readyState < 2) return;

          busyRef.current = true;

          const captureCanvas = document.createElement("canvas");

          captureCanvas.width = 640;
          captureCanvas.height = 480;

          const ctx = captureCanvas.getContext("2d");

          ctx.drawImage(video, 0, 0, 640, 480);

          captureCanvas.toBlob(async (blob) => {
            if (!blob || socket.readyState !== WebSocket.OPEN) {
              busyRef.current = false;
              return;
            }

            try {
              const buffer = await blob.arrayBuffer();
              socket.send(buffer);
            } catch (error) {
              busyRef.current = false;
              console.error(error);
            }
          }, "image/jpeg", 0.75);

        }, 100);
      };

    } catch (error) {
      console.error(error);
      setError(error.message || "Unable to start camera.");
      stopDetection();
    }
  };

  const stopDetection = () => {
    if (captureRef.current) {
      clearInterval(captureRef.current);
      captureRef.current = null;
    }

    if (socketRef.current) {
      socketRef.current.close();
      socketRef.current = null;
    }

    if (videoRef.current?.srcObject) {
      videoRef.current.srcObject
        .getTracks()
        .forEach((track) => track.stop());

      videoRef.current.srcObject = null;
    }

    busyRef.current = false;

    seenTracksRef.current.clear();

    setSessionStats({
      totalTracked: 0,
      classCounts: {}
    });

    setActive(false);
    setStatus("disconnected");
    setDetections([]);
    setFps(0);
  };

  return (
    <main className="app">
      <header className="header">
        <div className="brand">
          <div className="brand-logo">RN</div>

          <div>
            <h1>RN_<span>Eyes</span></h1>
            <p>REAL-TIME COMPUTER VISION</p>
          </div>
        </div>

        <div className="connection">
          <span className={`status-dot ${status}`} />
          {status.toUpperCase()}
        </div>
      </header>

      <section className="welcome">
        <div>
          <span className="eyebrow">COMPUTER VISION PLATFORM</span>
          <h2>Intelligence in <span>Every Frame.</span></h2>
          <p>
            Detect, identify and track objects in real time
            using artificial intelligence.
          </p>
        </div>

        <button
          className={active ? "stop-button" : "start-button"}
          onClick={active ? stopDetection : startDetection}
          disabled={status === "connecting"}
        >
          {status === "connecting"
            ? "Connecting..."
            : active
              ? "Stop Detection"
              : "Start Detection"}
        </button>
      </section>

      {error && <div className="error-message">{error}</div>}

      <StatsCards
        fps={fps}
        totalObjects={detections.length}
        status={status}
      />

      <section className="workspace">
        <div className="camera-section">
          <div className="section-heading">
            <h3>Live Detection</h3>
            <span>YOLO26 · OBJECT TRACKING</span>
          </div>

          <CameraView
            videoRef={videoRef}
            canvasRef={canvasRef}
            detections={detections}
            active={active}
          />
        </div>

        <AnalyticsPanel sessionStats={sessionStats} />
      </section>

      <footer>
        RN_Eyes · Built with React, FastAPI and YOLO26
      </footer>
    </main>
  );
}

export default App;
