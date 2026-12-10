from contextlib import asynccontextmanager
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from slowapi.errors import RateLimitExceeded

from app.config import get_settings
from app.routers import chat, health
from app.services.prompt import build_system_prompt

settings = get_settings()


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Validate and cache data/*.md system prompt at startup
    build_system_prompt()
    yield


app = FastAPI(
    title="Portfolio Ask-My-AI API",
    version="1.0.0",
    lifespan=lifespan,
)

app.state.limiter = chat.limiter


@app.exception_handler(RateLimitExceeded)
async def rate_limit_handler(request: Request, exc: RateLimitExceeded):
    return JSONResponse(
        status_code=429,
        content={"detail": "Too many requests. Please slow down."},
    )


app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)

@app.get("/")
def Home():
    return{
        "message" : "sab badhiya hai"
    }

app.include_router(health.router)
app.include_router(chat.router, prefix="/api")

