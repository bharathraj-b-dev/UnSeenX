# 🌊 Abyss Scan

### AI-Powered Underwater Marine Debris & Anomaly Detection

> **Turning Side-Scan Sonar data into actionable underwater intelligence.**

Abyss Scan is an AI-powered software platform designed to automatically detect, classify, localize, and prioritize underwater marine debris and anomalies using **Side-Scan Sonar (SSS) imagery**.

The system aims to reduce the dependency on time-consuming manual inspection of large sonar datasets and help marine survey teams identify potentially hazardous or environmentally significant objects more efficiently.

---

## 🎯 Problem

Underwater environments are difficult to inspect using conventional optical cameras because visibility decreases significantly with depth, turbidity, and low-light conditions.

Side-Scan Sonar provides an effective way to map the seafloor, but large sonar surveys generate enormous amounts of imagery that often require experts to inspect manually.

This creates several challenges:

* Large volumes of sonar data require extensive manual inspection.
* Sonar imagery contains noise, artifacts, shadows, and distortions.
* Natural formations can resemble man-made objects.
* Marine debris such as ghost nets can be difficult to identify consistently.
* Detection alone is insufficient without knowing the object's location and risk.
* Different sonar systems and survey conditions can affect model performance.
* Limited labeled sonar datasets make AI training challenging.

---

## 💡 Our Solution

**Abyss Scan** combines sonar image processing, AI-based detection, geospatial visualization, and risk prioritization into a single platform.

### Core workflow

```text
Side-Scan Sonar
       ↓
Image Preprocessing
       ↓
AI Anomaly Detection
       ↓
Object Classification
       ↓
Confidence Estimation
       ↓
Geolocation
       ↓
Risk & Priority Assessment
       ↓
Interactive Marine Map
       ↓
Detection Report
```

Instead of simply answering:

> "Is there an object?"

Abyss Scan aims to answer:

> **"What is it, where is it, how confident are we, and how urgently should it be investigated?"**

---

## 🔍 Detection Categories

The initial prototype focuses on a small set of meaningful categories:

| Category             | Description                                                |
| -------------------- | ---------------------------------------------------------- |
| 🎣 Ghost Net         | Abandoned or lost fishing gear                             |
| ⚓ Shipwreck          | Large submerged vessel structures                          |
| 🔩 Pipe / Cylinder   | Potential industrial or infrastructure debris              |
| 🗑️ Other Debris     | General man-made underwater objects                        |
| 🪨 Natural Formation | Rocks, ridges, sand formations and other natural anomalies |

An important part of the system is distinguishing **natural formations from artificial objects** to reduce false positives.

---

## 🖥️ Platform Features

### 1. Dashboard

Provides an overview of the underwater survey environment.

Displays:

* Total sonar scans
* Detected anomalies
* High-risk objects
* AI performance metrics
* Detection activity
* Risk distribution
* Recent detections
* Marine detection map
* System status

---

### 2. Sonar Analysis

Allows users to upload Side-Scan Sonar imagery for analysis.

The planned workflow is:

```text
Upload Sonar
     ↓
Preview
     ↓
Preprocess
     ↓
Analyze
     ↓
Display Detection
```

Supported formats can be extended based on the sonar data available during deployment.

---

### 3. AI Detection

The AI module analyzes sonar imagery to identify potential objects and anomalies.

The output can include:

```json
{
  "object": "Ghost Net",
  "confidence": 0.947,
  "risk": "HIGH"
}
```

The detection interface will visually highlight detected regions within the sonar image.

---

### 4. Natural vs Artificial Classification

Abyss Scan does not treat every sonar anomaly as debris.

The system aims to distinguish between:

```text
SONAR ANOMALY
      │
      ├── Natural
      │     ├── Rock
      │     ├── Ridge
      │     └── Sand Formation
      │
      └── Artificial
            ├── Ghost Net
            ├── Shipwreck
            ├── Pipe
            └── Other Debris
```

This classification layer is intended to reduce unnecessary false alarms.

---

### 5. Geospatial Detection Map

Detected objects can be associated with geographical coordinates obtained from survey/GPS information.

The map interface can display:

* Detection locations
* Object category
* Confidence
* Risk level
* Depth
* Detection timestamp

Example:

```text
Ghost Net
Confidence: 94.7%
Risk: HIGH

13.0827° N
80.2707° E

Depth: 34.6 m
```

---

### 6. Risk & Priority Assessment

Abyss Scan can assign a priority level based on factors such as:

* Detected object type
* AI confidence
* Environmental significance
* Potential hazard
* Estimated size/location information

Example:

```text
LOW      → Monitor
MEDIUM   → Review
HIGH     → Prioritize Inspection
```

