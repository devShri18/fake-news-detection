# Machine Learning & Natural Language Processing Methodology

## 1. Natural Language Processing Pipeline

Machine learning classifiers cannot process unstructured text strings directly. Our system uses a multi-stage NLP pipeline to transform raw articles into numerical feature spaces.

### Step 1: Preprocessing & Normalization
```
Raw Article Text
      │
      ▼
1. Lowercase Transformation
      │
      ▼
2. HTML & URL Stripping (regex)
      │
      ▼
3. Punctuation & Digit Sanitization
      │
      ▼
4. Negation-Aware Stopword Removal (preserves 'not', 'no', 'never')
      │
      ▼
Normalized Token Stream
```

### Step 2: TF-IDF Vectorization
The Term Frequency-Inverse Document Frequency (TF-IDF) algorithm reflects the relative informational importance of a word in a specific article compared to the broader news corpus.

The sublinear term frequency is computed as:
$$TF(t, d) = 1 + \log(f_{t, d}) \quad \text{if } f_{t, d} > 0$$

The inverse document frequency is defined as:
$$IDF(t, D) = \log\left(\frac{1 + |D|}{1 + |\{d \in D : t \in d\}|}\right) + 1$$

Features are evaluated across unigrams and bigrams:
$$(1, 2)\text{-grams: } \text{"breaking"}, \text{"news"}, \text{"breaking news"}$$

---

## 2. Classification Algorithms

### Model 1: Logistic Regression (L2 Regularized)
Logistic regression computes the posterior probability of the binary label $y \in \{0, 1\}$ (where $1 = \text{FAKE}$, $0 = \text{REAL}$):

$$P(y=1 | x) = \sigma(w^T x + b) = \frac{1}{1 + e^{-(w^T x + b)}}$$

- **Optimization:** Limited-memory BFGS (L-BFGS).
- **Interpretability:** The learned weight vector $w$ maps directly back to the TF-IDF feature vocabulary, enabling exact coefficient attribution:
  - High positive weights ($w_i > 0$) signify terms strongly indicative of **FAKE** news.
  - High negative weights ($w_i < 0$) signify terms strongly indicative of **REAL** news.

### Model 2: Calibrated Passive-Aggressive Classifier (PAC)
The Passive-Aggressive algorithm is a large-margin online learning technique. For each training sample $(x_t, y_t)$, if the margin $y_t (\mathbf{w}_t \cdot x_t) \ge 1$, the model is *passive* ($w_{t+1} = w_t$). If violated, the model *aggressively* updates weights:

$$\mathbf{w}_{t+1} = \mathbf{w}_t + \frac{\max(0, 1 - y_t (\mathbf{w}_t \cdot x_t))}{\|x_t\|^2 + \frac{1}{2C}} y_t x_t$$

#### Probability Calibration via Platt Sigmoids
Raw PAC scores represent geometric margin distances rather than valid posterior probabilities. We employ **Platt Scaling** via `CalibratedClassifierCV(method='sigmoid', cv=3)` to fit a logistic calibration model over holdout cross-validation folds:

$$P(\text{Fake} | f(x)) = \frac{1}{1 + \exp(A \cdot f(x) + B)}$$

---

## 3. Explainable AI: Feature Attribution

For every user prediction, the backend extracts the localized contribution of each word present in the input:

$$\text{Contribution}(i) = x_i \cdot w_i$$

Where:
- $x_i$ is the TF-IDF weight of word $i$ in the current document.
- $w_i$ is the model's global coefficient for word $i$.

The top positive terms and top negative terms are surfaced directly in the frontend dashboard.

