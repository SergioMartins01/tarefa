from fastapi import FastAPI
from app.controllers import order_controller
from fastapi.middleware.cors import CORSMiddleware
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(order_controller.router)

@app.get("/")
def root():
    return {"msg": "Orders Service rodando 🚀"}