import React, { useEffect, useState } from "react";
import { AccessibilityInfo, Animated, Easing, ScrollView, StyleSheet, Text, TouchableOpacity, View, useAnimatedValue } from "react-native";
import Icon from "../components/Icon";
import { markStarted } from "../storage";
import { INK, INK2, MUTED, GLASS, GLASS_BORDER } from "../theme";

const benefits = [
  { icon: "verified", label: "Verified" },
  { icon: "location", label: "Nearby" },
  { icon: "phone", label: "M-Pesa" },
];

export default function GetStartedScreen({ navigate }: any) {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => { if (active) setReduceMotion(enabled); })
      .catch(() => undefined);
    const subscription = AccessibilityInfo.addEventListener("reduceMotionChanged", (enabled) => {
      if (active) setReduceMotion(enabled);
    });
    return () => { active = false; subscription.remove(); };
  }, []);

  const start = () => {
    markStarted();
    navigate("home");
  };

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <FadeIn delay={0} reduceMotion={reduceMotion}>
          <View style={styles.brandRow}>
            <View style={styles.brandMark}><Icon name="building" size={18} color="#fff" /></View>
            <Text style={styles.brandName}>Karibu</Text>
            <View style={styles.brandChip}>
              <Icon name="location" size={13} color={MUTED} />
              <Text style={styles.brandChipText}>Kakuma</Text>
            </View>
          </View>
        </FadeIn>

        <FadeIn delay={70} reduceMotion={reduceMotion}>
          <View style={styles.hero}>
            <View style={styles.heroBadge}>
              <Icon name="verified" size={15} color="#fff" />
              <Text style={styles.heroBadgeText}>LOCAL CARE, MADE SIMPLE</Text>
            </View>
            <HeroIllustration />
            <Text style={styles.heroTitle}>Care & stays,{"\n"}closer to home.</Text>
            <Text style={styles.heroCaption}>Find trusted places around Kakuma.</Text>
          </View>
        </FadeIn>

        <FadeIn delay={150} reduceMotion={reduceMotion}>
          <View style={styles.intro}>
            <Text style={styles.title}>Your next step starts here.</Text>
            <Text style={styles.subtitle}>Discover nearby hotels and health services, then book with confidence.</Text>
          </View>
        </FadeIn>

        <FadeIn delay={250} reduceMotion={reduceMotion}>
          <View style={styles.benefits}>
            {benefits.map((benefit) => (
              <View key={benefit.label} style={styles.benefit}>
                <Icon name={benefit.icon} size={15} color={INK2} />
                <Text style={styles.benefitText}>{benefit.label}</Text>
              </View>
            ))}
          </View>
        </FadeIn>

        <FadeIn delay={330} reduceMotion={reduceMotion} style={styles.ctaWrap}>
          <PressScale onPress={start} reduceMotion={reduceMotion} style={styles.primary}>
            <Text style={styles.primaryText}>Get started</Text>
            <Icon name="chevron" size={19} color="#fff" />
          </PressScale>
        </FadeIn>
        <FadeIn delay={390} reduceMotion={reduceMotion}>
          <PressScale onPress={start} reduceMotion={reduceMotion} style={styles.skip}>
            <Text style={styles.skipText}>Explore Karibu</Text>
          </PressScale>
        </FadeIn>
      </ScrollView>
    </View>
  );
}

function HeroIllustration() {
  return (
    <View style={styles.illustration}>
      <View style={styles.orbit} />
      <View style={[styles.placeCard, styles.hotelCard]}>
        <View style={styles.placeIcon}><Icon name="hotel" size={22} color="#fff" /></View>
        <Text style={styles.placeLabel}>STAYS</Text>
      </View>
      <View style={[styles.placeCard, styles.careCard]}>
        <View style={styles.placeIcon}><Icon name="clinic" size={22} color="#fff" /></View>
        <Text style={styles.placeLabel}>HEALTH</Text>
      </View>
      <View style={styles.verifiedCard}>
        <Icon name="check" size={14} color={INK2} />
        <Text style={styles.verifiedText}>Trusted nearby</Text>
      </View>
    </View>
  );
}

