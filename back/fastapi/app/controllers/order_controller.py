from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import SessionLocal, engine, Base
from app.repositories.order_repository import OrderRepository
from app.services.order_service import OrderService
from app.schemas.order_schema import OrderCreate
router = APIRouter(prefix="/api/orders", tags=["orders"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/")
def create(order: OrderCreate, db: Session = Depends(get_db)):
    try:
        repo = OrderRepository(db)
        service = OrderService(repo)
        return service.create(order)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get("/")
def list_all(db: Session = Depends(get_db)):
    repo = OrderRepository(db)
    service = OrderService(repo)
    return service.list()


@router.delete("/{id}")
def delete(id: int, db: Session = Depends(get_db)):
    try:
        repo = OrderRepository(db)
        service = OrderService(repo)
        return service.delete(id)
    except Exception as e:
        raise HTTPException(status_code=404, detail=str(e))