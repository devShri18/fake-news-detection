import re
import string
from typing import List

# Words to preserve during preprocessing because they indicate deception or sentiment
PRESERVED_WORDS = {"not", "no", "never", "none", "cannot", "without", "against", "fake", "true", "hoax"}

# Common English stopwords excluding negation and key signals
BASIC_STOPWORDS = {
    "a", "about", "above", "after", "again", "all", "am", "an", "and", "any", "are",
    "as", "at", "be", "because", "been", "before", "being", "below", "between", "both",
    "but", "by", "could", "did", "do", "does", "doing", "down", "during", "each",
    "few", "for", "from", "further", "had", "has", "have", "having", "he", "her",
    "here", "hers", "herself", "him", "himself", "his", "how", "i", "if", "in",
    "into", "is", "it", "its", "itself", "just", "me", "more", "most", "my",
    "myself", "of", "off", "on", "once", "only", "or", "other", "ought", "our",
    "ours", "ourselves", "out", "over", "own", "same", "she", "should", "so",
    "some", "such", "than", "that", "the", "their", "theirs", "them", "themselves",
    "then", "there", "these", "they", "this", "those", "through", "to", "too",
    "under", "until", "up", "very", "was", "we", "were", "what", "when", "where",
    "which", "while", "who", "whom", "why", "with", "would", "you", "your", "yours"
} - PRESERVED_WORDS


def clean_text(text: str) -> str:
    """
    Standardized, reproducible preprocessing pipeline applied consistently
    to both training data and live inference requests.
    
    Steps:
    1. Check for null or empty input.
    2. Convert to lowercase.
    3. Strip HTML markup and tags.
    4. Remove URLs and web links.
    5. Remove email addresses.
    6. Normalize punctuation and remove non-alphanumeric noise while keeping word spaces.
    7. Remove excess whitespace.
    8. Filter common non-informative stopwords while preserving negation tokens.
    """
    if not text or not isinstance(text, str):
        return ""

    # 1. Lowercase
    cleaned = text.lower()

    # 2. Remove HTML tags
    cleaned = re.sub(r"<[^>]+>", " ", cleaned)

    # 3. Remove URLs
    cleaned = re.sub(r"https?://\S+|www\.\S+", " ", cleaned)

    # 4. Remove email addresses
    cleaned = re.sub(r"\S+@\S+", " ", cleaned)

    # 5. Remove numbers attached to letters, or isolated special characters
    # Keep standard punctuation spaces
    cleaned = re.sub(r"\[.*?\]", " ", cleaned)
    cleaned = re.sub(r"[^\w\s]", " ", cleaned)

    # 6. Normalize whitespace
    tokens = cleaned.split()

    # 7. Stopword removal (preserving critical negation and sentiment markers)
    filtered_tokens: List[str] = [t for t in tokens if len(t) > 1 and (t not in BASIC_STOPWORDS)]

    return " ".join(filtered_tokens)

