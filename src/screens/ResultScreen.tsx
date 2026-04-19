import React, { useCallback } from 'react';
import {
  View,
  ScrollView,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  useWindowDimensions,
  Text,
  Pressable,
  Share,
} from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS } from '../theme/colors';

import { ConfettiBurst } from '../components/ConfettiBurst';
import { VictoryBackground } from '../components/VictoryBackground';
import { ScoreText } from '../components/ScoreText';
import { ComboBadge } from '../components/ComboBadge';
import { RankSection } from '../components/RankSection';
import { StatsRow } from '../components/StatsRow';
import { RewardsCard } from '../components/RewardsCard';
import { ShareButton } from '../components/ShareButton';

type RootStackParamList = {
  Dashboard: undefined;
  Result: undefined;
};
type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Result'>;

const CARD_REVEAL_DURATION = 620;
const SCORE_COUNT_DURATION = 1800;
const SCORE_SETTLE_DURATION = 240;
const SCORE_TICK_DURATION = SCORE_COUNT_DURATION - SCORE_SETTLE_DURATION;
const SCORE_ENTER_DURATION = 520;
const SCORE_BOUNCE_DELAY = SCORE_TICK_DURATION - 140;
const COMBO_ENTRY_DELAY = SCORE_COUNT_DURATION - 80;
const RANK_REVEAL_DELAY = SCORE_COUNT_DURATION + 200;
const CONFETTI_DURATION = 1200;

