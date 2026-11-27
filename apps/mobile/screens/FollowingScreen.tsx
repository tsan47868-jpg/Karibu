import { useState } from "react";
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from "react-native";
import { places, services, getPlace, categoryColor, formatKes, formatCount, followerCount } from "@karibu/shared";
import { loadFollowing, saveFollowing } from "../storage";
import BottomNav from "../components/BottomNav";
import Icon from "../components/Icon";
import ProductImage from "../components/ProductImage";
import { INK, MUTED, GLASS, GLASS_BORDER } from "../theme";

export default function FollowingScreen({ navigate }: any) {
  const [ids, setIds] = useState<string[]>(() => loadFollowing());
  const followingPlaces = places.filter((p: any) => ids.includes(p.id));
  const followingServices = services.filter((s: any) => ids.includes(s.id));
  const remove = (id: string) => {
    const next = ids.filter((x) => x !== id);
    setIds(next); saveFollowing(next);
  };
  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Following</Text>
        {followingPlaces.length === 0 && followingServices.length === 0 ? (
          <Text style={styles.small}>You are not following anything yet. Tap Follow on a hotel, clinic, hospital or service offer to see it here.</Text>
        ) : (
          <>
            {followingPlaces.length > 0 && <Text style={styles.section}>Places</Text>}
            {followingPlaces.map((p: any) => (
              <View key={p.id} style={styles.card}>
                <TouchableOpacity style={styles.rowLeft} onPress={() => navigate("place", { id: p.id })}>
                  <View style={[styles.thumbInner, { backgroundColor: categoryColor(p.category) }]}>
                    <Icon name="bell" size={20} color="#fff" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.cardTitle}>{p.name}</Text>
                    <Text style={styles.small}>{p.address} · {p.distanceKm} km · {formatCount(followerCount(p, ids))} followers</Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => remove(p.id)}><Icon name="close" size={18} color={MUTED} /></TouchableOpacity>
              </View>
            ))}
            {followingServices.length > 0 && <Text style={styles.section}>Service offers</Text>}
            {followingServices.map((s: any) => (
              <View key={s.id} style={styles.card}>
                <TouchableOpacity style={styles.rowLeft} onPress={() => navigate("place", { id: s.placeId })}>
                  <ProductImage uri={s.imageUrl} size={46} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.cardTitle}>{s.name}</Text>
                    <Text style={styles.small}>{formatKes(s.priceKes)} · {getPlace(s.placeId)?.name}</Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => remove(s.id)}><Icon name="close" size={18} color={MUTED} /></TouchableOpacity>
              </View>
            ))}
          </>
        )}
      </ScrollView>
      <BottomNav navigate={navigate} active="profile" />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f5f4ef" },
  scroll: { padding: 20, paddingTop: 56, paddingBottom: 120 },
  title: { fontSize: 24, fontWeight: "700", color: INK, marginBottom: 12 },
  section: { fontSize: 13, fontWeight: "700", color: MUTED, textTransform: "uppercase", marginTop: 10, marginBottom: 4 },
  card: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 12, borderRadius: 20, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER, marginBottom: 10 },
  rowLeft: { flexDirection: "row", alignItems: "center", gap: 12, flex: 1 },
  thumbInner: { width: 46, height: 46, borderRadius: 15, alignItems: "center", justifyContent: "center" },
  cardTitle: { fontWeight: "700", fontSize: 14, color: INK },
  small: { fontSize: 12.5, color: MUTED, marginTop: 2 },
});
