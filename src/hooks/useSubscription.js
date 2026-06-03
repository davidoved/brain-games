import { useState, useEffect, useMemo } from 'react';

const TIER_FEATURES = {
  free: {
    gamesPerDay: 3,
    aiCoach: false,
    detailedAnalytics: false,
    trainingPlans: false,
    familyProfiles: 1,
    apiAccess: false,
    dataExport: false,
    offlineMode: 'limited',
    adFree: false,
  },
  premium: {
    gamesPerDay: Infinity,
    aiCoach: true,
    detailedAnalytics: true,
    trainingPlans: true,
    familyProfiles: 1,
    apiAccess: false,
    dataExport: 'csv',
    offlineMode: 'full',
    adFree: true,
  },
  pro: {
    gamesPerDay: Infinity,
    aiCoach: true,
    detailedAnalytics: true,
    trainingPlans: true,
    familyProfiles: 5,
    apiAccess: true,
    dataExport: 'csv+json+pdf',
    offlineMode: 'full',
    adFree: true,
  },
  enterprise: {
    gamesPerDay: Infinity,
    aiCoach: true,
    detailedAnalytics: true,
    trainingPlans: true,
    familyProfiles: Infinity,
    apiAccess: true,
    dataExport: 'all',
    offlineMode: 'full',
    adFree: true,
  },
};

export function useSubscription() {
  const [tier, setTier] = useState(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return user.subscriptionTier || 'free';
  });

  useEffect(() => {
    const handleStorage = () => {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      setTier(user.subscriptionTier || 'free');
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const features = useMemo(() => TIER_FEATURES[tier] || TIER_FEATURES.free, [tier]);

  const canAccess = (feature) => {
    return !!features[feature];
  };

  const checkGamesLimit = (playedToday) => {
    if (features.gamesPerDay === Infinity) return true;
    return playedToday < features.gamesPerDay;
  };

  return {
    tier,
    features,
    canAccess,
    checkGamesLimit,
    isPremium: tier === 'premium' || tier === 'pro' || tier === 'enterprise',
    isPro: tier === 'pro' || tier === 'enterprise',
  };
}
