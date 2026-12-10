from fastapi import APIRouter, Request
from fastapi.responses import StreamingResponse
from slowapi import Limiter
from slowapi.util import get_remote_address

from app.config import get_settings
from app.schemas import ChatRequest
from app.services.llm import stream_chat_response

settings = get_settings()
limiter = Limiter(key_func=get_remote_address)
router = APIRouter(tags=["Chat"])


@router.post("/chat")
@limiter.limit(settings.CHAT_RATE_LIMIT)
async def chat(request: Request, body: ChatRequest):
    return StreamingResponse(
        stream_chat_response(body.messages),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )