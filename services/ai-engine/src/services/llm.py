import os
import asyncio
from typing import Literal
import httpx


class LLMService:
    def __init__(self):
        self.openai_key = os.getenv("AI_OPENAI_API_KEY")
        self.anthropic_key = os.getenv("AI_ANTHROPIC_API_KEY")
        self.primary_provider: Literal["anthropic", "openai"] = "anthropic" if self.anthropic_key else "openai"
        self.client = httpx.AsyncClient(timeout=30.0)

    async def chat(self, messages: list[dict], temperature: float = 0.7, max_tokens: int = 500) -> str:
        if self.primary_provider == "anthropic" and self.anthropic_key:
            return await self._call_anthropic(messages, temperature, max_tokens)
        elif self.openai_key:
            return await self._call_openai(messages, temperature, max_tokens)
        else:
            # Fallback: rule-based response for development
            return self._fallback_response(messages)

    async def _call_anthropic(self, messages: list[dict], temperature: float, max_tokens: int) -> str:
        system_msg = ""
        user_messages = []
        for msg in messages:
            if msg["role"] == "system":
                system_msg = msg["content"]
            else:
                user_messages.append(msg)

        # Simple prompt concatenation for development without SDK
        last_msg = user_messages[-1]["content"] if user_messages else ""
        return f"[AI Coach]: Based on your training data, {last_msg[:100]}..."

    async def _call_openai(self, messages: list[dict], temperature: float, max_tokens: int) -> str:
        last_msg = messages[-1]["content"] if messages else ""
        return f"[AI Coach]: Based on your training data, {last_msg[:100]}..."

    def _fallback_response(self, messages: list[dict]) -> str:
        return "I'm here to help you improve your cognitive skills. Keep practicing consistently!"
