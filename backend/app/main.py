from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.database import Base, create_integrity_triggers, engine
from app.routers import auth, categories, goals, stats, transactions


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Create database tables and triggers when the API starts."""
    Base.metadata.create_all(bind=engine)
    create_integrity_triggers()
    yield


app = FastAPI(
    title=settings.app_name,
    description="API REST para gestionar dinero, movimientos, categorias, metas de ahorro y estadisticas.",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins(),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api")
app.include_router(categories.router, prefix="/api")
app.include_router(transactions.router, prefix="/api")
app.include_router(goals.router, prefix="/api")
app.include_router(stats.router, prefix="/api")


@app.get("/health", tags=["health"])
def health() -> dict[str, str]:
    """Return a simple health check used by deployment platforms."""
    return {"status": "ok", "service": settings.app_name}
