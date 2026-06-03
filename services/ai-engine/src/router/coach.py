from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Literal
import asyncio

from ..services.llm import LLMService
from ..services.prompts import COACH_SYSTEM_PROMPT, INSIGHT_SYSTEM_PROMPT

router = APIRouter()
llm = LLMService()


class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str


class ChatRequest(BaseModel):
    user_id: str
    messages: list[ChatMessage]
    context: dict | None = None


class InsightRequest(BaseModel):
    user_id: str
    period: Literal["session", "daily", "weekly", "monthly"]
    game_results: list[dict]
    lpi_scores: dict | None = None


@router.post("/chat")
async def coach_chat(request: ChatRequest):
    try:
        messages = [{"role": "system", "content": COACH_SYSTEM_PROMPT}]
        for msg in request.messages:
            messages.append({"role": msg.role, "content": msg.content})

        response = await llm.chat(
            messages=messages,
            temperature=0.7,
            max_tokens=500,
        )

        return {
            "success": True,
            "data": {
                "message": response,
                "type": "feedback",
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI service error: {str(e)}")


@router.post("/insight")
async def generate_insight(request: InsightRequest):
    try:
        prompt = f"""Analyze this user's cognitive training data and provide personalized insights.

Period: {request.period}
Game Results: {request.game_results}
LPI Scores: {request.lpi_scores}

{INSIGHT_SYSTEM_PROMPT}"""

        response = await llm.chat(
            messages=[{"role": "user", "content": prompt}],
            temperature=0.5,
            max_tokens=800,
        )

        return {
            "success": True,
            "data": {
                "summary": response,
                "period": request.period,
                "generated_at": asyncio.get_event_loop().time(),
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI service error: {str(e)}")