The risk score is intended to support decision-making rather than replace expert judgment.

---

### 7. Detection History

Previously analyzed sonar detections can be organized into a searchable history.

Information can include:

* Detection ID
* Object type
* Confidence
* Risk level
* Coordinates
* Depth
* Date and time
* Analysis status

---

### 8. Reports

The platform can generate structured detection reports containing:

* Sonar scan information
* Detected object
* Confidence score
* Risk level
* Coordinates
* Depth
* Detection timestamp
* Recommended priority

Reports can be exported in formats such as:

```text
JSON
CSV
PDF
```

---

# 🧠 AI Pipeline

The planned AI pipeline consists of several stages:

```text
             RAW SONAR
                 │
                 ▼
       ┌───────────────────┐
       │   Preprocessing   │
       │                   │
       │ • Denoising       │
       │ • Normalization   │
       │ • Enhancement     │
       └─────────┬─────────┘
                 │
                 ▼
       ┌───────────────────┐
       │   Object Detection│
       │                   │
       │ YOLO / RT-DETR    │
       └─────────┬─────────┘
                 │
                 ▼
       ┌───────────────────┐
       │   Classification  │
       │                   │
       │ Natural/Artificial│
       └─────────┬─────────┘
                 │
                 ▼
       ┌───────────────────┐
       │ Confidence Score  │
       └─────────┬─────────┘
                 │
                 ▼
       ┌───────────────────┐
       │   Risk Engine     │
       └─────────┬─────────┘
                 │
                 ▼
       ┌───────────────────┐
       │ Geospatial Output │
       └───────────────────┘
```

---

# 🏗️ System Architecture

```text
                    ABYSS SCAN
                        │
        ┌───────────────┴───────────────┐
        │                               │
   React Frontend                  FastAPI Backend
        │                               │
        │                    ┌──────────┼──────────┐
        │                    │          │          │
        │              Preprocessing   AI       Risk
        │                    │          │          │
        │                    └──────────┼──────────┘
        │                               │
        │                         Geolocation
        │                               │
        └───────────────┬───────────────┘
                        │
                 GIS Visualization
                        │
                  Reports & Data
```

---

# 📁 Project Structure

```text
marine-debris-ai/
│
├── frontend/
│   ├── public/
│   │
│   └── src/
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Sidebar.jsx
│       │   ├── SonarUploader.jsx
│       │   ├── SonarViewer.jsx
│       │   ├── DetectionCard.jsx
│       │   ├── ConfidenceBar.jsx
│       │   ├── RiskBadge.jsx
│       │   ├── MapView.jsx
│       │   └── ReportPanel.jsx
│       │
│       ├── pages/
│       │   ├── Dashboard.jsx
│       │   ├── Detection.jsx
│       │   ├── Map.jsx
│       │   ├── History.jsx
│       │   └── Reports.jsx
│       │
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   │
│   │   ├── routes/
│   │   │   ├── detection.py
│   │   │   ├── sonar.py
│   │   │   └── reports.py
│   │   │
│   │   ├── ai/
│   │   │   ├── detector.py
│   │   │   ├── classifier.py
│   │   │   └── model/
│   │   │
│   │   ├── preprocessing/
│   │   │   ├── denoise.py
│   │   │   ├── enhancement.py
│   │   │   └── normalization.py
│   │   │
│   │   ├── geolocation/
│   │   │   └── coordinates.py
│   │   │
│   │   └── risk/
│   │       └── risk_score.py
│   │
│   ├── uploads/
│   └── requirements.txt
│
├── data/
│   ├── raw/
│   ├── processed/
│   └── sample/
│
├── models/
│   └── marine_debris_model.pt
│
├── reports/
│
├── README.md
└── docker-compose.yml
```

---

# 🛠️ Technology Stack

### Frontend

* React
* Vite
* JavaScript
* CSS
* Leaflet / MapLibre
* Recharts / Plotly

### Backend

* Python
* FastAPI
* OpenCV
* PyTorch

### AI

Potential detection models:

* YOLO
* RT-DETR

Potential segmentation models:

* U-Net
* YOLO Segmentation

### Data & Geospatial

* PostgreSQL
* PostGIS
* GeoJSON

### Deployment

* Docker
* ONNX / TensorRT for potential edge deployment

---

# 📊 Expected Output

For every analyzed sonar scan, the system aims to produce structured information such as:

```text
Detection
├── Object Type
├── Confidence
├── Bounding Box / Region
├── Natural or Artificial
├── Risk Level
├── Priority
├── Latitude
├── Longitude
├── Depth
└── Timestamp
```

---

# 🚀 Development Roadmap

## Phase 1 — Dashboard

