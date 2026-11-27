import { useState, useEffect } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { formatKes } from "@karibu/shared";
import { loadBookings, saveBookings } from "../storage";
import BottomNav from "../components/BottomNav";
import { INK, INK2, MUTED } from "../theme";

export default function PaymentScreen({ navigate }: any) {
  const [status, setStatus] = useState<"pending" | "verified">("pending");
  const pending = (globalThis as any).__pendingPayment;
  useEffect(() => {
    const t = setTimeout(() => {
      setStatus("verified");
      if (pending) {
        const cur = loadBookings();
        const next = cur.map((b: any) => b.id === pending.booking.id ? { ...b, status: "confirmed" } : b);
        saveBookings(next);
        delete (globalThis as any).__pendingPayment;
      }
    }, 2500);
    return () => clearTimeout(t);
  }, []);
  return (
    <View style={styles.root}>
      <View style={styles.center}>
        <Text style={styles.title}>Payment</Text>
        {status === "pending" ? (
          <>
            <Text style={{ fontSize: 48, marginBottom: 12 }}>⏳</Text>
            <Text style={styles.small}>M-Pesa STK push sent. Enter your PIN.</Text>
            {pending && <Text style={styles.small}>Amount: {formatKes(pending.deposit)}</Text>}
          </>
        ) : (
          <>
            <Text style={{ fontSize: 48, marginBottom: 12 }}>✅</Text>
            <Text style={styles.success}>Payment verified</Text>
            {pending && <Text style={styles.small}>Reference: {pending.booking.reference}</Text>}
            <TouchableOpacity style={styles.btnPrimary} onPress={() => navigate("bookings")}>
              <Text style={styles.btnPrimaryText}>View my bookings</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
      <BottomNav navigate={navigate} active="" />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f5f4ef" },
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 20 },
  title: { fontSize: 24, fontWeight: "700", color: INK, marginBottom: 12 },
  small: { fontSize: 12.5, color: MUTED, marginTop: 4, textAlign: "center" },
  success: { fontWeight: "700", fontSize: 18, color: INK, marginBottom: 8 },
  btnPrimary: { height: 52, borderRadius: 999, backgroundColor: INK2, alignItems: "center", justifyContent: "center", marginTop: 16, paddingHorizontal: 24 },
  btnPrimaryText: { color: "#fff", fontWeight: "700", fontSize: 14.5 },
});
