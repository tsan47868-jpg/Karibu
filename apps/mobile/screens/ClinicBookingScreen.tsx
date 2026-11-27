import { useState } from "react";
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput } from "react-native";
import { getPlace, getDoctors, getServices, formatKes } from "@karibu/shared";
import { loadBookings, saveBookings } from "../storage";
import BottomNav from "../components/BottomNav";
import { INK, INK2, MUTED, GLASS, GLASS_BORDER } from "../theme";

export default function ClinicBookingScreen({ params, navigate, goBack }: any) {
  const place = getPlace(params?.place);
  const service = getServices(params?.place).find((s: any) => s.id === params?.service);
  const doctors = getDoctors(params?.place);
  const [doctor, setDoctor] = useState(doctors[0]?.id ?? "");
  const [date, setDate] = useState("2026-12-02");
  const [time, setTime] = useState("10:00");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pay, setPay] = useState("mpesa");

  const book = () => {
    const ref = "KRB-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    const booking: any = { id: ref, placeId: params?.place, placeName: place?.name ?? "", category: "clinic", status: "confirmed", startDate: `${date} ${time}`, amountKes: service?.priceKes ?? 0, reference: ref };
    const cur = loadBookings();
    saveBookings([booking, ...cur]);
    navigate("bookings");
  };

  if (!place || !service) return <View style={styles.root}><Text style={{ padding: 40 }}>Missing selection</Text></View>;

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <TouchableOpacity onPress={goBack}><Text style={styles.back}>← Back</Text></TouchableOpacity>
        <Text style={styles.title}>Book appointment</Text>
        <Text style={styles.small}>{place.name} · {service.name}</Text>
        <View style={styles.card}>
          <Text style={styles.label}>Doctor</Text>
          <View style={{ gap: 6, marginTop: 4 }}>
            {doctors.map((d: any) => (
              <TouchableOpacity key={d.id} style={[styles.option, doctor === d.id && styles.optionActive]} onPress={() => setDoctor(d.id)}>
                <Text style={[styles.optionText, doctor === d.id && styles.optionTextActive]}>{d.name} — {d.specialty}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={styles.card}>
          <Text style={styles.label}>Date</Text>
          <TextInput value={date} onChangeText={setDate} style={styles.input} />
        </View>
        <View style={styles.card}>
          <Text style={styles.label}>Time</Text>
          <TextInput value={time} onChangeText={setTime} style={styles.input} />
        </View>
        <View style={styles.card}>
          <Text style={styles.label}>Patient name</Text>
          <TextInput value={name} onChangeText={setName} style={styles.input} />
        </View>
        <View style={styles.card}>
          <Text style={styles.label}>Phone</Text>
          <TextInput value={phone} onChangeText={setPhone} style={styles.input} />
        </View>
        <View style={styles.card}>
          <Text style={styles.label}>Payment</Text>
          <View style={{ flexDirection: "row", gap: 8, marginTop: 6 }}>
            {["mpesa", "facility"].map((p) => (
              <TouchableOpacity key={p} style={[styles.chip, pay === p && styles.chipActive]} onPress={() => setPay(p)}>
                <Text style={[styles.chipText, pay === p && styles.chipTextActive]}>{p === "mpesa" ? "M-Pesa" : "Pay at facility"}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={styles.cardRow}>
          <Text>Fee</Text>
          <Text style={styles.bold}>{formatKes(service.priceKes)}</Text>
        </View>
        <TouchableOpacity style={[styles.btnPrimary, (!name || !phone) && { opacity: 0.5 }]} onPress={book} disabled={!name || !phone}>
          <Text style={styles.btnPrimaryText}>Confirm appointment</Text>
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
  chip: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 999, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER },
  chipActive: { backgroundColor: INK2, borderColor: INK2 },
  chipText: { fontSize: 12.5, fontWeight: "600", color: INK },
  chipTextActive: { color: "#fff" },
  option: { padding: 10, borderRadius: 12, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER },
  optionActive: { backgroundColor: INK2, borderColor: INK2 },
  optionText: { color: INK, fontWeight: "600" },
  optionTextActive: { color: "#fff" },
  bold: { fontWeight: "700", color: INK },
  btnPrimary: { height: 52, borderRadius: 999, backgroundColor: INK2, alignItems: "center", justifyContent: "center", marginTop: 8 },
  btnPrimaryText: { color: "#fff", fontWeight: "700", fontSize: 14.5 },
});
