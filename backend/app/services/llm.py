import json 
import logging
from collections.abc import AsyncGenerator
from groq import APIError , AsyncGroq
from app.config import get_settings
from app.schemas import ChatMessage
from app.services.prompt import build_system_prompt


logger = logging.getLogger(__name__)
settings = get_settings()

groq_client = AsyncGroq(api_key = settings.GROQ_API_KEY)

def _format_sse(payload: dict) -> str:
    return f"data: {json.dumps(payload)}\n\n"

async def _create_stream(model : str , formatted_messages: list[dict]):
    return await groq_client.chat.completions.create(
        model = model,
        messages = formatted_messages,
        stream = True,
        temperature = 0.3,
        max_tokens = 700,
    )



async def stream_chat_response(messages: list[ChatMessage]) -> AsyncGenerator[str, None]:
    formatted_messages = [
        {"role": "system", "content": build_system_prompt()},
        *[m.model_dump() for m in messages[-10:]],
    ]

    try:
        try:
            stream = await _create_stream(settings.GROQ_MODEL, formatted_messages)
        except APIError as primary_err:
            logger.warning(
                "Primary model %s failed (%s). Falling back to %s.",
                settings.GROQ_MODEL,
                primary_err,
                settings.GROQ_FALLBACK_MODEL,
            )
            stream = await _create_stream(settings.GROQ_FALLBACK_MODEL, formatted_messages)

        async for chunk in stream:
            if not chunk.choices:
                continue
            token = chunk.choices[0].delta.content
            if token:
                yield _format_sse({"token": token})

        yield _format_sse({"done": True})

    except Exception as exc:
        logger.error("LLM streaming error: %s", exc)
        yield _format_sse({"error": "Something went wrong. Please try again."})
