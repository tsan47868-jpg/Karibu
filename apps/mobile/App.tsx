import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import { Animated, Easing, StyleSheet, View } from "react-native";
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
import { hasStarted } from "./storage";

export type Route = "getStarted" | "home" | "search" | "place" | "bookHotel" | "payment" | "bookClinic" | "bookings" | "saved" | "following" | "profile" | "emergency" | "notifications" | "review" | "settings";

export default function App() {
  const [route, setRoute] = useState<Route>(() => (hasStarted() ? "home" : "getStarted"));
  const [params, setParams] = useState<any>({});
  const opacity = useMemo(() => new Animated.Value(1), []);
  const translateX = useMemo(() => new Animated.Value(0), []);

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

  let screen = null;
  switch (route) {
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
    default: screen = <HomeScreen {...common} />;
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

const styles = StyleSheet.create({ root: { flex: 1, backgroundColor: "#f5f4ef" } });