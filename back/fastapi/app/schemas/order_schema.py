from pydantic import BaseModel
from typing import List

class Item(BaseModel):
    product_id: int
    quantidade: int

class OrderCreate(BaseModel):
    user_id: int
    items: List[Item]