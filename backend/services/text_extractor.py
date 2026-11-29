import io
import re
from typing import Tuple
from bs4 import BeautifulSoup
from pypdf import PdfReader


def extract_text_from_txt(file_bytes: bytes) -> Tuple[bool, str]:
    """Extract and decode text from TXT file bytes."""
    encodings = ["utf-8", "utf-8-sig", "latin-1", "cp1252"]
    for enc in encodings:
        try:
            text = file_bytes.decode(enc)
            text = text.strip()
            if not text:
                return False, "Uploaded TXT file is empty."
            return True, text
        except (UnicodeDecodeError, AttributeError):
            continue
    return False, "Could not decode text file. Ensure it is encoded in UTF-8 or standard ASCII."


def extract_text_from_pdf(file_bytes: bytes) -> Tuple[bool, str]:
    """
    Extract selectable text from PDF bytes.
    Detects scanned or image-only PDFs and provides a clear informative message.
    """
    try:
        reader = PdfReader(io.BytesIO(file_bytes))
        if len(reader.pages) == 0:
            return False, "PDF contains no pages."

        extracted_pages = []
        for i, page in enumerate(reader.pages):
            page_text = page.extract_text() or ""
            if page_text.strip():
                extracted_pages.append(page_text.strip())

        full_text = "\n\n".join(extracted_pages).strip()

        # Check if text is effectively empty or scanned
        if len(full_text) < 20:
            return False, (
                "Unable to extract selectable text from this PDF. "
                "The document may be scanned or image-only, which requires OCR. "
                "Please upload a text-based PDF or paste the article content manually."
            )

        return True, full_text
    except Exception as e:
        return False, f"Failed to parse PDF document: {str(e)}"


def extract_text_from_html(html_content: str) -> Tuple[bool, str, str]:
    """
    Extracts article title and clean body text from HTML.
    Removes boilerplate (scripts, styles, headers, footers, navbars, sidebars).
    Returns: (success, extracted_text, title)
    """
    try:
        soup = BeautifulSoup(html_content, "html.parser")

        # Extract title
        title = ""
        if soup.title and soup.title.string:
            title = soup.title.string.strip()

        # Remove irrelevant tags
        for element in soup(["script", "style", "nav", "footer", "header", "aside", "form", "svg", "button", "noscript"]):
            element.decompose()

        # Look for typical article container tags
        article_elem = soup.find("article") or soup.find("main") or soup.find("div", {"class": re.compile(r"(article|content|post-body|entry-content)", re.I)})

        target_container = article_elem if article_elem else soup.body or soup

        # Extract paragraphs
        paragraphs = target_container.find_all("p")
        cleaned_paragraphs = []
        for p in paragraphs:
            pt = p.get_text(separator=" ", strip=True)
            # Filter out very short UI texts
            if len(pt) > 30:
                cleaned_paragraphs.append(pt)

        if cleaned_paragraphs:
            body_text = "\n\n".join(cleaned_paragraphs)
        else:
            # Fallback to general text extraction
            body_text = target_container.get_text(separator="\n", strip=True)
            # Clean excessive newlines
            body_text = re.sub(r"\n{3,}", "\n\n", body_text)

        full_article = f"{title}\n\n{body_text}".strip() if title else body_text.strip()

        if len(full_article) < 50:
            return False, "Unable to extract article content. Please paste the article text manually.", title

        return True, full_article, title
    except Exception as e:
        return False, f"Unable to extract article content: {str(e)}", ""

