from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel, HttpUrl
from services.ssrf_guard import safe_fetch_url
from services.text_extractor import extract_text_from_html

router = APIRouter(tags=["URL Extraction"])


class UrlExtractRequest(BaseModel):
    url: str


@router.post("/extract-url")
def extract_from_url(payload: UrlExtractRequest):
    target_url = payload.url.strip()

    if not (target_url.startswith("http://") or target_url.startswith("https://")):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid URL scheme. Only public http:// and https:// URLs are allowed."
        )

    # Fetch safely with SSRF protection
    success, html_or_error, status_reason = safe_fetch_url(target_url)

    if not success:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{status_reason}: {html_or_error}"
        )

    # Parse HTML content
    parsed_ok, extracted_text, title = extract_text_from_html(html_or_error)

    if not parsed_ok or len(extracted_text.strip()) < 30:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Unable to extract article content. Please paste the article text manually."
        )

    return {
        "success": True,
        "url": target_url,
        "title": title,
        "extracted_text": extracted_text,
        "word_count": len(extracted_text.split()),
        "char_count": len(extracted_text),
    }

