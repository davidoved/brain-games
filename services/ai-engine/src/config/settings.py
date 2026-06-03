from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    environment: str = "development"
    openai_api_key: str | None = None
    anthropic_api_key: str | None = None
    redis_url: str = "redis://localhost:6379"
    api_secret: str = "dev-secret-change-in-production"

    class Config:
        env_file = ".env"
        env_prefix = "AI_"


settings = Settings()
