# Fake News Detection System Using NLP and Machine Learning

A complete, production-grade, end-to-end web application that detects misinformation and verifies news article veracity using Natural Language Processing (NLP) and supervised Machine Learning (ML).

Developed as an academic AI/ML B.Tech Computer Science and Engineering Capstone Project.

---

## 📸 User Interface Design

The frontend design accurately implements the dark-themed AI misinformation dashboard layout:
* **Top Navigation Bar:** Purple AI Brain emblem, navigation links (*Home, About, How It Works, Examples, History, Performance*), dark/light theme switch, and cyan glowing *Get Started* action.
* **Hero Section:** High-contrast typography highlighting **Is It <span style="color:#2ECC71">Real</span> or <span style="color:#FF4757">Fake</span>?** with NLP subheading and custom stylized newspaper collage illustration with red glowing *FAKE NEWS* stamp.
* **Dual Card Interface:**
  * **Left Card (Enter News Article):** Segmented tabs for *Text*, *Upload File* (.txt and .pdf), and *URL* (with strict SSRF defense), live character counter (5,000 char limit), and primary red gradient *Detect News* button.
  * **Right Card (Prediction Result):** Visual result badges (Coral Red with white 'X' for FAKE NEWS, Emerald Green with white checkmark for REAL NEWS), animated calibrated confidence progress bar, and human-readable explanation.
* **NLP Analysis Dashboard:** Full stylometric breakdown including total words, characters, sentence count, average word length, sentiment polarity/subjectivity, dynamic Recharts word frequency distributions, calibrated probability pie chart, and explainable AI feature contribution weights.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, Vite, Tailwind CSS, Lucide React, Framer Motion, Recharts, Axios |
| **Backend API** | Python 3.13, FastAPI, Uvicorn, Pydantic v2, Python-Multipart |
| **Machine Learning** | Scikit-Learn, Pandas, NumPy, NLTK, Joblib, Platt Probability Calibration |
| **Document & Web Parsing** | PyPDF, BeautifulSoup4, Requests with strict SSRF defense |
| **Database** | SQLite, SQLAlchemy ORM |
| **Testing** | Pytest, HTTPX TestClient |

---

## 🧠 Machine Learning Architecture & Methodology

### 1. Data Preprocessing Pipeline
Text undergoes reproducible sanitization applied identically to training sets and live user inputs:
1. **Case Normalization:** Standardizes text to lowercase.
2. **Markup Stripping:** Strips HTML elements and structural tags.
3. **Link & Entity Removal:** Filters out URLs (`http`, `https`, `www`) and email addresses.
4. **Punctuation & Character Filtering:** Removes non-alphanumeric noise while retaining word boundaries.
5. **Negation-Preserving Stopword Filtering:** Eliminates redundant high-frequency stopwords while critically preserving negation markers (`not`, `no`, `never`, `cannot`, `against`), which are vital signals in deception detection.

### 2. Feature Extraction: TF-IDF N-Grams
Features are extracted using `TfidfVectorizer` configured with:
* Unigram and bigram ranges: `ngram_range=(1, 2)`
* Sublinear term frequency scaling: `sublinear_tf=True`
* Max vocabulary size: `8,000` features
* Minimum document frequency threshold: `min_df=2`

### 3. Classifiers Evaluated & Compared
1. **Logistic Regression (L2 Regularized):**
   * Computes posterior class probabilities via sigmoid activation.
   * Model coefficients map directly to n-gram tokens for transparent feature attribution.
2. **Passive-Aggressive Classifier (Calibrated):**
   * Large-margin incremental learning suited for high-dimensional sparse text.
   * Calibrated with Platt Sigmoid scaling (`CalibratedClassifierCV(method='sigmoid', cv=3)`) to yield mathematically valid probabilities.

---

## 📂 Project Structure

