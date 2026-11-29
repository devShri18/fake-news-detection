# Fake News Detection Datasets

This directory holds the training datasets for the Fake News Detection System.

## Supported Formats

### Option 1: Kaggle "Fake and Real News Dataset" (Recommended)
This popular dataset by Clément Bisaillon contains two CSV files:
- `Fake.csv`: Articles labeled as fake news (title, text, subject, date)
- `True.csv`: Articles labeled as real news (title, text, subject, date)

**Download Instructions:**
1. Download from Kaggle: [Fake and Real News Dataset](https://www.kaggle.com/datasets/clmentbisaillon/fake-and-real-news-dataset)
2. Extract the downloaded archive.
3. Place `Fake.csv` and `True.csv` directly into this `dataset/` folder:
   ```
   dataset/
   ├── Fake.csv
   ├── True.csv
   └── README.md
   ```
4. Run the training script:
   ```powershell
   backend\venv\Scripts\python backend\ml\train.py
   ```

### Option 2: Single CSV File (`news.csv`)
You can also place any news CSV dataset here with column headers:
- `title` (optional): Headline of the news
- `text`: Full body text of the article
- `label`: Label indicating veracity (`FAKE` / `REAL` or `1` / `0`)

### Option 3: Built-in Curated Benchmark Dataset
If no external CSV is placed in this directory, the training pipeline automatically initializes with our curated multi-domain benchmark dataset (`backend/ml/benchmark_data.py`), enabling complete end-to-end training, evaluation, calibration, and prediction verification out-of-the-box!

