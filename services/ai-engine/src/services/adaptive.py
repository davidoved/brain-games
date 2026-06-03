import random
from typing import Literal


class AdaptiveEngine:
    def calculate_difficulty_update(
        self,
        user_id: str,
        game_id: str,
        current_elo: float,
        last_result: Literal["win", "loss", "partial"],
        confidence: float = 0.5,
    ) -> dict:
        k_factor = 20 * confidence
        expected = 1 / (1 + 10 ** ((500 - current_elo) / 400))

        if last_result == "win":
            actual = 1.0
        elif last_result == "loss":
            actual = 0.0
        else:
            actual = 0.5

        new_elo = current_elo + k_factor * (actual - expected)
        new_elo = max(100, min(2000, new_elo))
        difficulty_level = max(1, min(100, round((new_elo - 100) / 1900 * 100)))

        return {
            "user_id": user_id,
            "game_id": game_id,
            "new_elo": round(new_elo, 2),
            "difficulty_level": difficulty_level,
            "confidence": confidence,
        }

    def generate_training_plan(
        self,
        user_id: str,
        lpi_scores: dict,
        weaknesses: list[str],
        available_games: list[dict],
        target_duration: int = 15,
    ) -> dict:
        # Prioritize weakness areas
        prioritized_domains = weaknesses[:3] if weaknesses else ["memory", "attention", "speed"]
        exercises = []
        remaining_time = target_duration

        for domain in prioritized_domains:
            if remaining_time <= 0:
                break
            # Pick a game targeting this domain
            candidates = [g for g in available_games if domain in g.get("domains", [])]
            if candidates:
                game = random.choice(candidates)
                duration = min(5, remaining_time)
                exercises.append({
                    "game_id": game["id"],
                    "target_domain": domain,
                    "target_duration": duration,
                    "target_difficulty": self._suggest_difficulty(lpi_scores.get(domain, 500)),
                })
                remaining_time -= duration

        return {
            "user_id": user_id,
            "exercises": exercises,
            "estimated_duration": target_duration - remaining_time,
            "target_domains": prioritized_domains,
        }

    def _suggest_difficulty(self, lpi_score: float) -> int:
        if lpi_score < 400:
            return random.randint(1, 30)
        elif lpi_score < 600:
            return random.randint(25, 55)
        elif lpi_score < 800:
            return random.randint(50, 80)
        else:
            return random.randint(75, 100)
