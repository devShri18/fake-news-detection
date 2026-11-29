import re
from typing import Dict, Any, List
from collections import Counter

# Standard common English stopwords for descriptive statistics
STOPWORDS = {
    "a", "about", "above", "after", "again", "against", "all", "am", "an", "and", "any", "are", "aren't",
    "as", "at", "be", "because", "been", "before", "being", "below", "between", "both", "but", "by",
    "can't", "cannot", "could", "couldn't", "did", "didn't", "do", "does", "doesn't", "doing", "don't",
    "down", "during", "each", "few", "for", "from", "further", "had", "hadn't", "has", "hasn't", "have",
    "haven't", "having", "he", "he'd", "he'll", "he's", "her", "here", "here's", "hers", "herself", "him",
    "himself", "his", "how", "how's", "i", "i'd", "i'll", "i'm", "i've", "if", "in", "into", "is", "isn't",
    "it", "it's", "its", "itself", "let's", "me", "more", "most", "mustn't", "my", "myself", "no", "nor",
    "not", "of", "off", "on", "once", "only", "or", "other", "ought", "our", "ours", "ourselves", "out",
    "over", "own", "same", "shan't", "she", "she'd", "she'll", "she's", "should", "shouldn't", "so", "some",
    "such", "than", "that", "that's", "the", "their", "theirs", "them", "themselves", "then", "there",
    "there's", "these", "they", "they'd", "they'll", "they're", "they've", "this", "those", "through", "to",
    "too", "under", "until", "up", "very", "was", "wasn't", "we", "we'd", "we'll", "we're", "we've", "were",
    "weren't", "what", "what's", "when", "when's", "where", "where's", "which", "while", "who", "who's",
    "whom", "why", "why's", "with", "won't", "would", "wouldn't", "you", "you'd", "you'll", "you're",
    "you've", "your", "yours", "yourself", "yourselves", "said", "also", "would", "one", "two", "could"
}

# Positive and negative sentiment words lexicon
POSITIVE_WORDS = {
    "good", "great", "excellent", "positive", "fortunate", "correct", "superior", "reliable",
    "truth", "true", "honest", "verified", "confirmed", "success", "successful", "progress",
    "peace", "support", "benefit", "growth", "achievement", "breakthrough", "safe", "stable",
    "honor", "praise", "vital", "constructive", "valid", "accuracy", "credible"
}

NEGATIVE_WORDS = {
    "bad", "terrible", "poor", "negative", "unfortunate", "wrong", "inferior", "unreliable",
    "fake", "false", "hoax", "conspiracy", "lie", "lies", "deceit", "fraud", "scam", "danger",
    "threat", "crisis", "illegal", "corrupt", "scandal", "disaster", "shocking", "bombshell",
    "collapse", "fear", "hate", "attack", "outrage", "sham", "exposed", "panic"
}


def compute_text_statistics(text: str) -> Dict[str, Any]:
    """Compute word count, character count, sentences, and avg word length."""
    words = re.findall(r"\b[A-Za-z0-9'-]+\b", text)
    total_words = len(words)
    total_chars = len(text)

    # Sentences: split on period, exclamation, question mark
    sentences = [s.strip() for s in re.split(r"[.!?]+", text) if s.strip()]
    sentence_count = max(1, len(sentences))

    word_lengths = [len(w) for w in words]
    avg_word_length = round(sum(word_lengths) / max(1, total_words), 1)

    return {
        "total_words": total_words,
        "total_chars": total_chars,
        "sentence_count": sentence_count,
        "avg_word_length": avg_word_length,
    }


def compute_word_frequencies(text: str, top_n: int = 8) -> List[Dict[str, Any]]:
    """Compute top word frequencies excluding stopwords for visualization."""
    words = re.findall(r"\b[a-zA-Z]{3,}\b", text.lower())
    filtered_words = [w for w in words if w not in STOPWORDS]
    counts = Counter(filtered_words).most_common(top_n)
    return [{"word": word, "count": count} for word, count in counts]


def compute_sentiment(text: str) -> Dict[str, Any]:
    """Compute basic sentiment polarity and subjectivity score."""
    tokens = re.findall(r"\b[a-zA-Z]+\b", text.lower())
    pos_count = sum(1 for w in tokens if w in POSITIVE_WORDS)
    neg_count = sum(1 for w in tokens if w in NEGATIVE_WORDS)

    total_eval = pos_count + neg_count
    if total_eval == 0:
        return {"label": "NEUTRAL", "score": 0.0, "subjectivity": 0.1}

    score = (pos_count - neg_count) / total_eval
    subjectivity = round(min(1.0, (total_eval / max(10, len(tokens))) * 5), 2)

    if score > 0.15:
        label = "POSITIVE"
    elif score < -0.15:
        label = "NEGATIVE"
    else:
        label = "NEUTRAL"

    return {
        "label": label,
        "score": round(score, 2),
        "subjectivity": subjectivity,
    }

