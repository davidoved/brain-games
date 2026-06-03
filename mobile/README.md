# דע — אפליקציית מובייל

אפליקציית React Native מלאה לאימון קוגניטיבי — 900+ מודולים מוחיים, משחקים ותוכן מדעי.

## תכונות

- **5 מסכים ראשיים**: בית, משחקים, אימון, מדע, פרופיל
- **ניווט פרימיום**: Bottom tabs עם glow effects + Stack navigation
- **עיצוב חשוך**: Glass morphism, gradients, animations
- **מסכי פרטים**: חלקי מוח, נגן משחקים
- **פרופיל מלא**: סטטיסטיקות, הישגים, הגדרות

## התקנה

```bash
cd mobile
npm install
npx expo start
```

## בנייה להפצה

```bash
# Android APK/AAB
npx eas build --platform android

# iOS (דרוש Mac)
npx eas build --platform ios
```

## מבנה פרויקט

```
mobile/
  App.tsx              — נקודת כניסה
  src/
    theme.ts           — צבעים, spacing, shadows
    navigation/
      AppNavigator.tsx — Bottom tabs + Stack
    screens/
      HomeScreen.tsx   — דף הבית עם hero + cards
      GamesScreen.tsx  — רשת משחקים
      TrainingScreen.tsx — תוכניות אימון
      ScienceScreen.tsx  — קטגוריות מדע
      ProfileScreen.tsx  — פרופיל + הישגים
      BrainDetailScreen.tsx — פרטי מוח
      GamePlayerScreen.tsx  — נגן משחקים
```
