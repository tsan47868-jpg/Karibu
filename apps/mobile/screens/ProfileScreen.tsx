import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from "react-native";
import BottomNav from "../components/BottomNav";
import { INK, MUTED, GLASS, GLASS_BORDER } from "../theme";

export default function ProfileScreen({ navigate }: any) {
  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Profile</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Demo User</Text>
          <Text style={styles.small}>+254 700 000 000</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Privacy & data</Text>
          <Text style={styles.small}>Your health data is protected. Manage consent and exports here.</Text>
        </View>
        <TouchableOpacity style={styles.btnGhost} onPress={() => navigate("bookings")}><Text style={styles.btnGhostText}>My bookings</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btnGhost} onPress={() => navigate("saved")}><Text style={styles.btnGhostText}>Saved places</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btnGhost} onPress={() => navigate("following")}><Text style={styles.btnGhostText}>Following</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btnGhost} onPress={() => navigate("settings")}><Text style={styles.btnGhostText}>Settings</Text></TouchableOpacity>
      </ScrollView>
      <BottomNav navigate={navigate} active="profile" />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f5f4ef" },
  scroll: { padding: 20, paddingTop: 56, paddingBottom: 120 },
  title: { fontSize: 24, fontWeight: "700", color: INK, marginBottom: 12 },
  card: { padding: 12, borderRadius: 20, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER, marginBottom: 12 },
  cardTitle: { fontWeight: "700", fontSize: 16, color: INK, marginBottom: 4 },
  small: { fontSize: 12.5, color: MUTED },
  btnGhost: { height: 44, borderRadius: 999, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER, alignItems: "center", justifyContent: "center", marginBottom: 8 },
  btnGhostText: { color: INK, fontWeight: "600" },
});