* [x] Project structure
* [ ] Dashboard UI
* [ ] Statistics cards
* [ ] Detection charts
* [ ] Risk visualization
* [ ] Recent detections
* [ ] Map preview

## Phase 2 — Sonar Analysis

* [ ] Sonar image upload
* [ ] Image preview
* [ ] Preprocessing pipeline
* [ ] Mock detection workflow

## Phase 3 — AI

* [ ] Dataset preparation
* [ ] Sonar image annotation
* [ ] Data augmentation
* [ ] Model training
* [ ] Object detection
* [ ] Natural/artificial classification
* [ ] Model evaluation

## Phase 4 — Intelligence Layer

* [ ] Confidence scoring
* [ ] Risk assessment
* [ ] Geolocation
* [ ] Detection prioritization

## Phase 5 — Platform Integration

* [ ] Connect React frontend to FastAPI
* [ ] Detection history
* [ ] Interactive marine map
* [ ] Report generation
* [ ] Export functionality

## Phase 6 — Deployment

* [ ] Dockerization
* [ ] Model optimization
* [ ] ONNX conversion
* [ ] Edge deployment evaluation
* [ ] Performance testing

---

# 🌱 Impact

Abyss Scan is designed to support more efficient underwater monitoring by helping survey teams:

* Reduce manual sonar inspection time
* Identify potentially hazardous marine debris
* Prioritize high-risk detections
* Improve consistency in sonar interpretation
* Create geographically traceable detection records
* Support marine conservation and environmental monitoring
* Enable scalable analysis of large sonar surveys

---

# 🔮 Future Scope

Future versions of Abyss Scan could incorporate:

* Real-time sonar stream processing
* AUV/ROV integration
* Multi-sonar data fusion
* Bathymetric data
* 3D seafloor visualization
* Improved uncertainty estimation
* Larger and more diverse sonar datasets
* Edge inference on autonomous marine platforms
* Automated mission planning based on detected hazards

---

# ⚠️ Prototype Disclaimer

Abyss Scan is currently a **research and hackathon prototype**.

AI predictions should be treated as decision-support information and should be validated by qualified marine survey professionals before operational action is taken.

Model performance will depend on the quality, diversity, and representativeness of the sonar datasets used for training and evaluation.

---

## 🔐 Authentication Setup

Abyss Scan features a real FastAPI authentication backend powered by MongoDB with bcrypt password hashing and secure session handling.

### 1. Requirements
* **Node.js**: v18+ (Frontend)
* **Python**: 3.10+ (FastAPI Backend)
* **MongoDB**: Local MongoDB instance (`mongodb://localhost:27017`) or MongoDB Atlas URI

### 2. Environment Variables
Create a `.env` file in the `backend/` directory or root based on `backend/.env.example`:

```bash
MONGODB_URI=mongodb://localhost:27017
DATABASE_NAME=abyss_scan
JWT_SECRET=your_secure_jwt_secret_key
JWT_EXPIRE_MINUTES=1440
FRONTEND_URL=http://localhost:3000
```

### 3. Starting Backend (FastAPI)
```bash
# 1. Navigate to project root & install Python dependencies
pip install -r backend/requirements.txt

# 2. Start the FastAPI server on port 8000
python -m uvicorn backend.app.main:app --port 8000 --reload
```
API Documentation will be available at: `http://localhost:8000/docs`

### 4. Starting Frontend (React + Vite)
```bash
# 1. Install npm dependencies
npm install

# 2. Start Vite development server
npm run dev
```
Frontend application will be live at: `http://localhost:3000`

### 5. Authentication Workflows
* **Registration (`/register`)**:
  - Validates full name, operator email, and password (min 6 chars).
  - Enforces unique email constraint in the MongoDB `users` collection.
  - Hashes passwords using `bcrypt` (never stored in plain-text).
* **Sign In (`/login`)**:
  - Verifies credentials against bcrypt hash.
  - Issues signed JWT token via secure HTTP-only cookies and Bearer fallback.
  - Redirects operator to the protected Command Center Overview.
* **Session Persistence & Protection**:
  - Application checks `GET /api/auth/me` on startup.
  - All survey modules (Dashboard, Sonar Analysis, Marine Map, Detection History, Reports) are protected.
  - Sign Out clears active session cookies and returns to `/login`.

---

# 👥 Project

**Abyss Scan**

AI-powered underwater intelligence for marine debris and anomaly detection.

**SIH Problem Statement:** SIH26057  
**Organization:** Ministry of Earth Sciences (MoES)  
**Category:** Software  
**Theme:** Renewable / Sustainable Energy  

---

> **See beneath the surface. Detect what matters.**
>
> **Abyss Scan** 🌊

