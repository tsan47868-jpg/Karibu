import { StatusBar } from "expo-status-bar";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Easing,
  StyleSheet,
  Text,
  View,
} from "react-native";
import LoginScreen from "./screens/LoginScreen";
import SignupScreen from "./screens/SignupScreen";
import GetStartedScreen from "./screens/GetStartedScreen";
import HomeScreen from "./screens/HomeScreen";
import SearchScreen from "./screens/SearchScreen";
import PlaceDetailScreen from "./screens/PlaceDetailScreen";
import HotelBookingScreen from "./screens/HotelBookingScreen";
import PaymentScreen from "./screens/PaymentScreen";
import ClinicBookingScreen from "./screens/ClinicBookingScreen";
import BookingsScreen from "./screens/BookingsScreen";
import SavedScreen from "./screens/SavedScreen";
import FollowingScreen from "./screens/FollowingScreen";
import ProfileScreen from "./screens/ProfileScreen";
import EmergencyScreen from "./screens/EmergencyScreen";
import NotificationsScreen from "./screens/NotificationsScreen";
import ReviewScreen from "./screens/ReviewScreen";
import SettingsScreen from "./screens/SettingsScreen";
import { restoreSession } from "./auth";
import { hasStarted } from "./storage";
import { INK2 } from "./theme";

export type Route =
  | "login"
  | "signup"
  | "getStarted"
  | "home"
  | "search"
  | "place"
  | "bookHotel"
  | "payment"
  | "bookClinic"
  | "bookings"
  | "saved"
  | "following"
  | "profile"
  | "emergency"
  | "notifications"
  | "review"
  | "settings";

export default function App() {
  const [route, setRoute] = useState<Route>("login");
  const [restoring, setRestoring] = useState(true);
  const [params, setParams] = useState<any>({});
  const opacity = useMemo(() => new Animated.Value(1), []);
  const translateX = useMemo(() => new Animated.Value(0), []);

  useEffect(() => {
    let active = true;
    restoreSession()
      .then((user) => {
        if (!active) return;
        setRoute(user ? (hasStarted() ? "home" : "getStarted") : "login");
      })
      .catch(() => {
        if (active) setRoute("login");
      })
      .finally(() => {
        if (active) setRestoring(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const navigate = (r: Route, p?: any) => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 0, duration: 120, useNativeDriver: true }),
      Animated.timing(translateX, { toValue: -20, duration: 120, useNativeDriver: true }),
    ]).start(() => {
      setParams(p || {});
      setRoute(r);
      translateX.setValue(20);
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 220, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(translateX, { toValue: 0, duration: 220, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      ]).start();
    });
  };
  const goBack = () => navigate("home");

  const common = { navigate, params, goBack };

  if (restoring) {
    return (
      <View style={styles.restoring}>
        <View style={styles.restoringMark}>
          <ActivityIndicator color="#fff" />
        </View>
        <Text style={styles.restoringText}>Checking your Karibu account...</Text>
      </View>
    );
  }

  let screen = null;
  switch (route) {
    case "login": screen = <LoginScreen {...common} />; break;
    case "signup": screen = <SignupScreen {...common} />; break;
    case "getStarted": screen = <GetStartedScreen {...common} />; break;
    case "home": screen = <HomeScreen {...common} />; break;
    case "search": screen = <SearchScreen {...common} />; break;
    case "place": screen = <PlaceDetailScreen {...common} />; break;
    case "bookHotel": screen = <HotelBookingScreen {...common} />; break;
    case "payment": screen = <PaymentScreen {...common} />; break;
    case "bookClinic": screen = <ClinicBookingScreen {...common} />; break;
    case "bookings": screen = <BookingsScreen {...common} />; break;
    case "saved": screen = <SavedScreen {...common} />; break;
    case "following": screen = <FollowingScreen {...common} />; break;
    case "profile": screen = <ProfileScreen {...common} />; break;
    case "emergency": screen = <EmergencyScreen {...common} />; break;
    case "notifications": screen = <NotificationsScreen {...common} />; break;
    case "review": screen = <ReviewScreen {...common} />; break;
    case "settings": screen = <SettingsScreen {...common} />; break;
    default: screen = <LoginScreen {...common} />;
  }

  return (
    <View style={styles.root}>
      <Animated.View style={{ flex: 1, opacity, transform: [{ translateX }] }}>
        {screen}
      </Animated.View>
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f5f4ef" },
  restoring: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    backgroundColor: "#edf9f2",
  },
  restoringMark: {
    width: 58,
    height: 58,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: INK2,
  },
  restoringText: { fontSize: 13, fontWeight: "600", color: "#3f5e53" },
});
