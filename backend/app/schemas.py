from typing import Literal
from pydantic import BaseModel, Field, field_validator, model_validator


class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(..., min_length=1, max_length=4000)

    @field_validator("content")
    @classmethod
    def strip_and_validate_content(cls, v: str) -> str:
        cleaned = v.strip()
        if not cleaned:
            raise ValueError("Message content cannot be empty or whitespace.")
        return cleaned

    @model_validator(mode="after")
    def check_role_length(self):
        if self.role == "user" and len(self.content) > 500:
            raise ValueError("User message cannot exceed 500 characters.")
        return self


class ChatRequest(BaseModel):
    messages: list[ChatMessage] = Field(..., min_length=1, max_length=10)

    @model_validator(mode="after")
    def ensure_last_message_is_user(self):
        if self.messages[-1].role != "user":
            raise ValueError("The last message in the conversation must be from 'user'.")
        return self