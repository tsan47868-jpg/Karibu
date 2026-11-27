import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Icon from "./Icon";

type Props = { navigate: (r: any, p?: any) => void; active: string };
export default function BottomNav({ navigate, active }: Props) {
  const items = [
    { key: "home", icon: "home", label: "Home" },
    { key: "search", icon: "search", label: "Search" },
    { key: "bookings", icon: "calendar", label: "Bookings" },
    { key: "saved", icon: "bookmark", label: "Saved" },
    { key: "profile", icon: "user", label: "Profile" },
  ];
  return (
    <View style={styles.nav}>
      {items.map((it) => (
        <TouchableOpacity key={it.key} style={styles.item} onPress={() => navigate(it.key)}>
          <Icon name={it.icon} size={22} color={active === it.key ? "#5be3a8" : "rgba(255,255,255,0.8)"} />
        </TouchableOpacity>
      ))}
      <TouchableOpacity style={styles.fab} onPress={() => navigate("emergency")}>
        <Icon name="emergency" size={24} color="#0b3b2e" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  nav: { position: "absolute", left: 16, right: 16, bottom: 18, height: 68, paddingHorizontal: 22, borderRadius: 34, flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: "rgba(11,59,46,0.88)", borderWidth: 1, borderColor: "rgba(255,255,255,0.18)", zIndex: 20 },
  item: { padding: 8 },
  icon: { fontSize: 20, color: "rgba(255,255,255,0.8)" },
  active: { color: "#5be3a8" },
  fab: { marginTop: -30, width: 62, height: 62, borderRadius: 31, alignItems: "center", justifyContent: "center", backgroundColor: "#2fcb8c", borderWidth: 4, borderColor: "rgba(255,255,255,0.7)" },
});