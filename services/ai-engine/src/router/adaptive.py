from fastapi import APIRouter
from pydantic import BaseModel
from typing import Literal

router = APIRouter()


class DifficultyRequest(BaseModel):
    user_id: str
    game_id: str
    current_elo: float
    last_result: Literal["win", "loss", "partial"]
    confidence: float = 0.5


class TrainingPlanRequest(BaseModel):
    user_id: str
    lpi_scores: dict
    weaknesses: list[str]
    available_games: list[dict]
    target_duration: int = 15


@router.post("/difficulty")
async def update_difficulty(request: DifficultyRequest):
    from ..services.adaptive import AdaptiveEngine
    engine = AdaptiveEngine()
    result = engine.calculate_difficulty_update(
        user_id=request.user_id,
        game_id=request.game_id,
        current_elo=request.current_elo,
        last_result=request.last_result,
        confidence=request.confidence,
    )
    return {"success": True, "data": result}


@router.post("/training-plan")
async def generate_training_plan(request: TrainingPlanRequest):
    from ..services.adaptive import AdaptiveEngine
    engine = AdaptiveEngine()
    plan = engine.generate_training_plan(
        user_id=request.user_id,
        lpi_scores=request.lpi_scores,
        weaknesses=request.weaknesses,
        available_games=request.available_games,
        target_duration=request.target_duration,
    )
    return {"success": True, "data": plan}
