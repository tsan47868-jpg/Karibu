import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Linking } from "react-native";
import { places } from "@karibu/shared";
import BottomNav from "../components/BottomNav";
import Icon from "../components/Icon";
import { INK, INK2, MUTED, GLASS, GLASS_BORDER, DANGER } from "../theme";

export default function EmergencyScreen({ navigate, goBack }: any) {
  const emerg = places.filter((p: any) => p.category === "hospital" || p.category === "clinic");
  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <TouchableOpacity onPress={goBack}><Text style={styles.back}>← Back</Text></TouchableOpacity>
        <Text style={[styles.title, { color: DANGER }]}>Emergency</Text>
        <Text style={styles.small}>Call emergency services first.</Text>
        <View style={{ flexDirection: "row", gap: 10, marginVertical: 16 }}>
          <TouchableOpacity style={[styles.btnDanger, { flex: 1 }]} onPress={() => Linking.openURL("tel:999")}><Text style={styles.btnDangerText}>Call 999</Text></TouchableOpacity>
          <TouchableOpacity style={[styles.btnDanger, { flex: 1 }]} onPress={() => Linking.openURL("tel:112")}><Text style={styles.btnDangerText}>Call 112</Text></TouchableOpacity>
        </View>
        <Text style={styles.h2}>Nearby facilities</Text>
        {emerg.map((p: any) => (
          <TouchableOpacity key={p.id} style={styles.card} onPress={() => navigate("place", { id: p.id })}>
            <View style={[styles.thumbInner, { backgroundColor: p.category === "hospital" ? "#0a6ebd" : "#2fcb8c" }]}>
              <Icon name={p.category === "hospital" ? "shield" : "clinic"} size={20} color="#fff" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{p.name}</Text>
              <Text style={styles.small}>{p.address} · {p.distanceKm} km</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <BottomNav navigate={navigate} active="" />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f5f4ef" },
  scroll: { padding: 20, paddingTop: 56, paddingBottom: 120 },
  back: { fontWeight: "600", color: INK, marginBottom: 12 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 4 },
  small: { fontSize: 12.5, color: MUTED, marginTop: 2 },
  h2: { fontSize: 19, fontWeight: "700", color: INK, marginTop: 8, marginBottom: 8 },
  btnDanger: { height: 52, borderRadius: 999, backgroundColor: DANGER, alignItems: "center", justifyContent: "center" },
  btnDangerText: { color: "#fff", fontWeight: "700", fontSize: 14.5 },
  card: { flexDirection: "row", alignItems: "center", gap: 12, padding: 12, borderRadius: 20, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER, marginBottom: 10 },
  thumbInner: { width: 46, height: 46, borderRadius: 15, alignItems: "center", justifyContent: "center" },
  cardTitle: { fontWeight: "700", fontSize: 14, color: INK },
});
