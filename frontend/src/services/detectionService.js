
const WS_URL = "ws://localhost:8000/ws/detect";

export function createDetectionSocket(onMessage, onStatus) {
  const socket = new WebSocket(WS_URL);

  socket.binaryType = "arraybuffer";

  socket.onopen = () => onStatus("connected");

  socket.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      onMessage(data);
    } catch (error) {
      console.error("Invalid detection response:", error);
    }
  };

  socket.onerror = (error) => {
    console.error("WebSocket error:", error);
    onStatus("error");
  };

  socket.onclose = () => onStatus("disconnected");

  return socket;
}
