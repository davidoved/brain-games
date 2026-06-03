import { useState, useCallback, useEffect } from 'react';

const REVIEWS_KEY = 'da_brain_reviews';

export function useReviews(gameId) {
  const [reviews, setReviews] = useState(() => {
    try {
      const all = JSON.parse(localStorage.getItem(REVIEWS_KEY) || '{}');
      return all[gameId] || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    setReviews(() => {
      try {
        const all = JSON.parse(localStorage.getItem(REVIEWS_KEY) || '{}');
        return all[gameId] || [];
      } catch {
        return [];
      }
    });
  }, [gameId]);

  const addReview = useCallback((rating, text, tags = []) => {
    const review = {
      id: `r_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      gameId,
      rating: Math.max(1, Math.min(5, rating)),
      text: text?.slice(0, 500) || '',
      tags: tags.slice(0, 3),
      author: 'אתה',
      avatar: '👤',
      timestamp: Date.now(),
      helpful: 0,
    };

    setReviews((prev) => {
      const updated = [review, ...prev];
      const all = JSON.parse(localStorage.getItem(REVIEWS_KEY) || '{}');
      all[gameId] = updated;
      localStorage.setItem(REVIEWS_KEY, JSON.stringify(all));
      return updated;
    });

    return review;
  }, [gameId]);

  const markHelpful = useCallback((reviewId) => {
    setReviews((prev) => {
      const updated = prev.map((r) =>
        r.id === reviewId ? { ...r, helpful: r.helpful + 1 } : r
      );
      const all = JSON.parse(localStorage.getItem(REVIEWS_KEY) || '{}');
      all[gameId] = updated;
      localStorage.setItem(REVIEWS_KEY, JSON.stringify(all));
      return updated;
    });
  }, [gameId]);

  const averageRating = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : '0.0';

  const ratingDistribution = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: reviews.filter((r) => r.rating === stars).length,
    pct: reviews.length ? (reviews.filter((r) => r.rating === stars).length / reviews.length) * 100 : 0,
  }));

  return { reviews, addReview, markHelpful, averageRating, ratingDistribution, total: reviews.length };
}
