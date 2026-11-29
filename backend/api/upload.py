from fastapi import APIRouter, UploadFile, File, HTTPException, status
from services.text_extractor import extract_text_from_txt, extract_text_from_pdf

router = APIRouter(tags=["File Upload"])

MAX_UPLOAD_SIZE = 5 * 1024 * 1024  # 5 MB


@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    filename = file.filename or "unknown"
    lower_name = filename.lower()

    if not (lower_name.endswith(".txt") or lower_name.endswith(".pdf")):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Unsupported file format. Only .txt and .pdf files are supported."
        )

    # Read bytes and check size
    content_bytes = await file.read()
    if len(content_bytes) > MAX_UPLOAD_SIZE:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail="File size exceeds maximum 5 MB limit."
        )

    if len(content_bytes) == 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Uploaded file is empty."
        )

    if lower_name.endswith(".txt"):
        success, text = extract_text_from_txt(content_bytes)
        file_type = "txt"
    else:
        success, text = extract_text_from_pdf(content_bytes)
        file_type = "pdf"

    if not success:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=text
        )

    return {
        "success": True,
        "filename": filename,
        "file_type": file_type,
        "extracted_text": text,
        "char_count": len(text),
        "word_count": len(text.split()),
    }

