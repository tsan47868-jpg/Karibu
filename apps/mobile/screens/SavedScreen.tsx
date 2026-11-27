import { useState } from "react";
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from "react-native";
import { places, categoryColor, formatCount, followerCount } from "@karibu/shared";
import { loadSaved, saveSaved, loadFollowing } from "../storage";
import BottomNav from "../components/BottomNav";
import Icon from "../components/Icon";
import { INK, MUTED, GLASS, GLASS_BORDER } from "../theme";

export default function SavedScreen({ navigate }: any) {
  const [ids, setIds] = useState<string[]>(() => loadSaved());
  const followingIds = loadFollowing();
  const saved = places.filter((p: any) => ids.includes(p.id));
  const remove = (id: string) => {
    const next = ids.filter((x) => x !== id);
    setIds(next); saveSaved(next);
  };
  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Saved</Text>
        {saved.length === 0 ? <Text style={styles.small}>No saved places yet.</Text> : saved.map((p: any) => (
          <View key={p.id} style={styles.card}>
            <TouchableOpacity style={styles.rowLeft} onPress={() => navigate("place", { id: p.id })}>
              <View style={[styles.thumbInner, { backgroundColor: categoryColor(p.category) }]}>
                <Icon name={p.category === "hotel" ? "building" : p.category === "clinic" ? "clinic" : "shield"} size={20} color="#fff" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{p.name}</Text>
                <Text style={styles.small}>{p.address} · {p.distanceKm} km · {formatCount(followerCount(p, followingIds))} followers</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => remove(p.id)}><Icon name="close" size={18} color={MUTED} /></TouchableOpacity>
          </View>
        ))}
      </ScrollView>
      <BottomNav navigate={navigate} active="saved" />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f5f4ef" },
  scroll: { padding: 20, paddingTop: 56, paddingBottom: 120 },
  title: { fontSize: 24, fontWeight: "700", color: INK, marginBottom: 12 },
  card: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 12, borderRadius: 20, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER, marginBottom: 10 },
  rowLeft: { flexDirection: "row", alignItems: "center", gap: 12, flex: 1 },
  thumbInner: { width: 46, height: 46, borderRadius: 15, alignItems: "center", justifyContent: "center" },
  cardTitle: { fontWeight: "700", fontSize: 14, color: INK },
  small: { fontSize: 12.5, color: MUTED, marginTop: 2 },
});