function FadeIn({ delay = 0, reduceMotion, style, children }: { delay?: number; reduceMotion: boolean; style?: any; children: React.ReactNode }) {
  const progress = useAnimatedValue(reduceMotion ? 1 : 0);

  useEffect(() => {
    if (reduceMotion) { progress.setValue(1); return undefined; }
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration: 460,
      delay,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [delay, progress, reduceMotion]);

  const translateY = progress.interpolate({ inputRange: [0, 1], outputRange: [14, 0] });
  return (
    <Animated.View style={[style, { opacity: progress, transform: [{ translateY }] }]}>
      {children}
    </Animated.View>
  );
}

function PressScale({ onPress, reduceMotion, style, children }: { onPress: () => void; reduceMotion: boolean; style?: any; children: React.ReactNode }) {
  const scale = useAnimatedValue(1);

  const animate = (to: number) => {
    if (reduceMotion) { scale.setValue(to); return; }
    Animated.spring(scale, { toValue: to, useNativeDriver: true, stiffness: 420, damping: 26, mass: 0.6 }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <TouchableOpacity activeOpacity={0.86} onPressIn={() => animate(0.97)} onPressOut={() => animate(1)} onPress={onPress} style={style}>
        {children}
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f5f4ef" },
  scroll: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 54, paddingBottom: 24 },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 18 },
  brandMark: { width: 36, height: 36, borderRadius: 12, backgroundColor: INK2, alignItems: "center", justifyContent: "center" },
  brandName: { fontSize: 20, fontWeight: "700", color: INK, flex: 1 },
  brandChip: { flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 11, paddingVertical: 7, borderRadius: 999, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER },
  brandChipText: { fontSize: 11, fontWeight: "700", color: MUTED },
  hero: {
    minHeight: 390,
    borderRadius: 30,
    backgroundColor: "#0b4a37",
    padding: 22,
    overflow: "hidden",
    marginBottom: 20,
  },
  heroBadge: { alignSelf: "flex-start", flexDirection: "row", alignItems: "center", gap: 7, paddingHorizontal: 11, paddingVertical: 7, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.14)" },
  heroBadgeText: { fontSize: 10, fontWeight: "700", color: "#fff", letterSpacing: 0.8 },
  illustration: { height: 168, marginTop: 10, marginBottom: 8, justifyContent: "center", alignItems: "center" },
  orbit: { position: "absolute", width: 152, height: 152, borderRadius: 76, backgroundColor: "rgba(91,227,168,0.16)", right: 12, top: 6 },
  placeCard: { position: "absolute", width: 112, height: 116, borderRadius: 22, padding: 13, justifyContent: "space-between", backgroundColor: "rgba(255,255,255,0.16)", borderWidth: 1, borderColor: "rgba(255,255,255,0.22)" },
  hotelCard: { left: 18, top: 19, transform: [{ rotate: "-7deg" }] },
  careCard: { right: 23, top: 29, transform: [{ rotate: "7deg" }] },
  placeIcon: { width: 42, height: 42, borderRadius: 15, backgroundColor: "rgba(255,255,255,0.2)", alignItems: "center", justifyContent: "center" },
  placeLabel: { fontSize: 10, letterSpacing: 1.1, fontWeight: "700", color: "rgba(255,255,255,0.9)" },
  verifiedCard: { position: "absolute", bottom: 5, alignSelf: "center", flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, paddingVertical: 9, borderRadius: 14, backgroundColor: "#fff", shadowColor: "#000", shadowOpacity: 0.12, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 5 },
  verifiedText: { fontSize: 11, color: INK, fontWeight: "700" },
  heroTitle: { fontSize: 31, lineHeight: 35, fontWeight: "700", letterSpacing: -0.8, color: "#fff", marginTop: 3 },
  heroCaption: { fontSize: 13, color: "rgba(255,255,255,0.76)", fontWeight: "500", marginTop: 7 },
  intro: { marginBottom: 15 },
  title: { fontSize: 20, fontWeight: "700", color: INK, marginBottom: 5, letterSpacing: -0.3 },
  subtitle: { fontSize: 13, lineHeight: 19, color: MUTED },
  benefits: { flexDirection: "row", gap: 8, marginBottom: 4 },
  benefit: { flex: 1, minHeight: 38, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 5, borderRadius: 14, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER },
  benefitText: { fontSize: 10, fontWeight: "700", color: INK2 },
  ctaWrap: { marginTop: 18 },
  primary: { height: 52, borderRadius: 999, backgroundColor: INK2, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
  primaryText: { color: "#fff", fontSize: 15, fontWeight: "700" },
  skip: { alignSelf: "center", paddingVertical: 12 },
  skipText: { fontSize: 12, fontWeight: "700", color: MUTED },
});
