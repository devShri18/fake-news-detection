import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from ml.predict import predict_news

queries = [
    "Pakistan is a hindu country",
    "modi ji is not prime minister",
    "modi ji is prime minister",
    "Cyclone Arnab highlights | Five killed in Andhra; Telangana extends support to Andhra for restoration",
    "shalinii is beautiful",
    "The United States Senate voted 69 to 30 on Tuesday to approve a landmark $1 trillion bipartisan infrastructure bill."
]

for q in queries:
    res = predict_news(q)
    print("=" * 60)
    print(f"INPUT: {q}")
    print(f"PREDICTION: {res['prediction']} ({int(res['confidence'] * 100)}% confidence)")
    print(f"ENGINE: {res['model_name']}")
    print(f"EXPLANATION: {res['explanation']}")

print("=" * 60)

