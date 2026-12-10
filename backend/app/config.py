from functools import lru_cache
from pydantic_settings import BaseSettings , SettingsConfigDict

class Settings(BaseSettings):
    GROQ_API_KEY: str
    GROQ_MODEL: str = "llama-3.3-70b-versatile"
    GROQ_FALLBACK_MODEL: str = "llama-3.1-8b-instant"
    ALLOWED_ORIGINS: str = "http://localhost:5173"
    CHAT_RATE_LIMIT: str = "20/minute"
    CANDIDATE_NAME: str = "Candidate"
    CANDIDATE_EMAIL: str = "contact@example.com"


    model_config = SettingsConfigDict(
        env_file = ".env",
        env_file_encoding = "utf-8",
        extra = "ignore"
    )

    @property
    def cors_origins(self) -> list[str]:
        return [
            origin.strip().rstrip("/")
            for origin in self.ALLOWED_ORIGINS.split(",")
            if origin.strip()
        ]


   
@lru_cache 
def get_settings() -> Settings:
    return Settings()
