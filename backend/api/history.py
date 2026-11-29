from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from sqlalchemy import desc

from database.connection import get_db
from database.models import PredictionHistory
from schemas.history import HistoryItem, HistoryListResponse

router = APIRouter(tags=["History"])


@router.get("/history", response_model=HistoryListResponse)
def get_prediction_history(
    db: Session = Depends(get_db),
    limit: int = Query(50, ge=1, le=100),
    offset: int = Query(0, ge=0),
    filter_label: Optional[str] = Query(None, description="Filter by FAKE or REAL"),
    search: Optional[str] = Query(None, description="Search keyword in article text")
):
    query = db.query(PredictionHistory)

    if filter_label:
        query = query.filter(PredictionHistory.prediction == filter_label.upper())

    if search:
        query = query.filter(PredictionHistory.article_text.ilike(f"%{search}%"))

    total = query.count()
    records = query.order_by(desc(PredictionHistory.created_at)).offset(offset).limit(limit).all()

    items = []
    for r in records:
        preview = (r.article_text[:120] + "...") if len(r.article_text) > 120 else r.article_text
        items.append(
            HistoryItem(
                id=r.id,
                article_preview=preview,
                full_text=r.article_text,
                prediction=r.prediction,
                confidence=r.confidence,
                model_name=r.model_name,
                word_count=r.word_count,
                char_count=r.char_count,
                processing_time_ms=r.processing_time_ms,
                sentiment_label=r.sentiment_label,
                created_at=r.created_at.strftime("%Y-%m-%d %H:%M") if r.created_at else "",
            )
        )

    return HistoryListResponse(items=items, total=total)


@router.delete("/history/{record_id}")
def delete_history_item(record_id: int, db: Session = Depends(get_db)):
    record = db.query(PredictionHistory).filter(PredictionHistory.id == record_id).first()
    if not record:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="History record not found.")

    db.delete(record)
    db.commit()
    return {"success": True, "message": f"Record {record_id} deleted successfully."}


@router.delete("/history")
def clear_all_history(db: Session = Depends(get_db)):
    deleted_count = db.query(PredictionHistory).delete()
    db.commit()
    return {"success": True, "message": f"Cleared {deleted_count} records from history."}

