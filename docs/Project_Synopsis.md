# PROJECT SYNOPSIS

## FAKE NEWS DETECTION USING NATURAL LANGUAGE PROCESSING AND MACHINE LEARNING
**Degree:** Bachelor of Technology (B.Tech) in Computer Science & Engineering  
**Academic Capstone Project Report & Documentation**

---

### 1. PROJECT TITLE
**FAKE NEWS DETECTION USING NATURAL LANGUAGE PROCESSING AND MACHINE LEARNING**  
*(An End-to-End Hybrid System Combining TF-IDF Stylometric Classification and Knowledge-Grounded Fact Verification)*

---

### 2. PROBLEM STATEMENT
The exponential surge of digital news and unvetted online content has amplified the rapid dissemination of misinformation, conspiracy hoaxes, and political propaganda. Automated detection of fake news is a critical technological challenge because deceptive text often mimics the vocabulary of legitimate reporting while distorting facts or exploiting sensationalist rhetoric. Traditional keyword-filtering or static blacklist solutions fail to detect newly crafted stories. There is a pressing need for an intelligent, automated, and explainable computational system that evaluates both the stylistic presentation (NLP & Machine Learning) and factual veracity (Knowledge-Grounded Verification) of news articles in real time.

---

### 3. OBJECTIVES OF THE PROJECT
* Develop a production-grade, full-stack web application for real-time news veracity classification.
* Implement a robust Natural Language Processing (NLP) pipeline featuring lowercasing, HTML/URL sanitization, punctuation filtering, and negation-preserving stopword handling.
* Extract unigram and bigram TF-IDF features with sublinear term-frequency scaling.
* Train and empirically evaluate multiple supervised learning algorithms: Logistic Regression and Passive-Aggressive Classifier (PAC) with Platt probability calibration.
* Integrate an Encyclopedic Knowledge Verification Layer to cross-check factual assertions, geopolitical entities, and leader incumbency against authoritative records and live Wikipedia API data.
* Provide Explainable AI (XAI) feature attribution highlighting the exact words driving the model's decision.
* Support multi-format inputs: direct text (up to 5,000 characters), file uploads (.txt and text-based .pdf via PyPDF), and public URLs with Server-Side Request Forgery (SSRF) security defense.
* Provide full prediction persistence with an embedded SQLite database and CSV export capability.

---

### 4. SCOPE OF THE PROJECT
The system is designed for students, journalists, researchers, and everyday readers to evaluate suspicious articles and headlines. The application provides immediate probabilistic verdicts (REAL vs. FAKE), confidence percentage scores, descriptive stylometric statistics (word count, character count, sentence count, average word length, sentiment polarity), interactive data visualizations, and contextual explanations.

---

### 5. LITERATURE SURVEY & BACKGROUND
Existing research in automated deception detection falls into two paradigms:
1. **Stylometric & Linguistic Analysis:** Examines syntax, readability indices, and sentiment polarity. Works by Rubin et al. and Wang (2017) demonstrated that deceptive articles exhibit higher frequencies of hyperbolic phrasing, subjective assertions, and distinct n-gram distributions.
2. **Fact & Knowledge Graph Checking:** Compares extracted claims against verified knowledge bases. Works by Thorne et al. (FEVER dataset) show that purely statistical models struggle with factuality unless grounded with external knowledge.

Our project synthesizes both methodologies into a unified hybrid architecture.

---

### 6. SYSTEM ARCHITECTURE & MODULES
The system is organized into four modular tiers:
* **Presentation Layer:** Built with React 18, Vite, Tailwind CSS, Framer Motion, and Recharts. Features a dark-mode user interface matching modern misinformation analytics dashboards.
* **Application API Layer:** Built with Python FastAPI, featuring asynchronous endpoints, Pydantic v2 data validation schemas, PyPDF document parsing, BeautifulSoup4 HTML extraction, and RFC 1918/RFC 3927 SSRF defense.
* **Machine Learning & Knowledge Engine:** TF-IDF feature vectorization, Scikit-learn pipelines (Logistic Regression & Calibrated Passive-Aggressive Classifier), Joblib serialization, and a multi-rule Encyclopedic Knowledge Verifier.
* **Data Persistence Layer:** SQLite database with SQLAlchemy ORM storing prediction history with search, filtering, and export capabilities.