export function ResultScreen() {
  const { height, width } = useWindowDimensions();
  const navigation = useNavigation<NavigationProp>();
  const progress = useSharedValue(0);
  const scoreValue = useSharedValue(0);
  const scoreScale = useSharedValue(0.92);
  const comboScale = useSharedValue(0);
  const flamePulse = useSharedValue(0);
  const rankProgress = useSharedValue(0);
  const confettiProgress = useSharedValue(0);

  const avgSpeedSeconds = 1.2;
  const accuracyPercent = 98;
  const comboCount = 7;
  const rank = 3;
  const rewardAmount = 450;
  const score = 2840;
  const totalPlayers = 1200;
  const scoreOvershoot = Math.round(Math.min(Math.max(score * 0.035, 36), 120));
  const rankEntranceOffset = Math.max(height * 0.44, 260);

  useFocusEffect(
    useCallback(() => {
      progress.value = 0;
      scoreValue.value = 0;
      scoreScale.value = 0.92;
      comboScale.value = 0;
      flamePulse.value = 0;
      rankProgress.value = 0;
      confettiProgress.value = 0;

      progress.value = withTiming(1, {
        duration: CARD_REVEAL_DURATION,
        easing: Easing.out(Easing.cubic),
      });

      scoreValue.value = withSequence(
        withTiming(score + scoreOvershoot, {
          duration: SCORE_TICK_DURATION,
          easing: Easing.out(Easing.cubic),
        }),
        withTiming(score, {
          duration: SCORE_SETTLE_DURATION,
          easing: Easing.out(Easing.quad),
        })
      );

      scoreScale.value = withSequence(
        withTiming(1, {
          duration: SCORE_ENTER_DURATION,
          easing: Easing.out(Easing.cubic),
        }),
        withDelay(
          SCORE_BOUNCE_DELAY,
          withSpring(1.05, {
            damping: 11,
            stiffness: 210,
            mass: 0.75,
          })
        ),
        withSpring(1, {
          damping: 14,
          stiffness: 190,
          mass: 0.8,
        })
      );

      comboScale.value = withDelay(
        COMBO_ENTRY_DELAY,
        withSequence(
          withSpring(1.15, {
            damping: 9,
            stiffness: 230,
            mass: 0.65,
          }),
          withSpring(1, {
            damping: 12,
            stiffness: 190,
            mass: 0.8,
          })
        )
      );

      flamePulse.value = withDelay(
        COMBO_ENTRY_DELAY + 160,
        withRepeat(
          withSequence(
            withTiming(1, {
              duration: 760,
              easing: Easing.inOut(Easing.ease),
            }),
            withTiming(0, {
              duration: 760,
              easing: Easing.inOut(Easing.ease),
            })
          ),
          -1,
          false
        )
      );

      rankProgress.value = withDelay(
        RANK_REVEAL_DELAY,
        withTiming(1, {
          duration: 520,
          easing: Easing.out(Easing.cubic),
        })
      );

      confettiProgress.value = withDelay(
        SCORE_COUNT_DURATION,
        withTiming(1, {
          duration: CONFETTI_DURATION,
          easing: Easing.out(Easing.cubic),
        })
      );

      return () => {
        cancelAnimation(progress);
        cancelAnimation(scoreValue);
        cancelAnimation(scoreScale);
        cancelAnimation(comboScale);
        cancelAnimation(flamePulse);
        cancelAnimation(rankProgress);
        cancelAnimation(confettiProgress);
      };
    }, [
      comboScale,
      confettiProgress,
      flamePulse,
      progress,
      rankProgress,
      score,
      scoreOvershoot,
      scoreScale,
      scoreValue,
    ])
  );

  const animatedCardStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(progress.value, [0, 1], [0, 1]),
      transform: [
        { translateY: interpolate(progress.value, [0, 1], [56, 0]) },
        { scale: interpolate(progress.value, [0, 1], [0.98, 1]) },
      ],
    };
  });

  const handleShare = useCallback(() => {
    void Share.share({
      title: 'Matiks Result',
      message: `I scored ${score.toLocaleString()} points with a ${comboCount}-combo streak and finished #${rank} of ${totalPlayers.toLocaleString()} on Matiks.`,
    });
  }, [comboCount, rank, score, totalPlayers]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <View style={styles.root}>
        <VictoryBackground progress={progress} />
        <ConfettiBurst height={height} progress={confettiProgress} width={width} />

        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            {
              minHeight: height,
              paddingTop: height * 0.29,
            },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View style={[styles.resultLayer, animatedCardStyle]}>
            <View style={styles.resultGlow} />

            <Text style={styles.eyebrow}>SESSION COMPLETE</Text>
            <ScoreText animatedValue={scoreValue} scale={scoreScale} value={score} />
            <ComboBadge comboCount={comboCount} entryScale={comboScale} flamePulse={flamePulse} />
            <RankSection
              progress={rankProgress}
              rank={rank}
              startingTranslateY={rankEntranceOffset}
              totalPlayers={totalPlayers}
            />
            <StatsRow accuracyPercent={accuracyPercent} avgSpeedSeconds={avgSpeedSeconds} />
            <RewardsCard rewardAmount={rewardAmount} />
            <ShareButton onPress={handleShare} />

            <Pressable hitSlop={10} style={styles.returnButton} onPress={() => navigation.navigate('Dashboard')}>
              <Text style={styles.returnButtonText}>RETURN TO DASHBOARD</Text>
            </Pressable>
          </Animated.View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgTop,
  },
  root: {
    flex: 1,
    backgroundColor: COLORS.bgTop,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
    paddingBottom: 28,
  },
  resultLayer: {
    borderRadius: 28,
    paddingHorizontal: 12,
    paddingTop: 18,
    paddingBottom: 10,
    gap: 18,
  },
  resultGlow: {
    position: 'absolute',
    top: 34,
    left: '12%',
    right: '12%',
    height: 220,
    borderRadius: 120,
    backgroundColor: 'rgba(188, 255, 206, 0.06)',
    shadowColor: COLORS.shadow,
    shadowOpacity: 0.38,
    shadowRadius: 86,
    shadowOffset: { width: 0, height: 0 },
  },
  eyebrow: {
    color: 'rgba(205, 243, 222, 0.72)',
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 3,
    marginTop: 8,
  },
  returnButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  returnButtonText: {
    color: 'rgba(205, 216, 235, 0.34)',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
});
