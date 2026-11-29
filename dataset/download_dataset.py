"""
Dataset Downloader Utility
---------------------------
Helper utility to download public Fake News datasets or guide manual placement.
"""

import os
import sys

DATASET_DIR = os.path.dirname(os.path.abspath(__file__))
FAKE_CSV = os.path.join(DATASET_DIR, "Fake.csv")
TRUE_CSV = os.path.join(DATASET_DIR, "True.csv")


def check_dataset_status():
    has_fake = os.path.exists(FAKE_CSV)
    has_true = os.path.exists(TRUE_CSV)

    print("=" * 60)
    print(" Fake News Detection - Dataset Status Checker")
    print("=" * 60)
    print(f"Target directory: {DATASET_DIR}")
    print(f"  [+] Fake.csv : {'FOUND' if has_fake else 'NOT FOUND'}")
    print(f"  [+] True.csv : {'FOUND' if has_true else 'NOT FOUND'}")

    if has_fake and has_true:
        print("\n[OK] Kaggle Fake and Real News dataset is present.")
        print("You can run model training:")
        print("  python backend/ml/train.py")
    else:
        print("\n[INFO] External Kaggle CSV files not found.")
        print("The ML pipeline will automatically fall back to the built-in")
        print("curated benchmark dataset (backend/ml/benchmark_data.py).")
        print("To use the complete Kaggle dataset (approx 44,000 articles):")
        print("1. Visit https://www.kaggle.com/datasets/clmentbisaillon/fake-and-real-news-dataset")
        print("2. Download the archive and extract Fake.csv and True.csv into this folder.")
    print("=" * 60)


if __name__ == "__main__":
    check_dataset_status()

