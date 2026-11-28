import { useState } from "react";
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Switch } from "react-native";
import BottomNav from "../components/BottomNav";
import { authErrorMessage, signOutCustomer } from "../auth";
import { INK, INK2, MUTED, GLASS, GLASS_BORDER, DANGER } from "../theme";

export default function SettingsScreen({ navigate, goBack }: any) {
  const [push, setPush] = useState(true);
  const [email, setEmail] = useState(false);
  const [sms, setSms] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const logout = async () => {
    setError("");
    setBusy(true);
    try {
      await signOutCustomer();
    } catch (logoutError) {
      setError(authErrorMessage(logoutError, "Signed out locally, but the server could not be reached."));
    } finally {
      setBusy(false);
      navigate("login");
    }
  };

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <TouchableOpacity onPress={goBack}><Text style={styles.back}>← Back</Text></TouchableOpacity>
        <Text style={styles.title}>Settings</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Upgrade</Text>
          <Text style={styles.small}>Get Premium for ad-free experience and priority support.</Text>
          <TouchableOpacity style={styles.btnPrimary} onPress={() => {}}>
            <Text style={styles.btnPrimaryText}>Upgrade to Premium</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Notifications</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Push notifications</Text>
            <Switch value={push} onValueChange={setPush} trackColor={{ true: INK2 }} />
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Email updates</Text>
            <Switch value={email} onValueChange={setEmail} trackColor={{ true: INK2 }} />
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>SMS reminders</Text>
            <Switch value={sms} onValueChange={setSms} trackColor={{ true: INK2 }} />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Privacy & data</Text>
          <Text style={styles.small}>Manage consent, exports and deletion of your health data.</Text>
          <TouchableOpacity style={styles.btnGhost} onPress={() => {}}>
            <Text style={styles.btnGhostText}>Manage privacy</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>About</Text>
          <Text style={styles.small}>Karibu v1.0.0</Text>
          <Text style={styles.small}>Built for Kakuma</Text>
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <TouchableOpacity style={styles.btnDanger} onPress={logout} disabled={busy}>
          <Text style={styles.btnDangerText}>{busy ? "Logging out..." : "Log out"}</Text>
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
  title: { fontSize: 24, fontWeight: "700", color: INK, marginBottom: 12 },
  card: { padding: 12, borderRadius: 20, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER, marginBottom: 12 },
  cardTitle: { fontWeight: "700", fontSize: 16, color: INK, marginBottom: 6 },
  small: { fontSize: 12.5, color: MUTED, marginBottom: 8 },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 8 },
  label: { fontSize: 14, color: INK, fontWeight: "600" },
  btnPrimary: { height: 44, borderRadius: 999, backgroundColor: INK2, alignItems: "center", justifyContent: "center", marginTop: 8 },
  btnPrimaryText: { color: "#fff", fontWeight: "700", fontSize: 14 },
  btnGhost: { height: 40, borderRadius: 999, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER, alignItems: "center", justifyContent: "center", marginTop: 8 },
  btnGhostText: { color: INK, fontWeight: "600", fontSize: 13 },
  btnDanger: { height: 44, borderRadius: 999, backgroundColor: DANGER, alignItems: "center", justifyContent: "center", marginTop: 8 },
  btnDangerText: { color: "#fff", fontWeight: "700", fontSize: 14 },
  errorText: { color: DANGER, fontSize: 12, marginTop: 8, textAlign: "center" },
});