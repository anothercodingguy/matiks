# Matiks Animated Score Reveal

This project implements the Matiks UI Developer Intern assignment: an animated post-game score reveal screen in React Native (Expo) using Reanimated primitives and a Skia confetti bonus.

## What is included

- Animated score reveal with numeric tick-up and slight overshoot before settling
- Combo streak badge with bounce entry and looping flame pulse
- Rank reveal staggered after the score animation
- Share CTA with looping shimmer and press feedback
- Bonus confetti burst using `@shopify/react-native-skia`

## Run it

```bash
npm install
npm run start
```

Useful commands:

```bash
npm run android
npm run ios
npx tsc --noEmit
npx expo export --platform android
```

## Reanimated Version Note

The assignment asks for Reanimated 3. This submission stays on Expo SDK 55 / React Native 0.83, which runs on the New Architecture by default. On this stack, the current compatible Reanimated line is Reanimated 4 rather than Reanimated 3.

The implementation still uses the requested Reanimated primitives and animation model from the brief:

- `useSharedValue`
- `withTiming`
- `withSpring`
- `withSequence`
- `withRepeat`
- `withDelay`

So while the package major version is `4.x` for platform compatibility, the animation approach and APIs used match the intended assignment requirements.