```
fake-news-detection/
│
├── backend/
│   ├── api/                     # FastAPI endpoint routers
│   │   ├── health.py            # /api/health
│   │   ├── predict.py           # /api/predict
│   │   ├── upload.py            # /api/upload (.txt & .pdf)
│   │   ├── url_extract.py       # /api/extract-url (SSRF safe)
│   │   ├── history.py           # /api/history (CRUD)
│   │   └── model_info.py        # /api/model-info & /api/model-metrics
│   ├── database/                # SQLite & SQLAlchemy models
│   │   ├── connection.py
│   │   └── models.py
│   ├── ml/                      # Machine learning engine
│   │   ├── preprocess.py        # Reproducible text cleaning
│   │   ├── benchmark_data.py    # Multi-domain news benchmark
│   │   ├── train.py             # Model training & comparison
│   │   ├── evaluate.py          # Validation & evaluation
│   │   └── predict.py           # Pipeline loader & inference
│   ├── models/                  # Serialized pipelines & metrics
│   │   ├── fake_news_pipeline.joblib
│   │   ├── passive_aggressive_pipeline.joblib
│   │   └── evaluation_metrics.json
│   ├── schemas/                 # Pydantic v2 validation models
│   ├── services/                # Business logic & security
│   │   ├── ssrf_guard.py        # Strict SSRF & IP validation
│   │   ├── text_extractor.py    # PyPDF & BeautifulSoup parsing
│   │   └── text_analysis.py     # Stylometry & sentiment analysis
│   ├── tests/                   # Pytest test suite
│   │   ├── test_api.py          # API route verification
│   │   ├── test_ml.py           # ML inference & determinism
│   │   └── test_security.py     # SSRF & file upload safety
│   ├── main.py                  # FastAPI application entrypoint
│   └── requirements.txt         # Python dependencies
│
├── frontend/
│   ├── public/                  # Assets (SVG news hero, favicon)
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── NewsInputCard.jsx
│   │   │   ├── PredictionResultCard.jsx
│   │   │   └── AnalysisDashboard.jsx
│   │   ├── context/             # Theme & Toast context providers
│   │   ├── pages/               # React Router page views
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   ├── HowItWorks.jsx
│   │   │   ├── Examples.jsx
│   │   │   ├── History.jsx
│   │   │   └── ModelPerformance.jsx
│   │   ├── services/            # Axios API client
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── dataset/                     # Training datasets
│   ├── README.md                # Kaggle placement guide
│   └── download_dataset.py      # Dataset status & downloader
│
├── docs/                        # Architecture & ML documentation
│   ├── architecture.md
│   └── model_explanation.md
│
├── .gitignore
└── README.md
```

---

## 🚀 Setup & Execution Guide (Windows PowerShell)

### Prerequisites
* **Python 3.10+** (Tested on Python 3.13)
* **Node.js 18+** and **npm**

### Step 1: Clone or Navigate to Project
```powershell
cd c:\Users\asus\Downloads\fake-news-detection
```

### Step 2: Set Up Python Backend Virtual Environment
```powershell
# Create virtual environment inside backend
python -m venv backend\venv

# Activate virtual environment
backend\venv\Scripts\Activate.ps1

# Install backend dependencies
pip install -r backend\requirements.txt
```

### Step 3: Dataset Configuration & Model Training
The pipeline comes with a built-in multi-domain benchmark dataset that runs automatically out-of-the-box.

To train on the complete Kaggle **Fake and Real News Dataset** (approx. 44,000 articles):
1. Download `Fake.csv` and `True.csv` from Kaggle.
2. Place both CSVs in `c:\Users\asus\Downloads\fake-news-detection\dataset\`.
3. Execute the training pipeline:
```powershell
backend\venv\Scripts\python backend\ml\train.py
```
This trains both **Logistic Regression** and **Calibrated Passive Aggressive Classifier**, computes evaluation metrics, selects the best model, and outputs `fake_news_pipeline.joblib` and `evaluation_metrics.json`.

### Step 4: Start the FastAPI Backend Server
```powershell
backend\venv\Scripts\uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload
```
* Interactive Swagger API Documentation: `http://127.0.0.1:8000/api/docs`
* ReDoc API Documentation: `http://127.0.0.1:8000/api/redoc`

### Step 5: Start the React Frontend Development Server
In a new PowerShell terminal:
```powershell
cd c:\Users\asus\Downloads\fake-news-detection\frontend
npm install
npm run dev
```
* Open your browser at: `http://localhost:5173`

---

## 🧪 Running Automated Tests

Run the backend and ML test suite with Pytest:
```powershell
backend\venv\Scripts\pytest backend\tests -v
```

Tests cover:
* Health and Model Info API endpoints
* Input length validation (rejection of empty/short texts)
* Document upload handling (.txt extraction, rejection of invalid extensions)
* SSRF defense (blocking `localhost`, `127.0.0.1`, RFC 1918 private IPs, AWS metadata IPs)
* ML preprocessing determinism and negation preservation
* Inference reproducibility and confidence bounds ($0.0 \le \text{confidence} \le 1.0$)
* Database CRUD operations for prediction history

---

## 🛡️ Security & SSRF Protection
The URL extraction endpoint (`/api/extract-url`) enforces strict Server-Side Request Forgery (SSRF) countermeasures:
* Only `http` and `https` schemes are accepted.
* Domain names are resolved via `socket.getaddrinfo` to examine destination IP addresses.
* Connection attempts to `127.0.0.0/8`, `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `169.254.0.0/16`, IPv6 loopbacks (`::1`), and cloud metadata services are blocked before making socket connections.
* Every redirect hop is independently validated against SSRF rules.
* Response size limit (2 MB) and connection timeout (6 seconds) prevent denial-of-service.

---

## ⚖️ Limitations & Ethical Considerations
1. **Linguistic Stylometry vs. Truth:** Classifiers analyze writing style, sensationalism, and lexical patterns. An eloquently formulated falsehood or a satirical article may not be detected solely through vocabulary.
2. **Domain Shift:** News vocabulary evolves rapidly. Emerging world events post-training may result in lower classification confidence.
3. **Short Headlines:** Texts with fewer than 15 words contain limited lexical evidence and produce wider decision variance.
4. **Primary Verification Required:** Automated machine learning predictions should serve as educational tools and initial screening mechanisms rather than definitive arbiters of fact.

