import { useState } from "react";
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput } from "react-native";
import { getPlace, getRooms, formatKes } from "@karibu/shared";
import { loadBookings, saveBookings } from "../storage";
import BottomNav from "../components/BottomNav";
import { INK, INK2, MUTED, GLASS, GLASS_BORDER } from "../theme";

export default function HotelBookingScreen({ params, navigate, goBack }: any) {
  const place = getPlace(params?.place);
  const room = getRooms(params?.place).find((r: any) => r.id === params?.room);
  const [checkIn, setCheckIn] = useState("2026-12-01");
  const [checkOut, setCheckOut] = useState("2026-12-03");
  const [guests, setGuests] = useState(1);
  const nights = Math.max(1, (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86400000);
  const total = (room?.priceKes ?? 0) * nights;
  const deposit = Math.round(total * 0.3);

  const book = () => {
    const ref = "KRB-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    const booking: any = { id: ref, placeId: params?.place, placeName: place?.name ?? "", category: "hotel", status: "pending", startDate: checkIn, endDate: checkOut, amountKes: total, reference: ref };
    const cur = loadBookings();
    saveBookings([booking, ...cur]);
    // store pending payment in module-level? Use global
    (globalThis as any).__pendingPayment = { booking, deposit };
    navigate("payment");
  };

  if (!place || !room) return <View style={styles.root}><Text style={{ padding: 40 }}>Missing selection</Text></View>;

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <TouchableOpacity onPress={goBack}><Text style={styles.back}>← Back</Text></TouchableOpacity>
        <Text style={styles.title}>Book hotel</Text>
        <Text style={styles.small}>{place.name} · {room.name}</Text>
        <View style={styles.card}>
          <Text style={styles.label}>Check-in</Text>
          <TextInput value={checkIn} onChangeText={setCheckIn} style={styles.input} />
        </View>
        <View style={styles.card}>
          <Text style={styles.label}>Check-out</Text>
          <TextInput value={checkOut} onChangeText={setCheckOut} style={styles.input} />
        </View>
        <View style={styles.cardRow}>
          <Text style={styles.label}>Guests</Text>
          <View style={styles.stepper}>
            <TouchableOpacity style={styles.stepBtn} onPress={() => setGuests(Math.max(1, guests - 1))}><Text>−</Text></TouchableOpacity>
            <Text style={styles.stepVal}>{guests}</Text>
            <TouchableOpacity style={styles.stepBtn} onPress={() => setGuests(guests + 1)}><Text>+</Text></TouchableOpacity>
          </View>
        </View>
        <View style={styles.card}>
          <View style={styles.row}><Text>Nights</Text><Text style={styles.bold}>{nights}</Text></View>
          <View style={styles.row}><Text>Total</Text><Text style={styles.bold}>{formatKes(total)}</Text></View>
          <View style={styles.row}><Text>Deposit (30%)</Text><Text style={styles.bold}>{formatKes(deposit)}</Text></View>
        </View>
        <TouchableOpacity style={styles.btnPrimary} onPress={book}>
          <Text style={styles.btnPrimaryText}>Confirm & pay deposit</Text>
        </TouchableOpacity>
      </ScrollView>
      <BottomNav navigate={navigate} active="" />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f5f4ef" },
  scroll: { padding: 20, paddingTop: 56, paddingBottom: 120 },
  back: { fontWeight: "600", color: INK, marginBottom: 12 },
  title: { fontSize: 24, fontWeight: "700", color: INK, marginBottom: 4 },
  small: { fontSize: 12.5, color: MUTED, marginBottom: 12 },
  card: { padding: 12, borderRadius: 16, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER, marginBottom: 12 },
  cardRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 12, borderRadius: 16, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER, marginBottom: 12 },
  label: { fontSize: 12.5, color: MUTED, marginBottom: 4 },
  input: { padding: 8, borderRadius: 10, borderWidth: 1, borderColor: GLASS_BORDER, backgroundColor: "#fff" },
  stepper: { flexDirection: "row", alignItems: "center", gap: 8 },
  stepBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: GLASS, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: GLASS_BORDER },
  stepVal: { fontWeight: "700", fontSize: 16, color: INK, minWidth: 20, textAlign: "center" },
  row: { flexDirection: "row", justifyContent: "space-between", marginVertical: 2 },
  bold: { fontWeight: "700", color: INK },
  btnPrimary: { height: 52, borderRadius: 999, backgroundColor: INK2, alignItems: "center", justifyContent: "center", marginTop: 8 },
  btnPrimaryText: { color: "#fff", fontWeight: "700", fontSize: 14.5 },
});