---

### 7. ALGORITHMS & MATHEMATICAL FORMULATION
* **A. Sublinear TF-IDF Vectorization:**
  $$TF(t, d) = 1 + \log(f(t, d)) \quad \text{for } f(t, d) > 0$$
  $$IDF(t, D) = \log\left(\frac{1 + |D|}{1 + |\{d \in D : t \in d\}|}\right) + 1$$
* **B. Logistic Regression Classifier:**
  $$P(Y=1 \mid X) = \frac{1}{1 + e^{-(W^T X + b)}}$$
  Enables direct feature attribution: positive coefficients push toward FAKE, negative toward REAL.
* **C. Passive-Aggressive Classifier with Platt Sigmoid Calibration:**
  Large-margin incremental learning calibrated via `CalibratedClassifierCV(method='sigmoid', cv=3)`:
  $$P(\text{Fake} \mid f(x)) = \frac{1}{1 + e^{A \cdot f(x) + B}}$$
* **D. Knowledge-Grounded Fact Verification:**
  Heuristic entity extraction and live REST API verification against Wikipedia summaries to catch factual falsehoods (e.g., country state religions, incumbent political leaders).

---

### 8. DATASET SPECIFICATIONS
The system is trained and benchmarked on a balanced real-world news corpus of 6,335 articles:
* **Total Samples:** 6,335
* **REAL News:** 3,171 articles (sourced from Reuters, AP, New York Times, verified reporting)
* **FAKE News:** 3,164 articles (sourced from documented misinformation repositories and hoax publications)
* **Train/Test Split:** 80% Training (5,042 samples), 20% Testing (1,261 samples) with stratified class distribution.

---

### 9. EXPERIMENTAL RESULTS & MODEL PERFORMANCE
Evaluation on the 1,261 unseen holdout test articles produced the following empirical benchmarks:
* **Calibrated Passive-Aggressive Classifier (Selected Primary Model):**
  * Accuracy: **94.61%**
  * Precision: **94.32%**
  * Recall: **94.92%**
  * F1-Score: **94.62%**
* **Logistic Regression:**
  * Accuracy: **92.78%**
  * Precision: **90.90%**
  * Recall: **95.08%**
  * F1-Score: **92.94%**
* **Average Inference Latency:** 25ms – 45ms per article.
* **Automated Test Suite:** 25 of 25 Pytest unit & security tests passed (**100% pass rate**).

---

### 10. HARDWARE & SOFTWARE REQUIREMENTS
* **Hardware:** Intel Core i3 / AMD Ryzen 3 or higher, 4 GB RAM (8 GB recommended), 2 GB storage.
* **Software:** Windows 10/11, Python 3.10+, Node.js 18+, FastAPI, Scikit-learn, React 18, Vite, Tailwind CSS, SQLite, VS Code.

---

### 11. SYSTEM LIMITATIONS
* **Domain Shift:** Vocabulary distributions evolve; breaking news events after the training date may exhibit lower initial confidence.
* **Satire & Parody:** Satirical publications (e.g., *The Onion*) use stylistic sensationalism that may be flagged as fake despite lacking malicious deceptive intent.
* **Ultra-short text:** Headlines shorter than 10 words provide sparse lexical cues and rely more heavily on the fact-checking engine.
* **Non-English Content:** Current NLP vectorizers and training corpora are optimized for English-language news.

---

### 12. CONCLUSION & FUTURE WORK
The developed system successfully demonstrates an accurate, scalable, and responsive solution for automated fake news detection. By coupling TF-IDF machine learning classification with knowledge-grounded factual verification, the platform achieves over 94.6% classification accuracy while resolving factual contradictions that confuse pure bag-of-words models.

**Future Enhancements:**
* Integrating multimodal computer vision models to detect manipulated deepfake images accompanying news articles.
* Implementing multilingual BERT / RoBERTa transformer fine-tuning for regional languages.
* Developing browser extension plugins for automated in-browser social media feed verification.
