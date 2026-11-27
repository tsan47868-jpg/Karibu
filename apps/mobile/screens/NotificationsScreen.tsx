import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from "react-native";
import BottomNav from "../components/BottomNav";
import { INK, INK2, MUTED, GLASS, GLASS_BORDER } from "../theme";

const notes = [
  { title: "Booking confirmed", body: "Your appointment at Hope Clinic is confirmed.", time: "2h ago" },
  { title: "Payment received", body: "M-Pesa payment verified.", time: "1d ago" },
  { title: "Reminder", body: "Check-in tomorrow at Kakuma Gardens Hotel.", time: "2d ago" },
];

export default function NotificationsScreen({ goBack, navigate }: any) {
  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <TouchableOpacity onPress={goBack}><Text style={styles.back}>← Back</Text></TouchableOpacity>
        <Text style={styles.title}>Notifications</Text>
        {notes.map((n, i) => (
          <View key={i} style={styles.card}>
            <Text style={styles.cardTitle}>{n.title}</Text>
            <Text style={styles.small}>{n.body}</Text>
            <Text style={[styles.small, { color: MUTED, marginTop: 4 }]}>{n.time}</Text>
          </View>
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
  title: { fontSize: 24, fontWeight: "700", color: INK, marginBottom: 12 },
  card: { padding: 12, borderRadius: 20, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER, marginBottom: 10 },
  cardTitle: { fontWeight: "700", fontSize: 14, color: INK },
  small: { fontSize: 12.5, color: MUTED, marginTop: 2 },
});
