# RN_Eyes 👁️
### Real-Time AI Object Detection & Tracking System

RN_Eyes is an AI-powered computer vision application designed to detect, identify, and track objects in real time using a webcam. It combines the YOLO26 object detection model with a React-based dashboard and a Python backend to provide a live object detection experience.

The application processes camera frames, identifies objects, tracks them across frames, and displays detection results through an interactive dashboard.

---

## ✨ Features

- **Real-Time Object Detection:** Detect objects from a live webcam feed.
- **Object Tracking:** Track detected objects across consecutive frames using ByteTrack.
- **Bounding Box Visualization:** Display detection boundaries and object labels.
- **Confidence Scores:** Retrieve confidence values for detected objects.
- **Unique Object Tracking:** Maintain session-level counts of tracked objects.
- **Live Dashboard:** Monitor camera activity and detection results.
- **WebSocket Communication:** Exchange camera frames and detection results in real time.
- **Session Analytics:** Display object statistics collected during a detection session. *(In development)*

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Vite | Frontend development and build tool |
| Python | Backend development |
| FastAPI | Backend API framework |
| YOLO26 Nano | Object detection |
| OpenCV | Image and video processing |
| ByteTrack | Object tracking |
| WebSockets | Real-time communication |
| NumPy | Image array processing |
| CSS | Dashboard styling |

---

## 🏗️ Project Architecture

RN_Eyes follows a frontend-backend architecture.

```text
RN_Eyes/
│
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── detector.py
│   │   └── websocket.py
│   │
│   ├── models/
│   ├── camera_test.py
│   ├── test_detection.py
│   └── venv/
│
├── frontend/
│   ├── public/
│   │   └── rn-eyes-favicon.png
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── CameraView.jsx
│   │   │   ├── DetectionPanel.jsx
│   │   │   ├── StatsCards.jsx
│   │   │   └── AnalyticsPanel.jsx
│   │   │
│   │   ├── services/
│   │   │   └── detectionService.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   ├── index.html
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites

Make sure the following are installed:

- Python 3.10 or newer
- Node.js and npm
- Git
- A webcam
- A modern web browser

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd RN_Eyes
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create and activate a Python virtual environment:

```bash
python3 -m venv venv
source venv/bin/activate
```

Install the required dependencies:

```bash
pip install fastapi "uvicorn[standard]" ultralytics opencv-python numpy
```

### 3. Start the Backend

Run the FastAPI server:

```bash
uvicorn app.main:app --reload --port 8000
```

Backend endpoints:

| Endpoint | Description |
|---|---|
| `http://localhost:8000/` | API welcome endpoint |
| `http://localhost:8000/api/health` | Backend health check |
| `http://localhost:8000/docs` | Interactive API documentation |
| `ws://localhost:8000/ws/detect` | Real-time detection WebSocket |

The YOLO model weights are downloaded automatically by Ultralytics when required.

### 4. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install frontend dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173
```

---

## 🚀 How to Use

1. Start the Python backend.
2. Start the React frontend.
3. Open RN_Eyes in your browser.
4. Click **Start Detection**.
5. Allow webcam access when prompted.
6. View detected objects and their tracking IDs.
7. Monitor object statistics through the dashboard.
8. Click **Stop Detection** to end the session.

---

## 🧠 How It Works

1. The browser accesses the webcam using the MediaDevices API.
2. Camera frames are captured and converted into JPEG images.
3. Frames are transmitted to the Python backend through a WebSocket connection.
4. FastAPI receives the frames and passes them to the YOLO26 Nano model.
5. YOLO identifies objects and generates bounding box coordinates and confidence values.
6. ByteTrack maintains object identities across frames.
7. Detection results are sent back to the React frontend.
8. React renders the detection results over the live camera feed.

---

## 🔮 Future Improvements

- [ ] Advanced object counting and analytics
- [ ] Detection history and session reports
- [ ] Real-time detection charts
- [ ] Object entry and exit counting
- [ ] Video file upload and analysis
- [ ] Detection screenshots and export functionality
- [ ] Performance optimization
- [ ] Improved tracking accuracy
- [ ] Deployment support

---

## 🔒 Privacy

RN_Eyes is designed for local development and processing. Camera access requires browser permission. Camera frames are sent to the locally running backend during detection.

The application should only be used with appropriate permission and respect for people's privacy.

---

## 👨‍💻 Author

**Nishant Sharma**

GitHub: [nishantsharma275g-ai](https://github.com/nishantsharma275g-ai)

---

## 📄 License

This project is available under the MIT License. See the `LICENSE` file for details.

---

**RN_Eyes — Intelligence in Every Frame.**