from app.models.order import Order

class OrderRepository:

    def __init__(self, db):
        self.db = db

    def create(self, user_id, total):
        order = Order(user_id=user_id, total=total)
        self.db.add(order)
        self.db.commit()
        self.db.refresh(order)
        return order

    def list(self):
        return self.db.query(Order).order_by(Order.id.asc()).all()

    def delete(self, id):
        order = self.db.query(Order).filter(Order.id == id).first()
        if not order:
            return False
        self.db.delete(order)
        self.db.commit()
        return True