import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Icon from "../components/Icon";
import { markStarted } from "../storage";
import { INK, INK2, MUTED, GLASS, GLASS_BORDER } from "../theme";

const features = [
  { icon: "search", title: "Find care & stays nearby", body: "Verified hotels, clinics and hospitals around Kakuma." },
  { icon: "calendar", title: "Book in seconds", body: "Reserve a room or an appointment and pay with M-Pesa." },
  { icon: "bell", title: "Follow what matters", body: "Follow providers and service offers to get updates." },
];

export default function GetStartedScreen({ navigate }: any) {
  const start = () => {
    markStarted();
    navigate("home");
  };

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.brandRow}>
          <View style={styles.brandMark}><Icon name="building" size={18} color="#fff" /></View>
          <Text style={styles.brandName}>Karibu</Text>
          <View style={styles.brandChip}><Text style={styles.brandChipText}>Kakuma</Text></View>
        </View>

        <View style={styles.hero}>
          <View style={styles.heroBadge}>
            <Icon name="verified" size={15} color="#fff" />
            <Text style={styles.heroBadgeText}>Verified local providers</Text>
          </View>
          <Icon name="building" size={78} color="#fff" />
          <Text style={styles.heroCaption}>Care and stays, close to you.</Text>
        </View>

        <Text style={styles.title}>Welcome to Karibu</Text>
        <Text style={styles.subtitle}>Discover nearby places, book what you need, and keep your favourites in one place.</Text>

        <View style={{ gap: 10 }}>
          {features.map((f) => (
            <View key={f.title} style={styles.feature}>
              <View style={styles.featureIcon}><Icon name={f.icon} size={20} color={INK2} /></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.featureTitle}>{f.title}</Text>
                <Text style={styles.small}>{f.body}</Text>
              </View>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.primary} onPress={start}>
          <Text style={styles.primaryText}>Get Started</Text>
          <Icon name="chevron" size={19} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.skip} onPress={start}>
          <Text style={styles.skipText}>Skip intro</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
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
  primary: { marginTop: 22, height: 52, borderRadius: 999, backgroundColor: INK2, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
  primaryText: { color: "#fff", fontSize: 15, fontWeight: "700" },
  skip: { alignSelf: "center", paddingVertical: 14 },
  skipText: { fontSize: 13, fontWeight: "600", color: MUTED },
});
