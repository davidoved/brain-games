import asyncio
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config.settings import settings
from .router.coach import router as coach_router
from .router.adaptive import router as adaptive_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    print(f"AI Engine starting in {settings.environment} mode")
    yield
    # Shutdown
    print("AI Engine shutting down")


app = FastAPI(
    title="Da Brain AI Engine",
    description="AI Coach and Adaptive Difficulty Engine",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"] if settings.environment == "development" else ["https://daakademya.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(coach_router, prefix="/coach", tags=["AI Coach"])
app.include_router(adaptive_router, prefix="/adaptive", tags=["Adaptive Engine"])


@app.get("/health")
async def health_check():
    return {"status": "ok"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8001, reload=settings.environment == "development")
