# System Architecture & Technical Specifications

## 1. High-Level System Architecture

The Fake News Detection System is structured as a decoupled, multi-tiered web application designed for academic evaluation, performance benchmarking, and real-time inference.

```mermaid
flowchart TD
    User([End User / Web Browser])

    subgraph Presentation_Tier ["Frontend (React 18 + Vite + Tailwind CSS)"]
        UI[Modern Dark UI / Inter Typography]
        Tabs[Input Tabs: Text / File / URL]
        ResultCard[Prediction Result Card: Real vs Fake]
        Dash[Analysis Dashboard: Recharts + Stats]
        ThemeCtx[Theme & Toast Contexts]
    end

    subgraph Application_Tier ["Backend API (FastAPI + Python 3.13)"]
        Router[FastAPI Routing Engine]
        SSRF[SSRF Security Shield]
        Extractor[Text & PDF Extractor Services]
        Stylometry[Stylometric Analysis Service]
    end

    subgraph ML_Inference_Tier ["Machine Learning Pipeline"]
        Preprocessor[Reproducible Text Preprocessing]
        TFIDF[TF-IDF N-gram Vectorizer]
        Classifier[Logistic Regression / Calibrated PAC]
        Explainer[Feature Contribution Attributions]
    end

    subgraph Data_Tier ["Persistence & Artifacts"]
        SQLite[(SQLite Database: fake_news.db)]
        JoblibModel[(Serialized Pipelines: .joblib)]
        MetricsJSON[(Evaluation Metrics: .json)]
    end

    User <-->|HTTP / JSON REST| UI
    UI <-->|Axios API Client| Router
    Router -->|Validate & Sanitize| SSRF
    Router -->|Extract TXT / PDF / HTML| Extractor
    Router -->|Compute Stats & Sentiment| Stylometry
    Router -->|Inference Query| Preprocessor
    Preprocessor --> TFIDF
    TFIDF --> Classifier
    Classifier --> Explainer
    Classifier -->|Save Predictions| SQLite
    Classifier <-->|Load Weights| JoblibModel
    Router <-->|Read Benchmarks| MetricsJSON
```

---

## 2. Component Descriptions

### A. Frontend Presentation Layer
- **Framework:** React 18 built with Vite for optimal HMR performance.
- **Styling:** Tailwind CSS configured with custom color tokens:
  - Background Main: `#080D18`
  - Background Card: `#141F30`
  - Fake Alert Primary: `#FF4757`
  - Real Confirmation Primary: `#2ECC71`
  - Accent / Links: `#38BDF8`
- **Animations:** Framer Motion for smooth card reveals, progress bars, and modal scaling.
- **Charts:** Recharts rendering dynamic horizontal term frequencies and calibrated probability pie distributions.

### B. Application & Security Layer
- **Framework:** FastAPI with asynchronous request routing and Pydantic v2 data validation schemas.
- **SSRF Defense:** Complete RFC 1918 / RFC 3927 validation verifying that public URL targets do not resolve to local loopback (`127.0.0.1`), private networks (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), or cloud metadata services (`169.254.169.254`).
- **Text & PDF Extraction:** Handles plain text (`.txt`) and PDF binary streams (`.pdf`) via PyPDF with graceful degradation for image-only scans.

### C. Machine Learning Engine
- **Preprocessing:** Standardized pipeline (`clean_text`) shared across training and real-time inference to eliminate feature skew.
- **Vectorization:** `TfidfVectorizer` with sublinear term-frequency scaling, unigram + bigram n-grams, and minimum document frequency thresholds.
- **Classification:** L2-regularized Logistic Regression and Passive-Aggressive Classifier calibrated via Platt Sigmoid scaling (`CalibratedClassifierCV`).
- **Model Serialization:** Joblib binary compression storing fitted pipelines (`fake_news_pipeline.joblib`).

### D. Data Persistence
- **Engine:** SQLite with SQLAlchemy ORM.
- **Table `prediction_history`:** Stores user-submitted texts, classifications, calibrated confidence values, timestamps, processing latencies, and sentiment statistics.

