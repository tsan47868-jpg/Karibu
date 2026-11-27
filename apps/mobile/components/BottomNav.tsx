import { useEffect, useRef, useState } from "react";
import { Animated, View, TouchableOpacity, StyleSheet } from "react-native";
import Icon from "./Icon";

type Props = { navigate: (r: any, p?: any) => void; active: string };
export default function BottomNav({ navigate, active }: Props) {
  const [indicatorX] = useState(() => new Animated.Value(0));
  const [flash] = useState(() => new Animated.Value(0));
  const centers = useRef<Record<string, number>>({});
  const hasInitialPosition = useRef(false);
  const navigationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [indicatorVisible, setIndicatorVisible] = useState(Boolean(active));

  const items = [
    { key: "home", icon: "home", label: "Home" },
    { key: "search", icon: "search", label: "Search" },
    { key: "bookings", icon: "calendar", label: "Bookings" },
    { key: "saved", icon: "bookmark", label: "Saved" },
    { key: "profile", icon: "user", label: "Profile" },
  ];

  useEffect(() => () => {
    if (navigationTimer.current) clearTimeout(navigationTimer.current);
  }, []);

  const measure = (key: string, x: number, width: number) => {
    const center = x + width / 2;
    centers.current[key] = center;
    if (key === active && !hasInitialPosition.current) {
      indicatorX.setValue(center - 23);
      hasInitialPosition.current = true;
    }
  };

  const select = (key: string) => {
    setIndicatorVisible(true);

    const center = centers.current[key];
    if (center !== undefined) {
      Animated.spring(indicatorX, {
        toValue: center - 23,
        useNativeDriver: true,
        stiffness: 360,
        damping: 27,
        mass: 0.7,
      }).start();
      flash.setValue(0);
      Animated.timing(flash, { toValue: 1, duration: 620, useNativeDriver: true }).start();
    }

    if (navigationTimer.current) clearTimeout(navigationTimer.current);
    navigationTimer.current = setTimeout(() => navigate(key), 230);
  };

  const flashScale = flash.interpolate({ inputRange: [0, 1], outputRange: [0.72, 1.55] });
  const flashOpacity = flash.interpolate({ inputRange: [0, 0.18, 1], outputRange: [0, 0.8, 0] });

  return (
    <View style={styles.nav}>
      {items.map((it) => (
        <TouchableOpacity
          key={it.key}
          style={styles.item}
          onLayout={(event) => {
            const { x, width } = event.nativeEvent.layout;
            measure(it.key, x, width);
          }}
          onPress={() => select(it.key)}
          accessibilityRole="button"
          accessibilityLabel={it.label}
          accessibilityState={{ selected: active === it.key }}
        >
          <Icon name={it.icon} size={22} color={active === it.key ? "#5be3a8" : "rgba(255,255,255,0.8)"} />
        </TouchableOpacity>
      ))}
      <TouchableOpacity
        style={styles.fab}
        onLayout={(event) => {
          const { x, width } = event.nativeEvent.layout;
          measure("emergency", x, width);
        }}
        onPress={() => select("emergency")}
        accessibilityRole="button"
        accessibilityLabel="Emergency"
      >
        <Icon name="emergency" size={24} color="#0b3b2e" />
      </TouchableOpacity>
      <Animated.View
        pointerEvents="none"
        style={[
          styles.flash,
          {
            opacity: flashOpacity,
            transform: [{ translateX: Animated.subtract(indicatorX, 9) }, { scale: flashScale }],
          },
        ]}
      />
      {indicatorVisible && (
        <Animated.View
          pointerEvents="none"
          style={[styles.indicator, { transform: [{ translateX: indicatorX }] }]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  nav: { position: "absolute", left: 16, right: 16, bottom: 18, height: 68, paddingHorizontal: 22, borderRadius: 34, flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: "rgba(11,59,46,0.88)", borderWidth: 1, borderColor: "rgba(255,255,255,0.18)", zIndex: 20 },
  item: { width: 40, height: 46, alignItems: "center", justifyContent: "center" },
  fab: { marginTop: -30, width: 62, height: 62, borderRadius: 31, alignItems: "center", justifyContent: "center", backgroundColor: "#2fcb8c", borderWidth: 4, borderColor: "rgba(255,255,255,0.7)" },
  flash: { position: "absolute", left: 0, top: 2, width: 64, height: 64, borderRadius: 32, borderWidth: 2, borderColor: "rgba(91,227,168,0.9)", zIndex: 22 },
  indicator: { position: "absolute", left: 0, top: 11, width: 46, height: 46, borderRadius: 23, borderWidth: 2, borderColor: "#5be3a8", backgroundColor: "rgba(91,227,168,0.12)", zIndex: 23 },
});