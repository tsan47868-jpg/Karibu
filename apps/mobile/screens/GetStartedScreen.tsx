import React, { useEffect, useState } from "react";
import { AccessibilityInfo, Animated, Easing, ScrollView, StyleSheet, Text, TouchableOpacity, View, useAnimatedValue } from "react-native";
import Icon from "../components/Icon";
import { markStarted } from "../storage";
import { INK, INK2, MUTED, GLASS, GLASS_BORDER } from "../theme";

const features = [
  { icon: "search", title: "Find care & stays nearby", body: "Verified hotels, clinics and hospitals around Kakuma." },
  { icon: "calendar", title: "Book in seconds", body: "Reserve a room or an appointment and pay with M-Pesa." },
  { icon: "bell", title: "Follow what matters", body: "Follow providers and service offers to get updates." },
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
            <View style={styles.brandChip}><Text style={styles.brandChipText}>Kakuma</Text></View>
          </View>
        </FadeIn>

        <FadeIn delay={70} reduceMotion={reduceMotion}>
          <View style={styles.hero}>
            <View style={styles.heroBadge}>
              <Icon name="verified" size={15} color="#fff" />
              <Text style={styles.heroBadgeText}>Verified local providers</Text>
            </View>
            <FloatingIcon reduceMotion={reduceMotion} />
            <Text style={styles.heroCaption}>Care and stays, close to you.</Text>
          </View>
        </FadeIn>

        <FadeIn delay={150} reduceMotion={reduceMotion}>
          <Text style={styles.title}>Welcome to Karibu</Text>
        </FadeIn>
        <FadeIn delay={210} reduceMotion={reduceMotion}>
          <Text style={styles.subtitle}>Discover nearby places, book what you need, and keep your favourites in one place.</Text>
        </FadeIn>

        <View style={{ gap: 10 }}>
          {features.map((f, i) => (
            <FadeIn key={f.title} delay={280 + i * 80} reduceMotion={reduceMotion}>
              <View style={styles.feature}>
                <View style={styles.featureIcon}><Icon name={f.icon} size={20} color={INK2} /></View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.featureTitle}>{f.title}</Text>
                  <Text style={styles.small}>{f.body}</Text>
                </View>
              </View>
            </FadeIn>
          ))}
        </View>

        <FadeIn delay={520} reduceMotion={reduceMotion} style={styles.ctaWrap}>
          <PressScale onPress={start} reduceMotion={reduceMotion} style={styles.primary}>
            <Text style={styles.primaryText}>Get Started</Text>
            <Icon name="chevron" size={19} color="#fff" />
          </PressScale>
        </FadeIn>
        <FadeIn delay={580} reduceMotion={reduceMotion}>
          <PressScale onPress={start} reduceMotion={reduceMotion} style={styles.skip}>
            <Text style={styles.skipText}>Skip intro</Text>
          </PressScale>
        </FadeIn>
      </ScrollView>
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

function FloatingIcon({ reduceMotion }: { reduceMotion: boolean }) {
  const y = useAnimatedValue(0);

  useEffect(() => {
    if (reduceMotion) { y.setValue(0); return undefined; }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(y, { toValue: -7, duration: 1700, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(y, { toValue: 0, duration: 1700, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [reduceMotion, y]);

  return (
    <Animated.View style={{ transform: [{ translateY: y }] }}>
      <Icon name="building" size={78} color="#fff" />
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
  scroll: { padding: 20, paddingTop: 56, paddingBottom: 36 },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 18 },
  brandMark: { width: 36, height: 36, borderRadius: 12, backgroundColor: INK2, alignItems: "center", justifyContent: "center" },
  brandName: { fontSize: 20, fontWeight: "700", color: INK, flex: 1 },
  brandChip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER },
  brandChipText: { fontSize: 12, fontWeight: "700", color: MUTED },
  hero: {
    height: 220,
    borderRadius: 28,
    backgroundColor: "#0b4a37",
    alignItems: "center",
    justifyContent: "center",
    gap: 14,
    marginBottom: 22,
  },
  heroBadge: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.18)" },
  heroBadgeText: { fontSize: 12, fontWeight: "700", color: "#fff" },
  heroCaption: { fontSize: 14, color: "rgba(255,255,255,0.92)", fontWeight: "600" },
  title: { fontSize: 27, fontWeight: "700", color: INK, marginBottom: 6 },
  subtitle: { fontSize: 14, lineHeight: 20, color: MUTED, marginBottom: 20 },
  feature: { flexDirection: "row", alignItems: "center", gap: 12, padding: 13, borderRadius: 20, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER },
  featureIcon: { width: 40, height: 40, borderRadius: 14, backgroundColor: "#dff6ea", alignItems: "center", justifyContent: "center" },
  featureTitle: { fontSize: 14, fontWeight: "700", color: INK },
  small: { fontSize: 12, lineHeight: 17, color: MUTED, marginTop: 2 },
  ctaWrap: { marginTop: 22 },
  primary: { height: 52, borderRadius: 999, backgroundColor: INK2, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
  primaryText: { color: "#fff", fontSize: 15, fontWeight: "700" },
  skip: { alignSelf: "center", paddingVertical: 14 },
  skipText: { fontSize: 13, fontWeight: "600", color: MUTED },
});
