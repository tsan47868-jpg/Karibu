import { useState } from "react";
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput } from "react-native";
import BottomNav from "../components/BottomNav";
import { INK, INK2, MUTED, GLASS, GLASS_BORDER, AMBER } from "../theme";

export default function ReviewScreen({ navigate, goBack }: any) {
  const [stars, setStars] = useState(0);
  const [text, setText] = useState("");
  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <TouchableOpacity onPress={goBack}><Text style={styles.back}>← Back</Text></TouchableOpacity>
        <Text style={styles.title}>Write a review</Text>
        <View style={styles.stars}>
          {[1, 2, 3, 4, 5].map((s) => (
            <TouchableOpacity key={s} onPress={() => setStars(s)}>
              <Text style={[styles.star, { color: s <= stars ? AMBER : MUTED }]}>★</Text>
            </TouchableOpacity>
          ))}
        </View>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Share your experience…"
          placeholderTextColor={MUTED}
          multiline
          maxLength={500}
          style={styles.textarea}
        />
        <Text style={styles.counter}>{text.length}/500</Text>
        <TouchableOpacity style={styles.btnPrimary} onPress={() => { /* submit */ }}>
          <Text style={styles.btnPrimaryText}>Submit review</Text>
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
  stars: { flexDirection: "row", gap: 6, marginBottom: 12 },
  star: { fontSize: 28 },
  textarea: { width: "100%", minHeight: 120, padding: 10, borderRadius: 14, borderWidth: 1, borderColor: GLASS_BORDER, backgroundColor: GLASS, color: INK, textAlignVertical: "top" },
  counter: { fontSize: 12.5, color: MUTED, marginTop: 4 },
  btnPrimary: { height: 52, borderRadius: 999, backgroundColor: INK2, alignItems: "center", justifyContent: "center", marginTop: 12 },
  btnPrimaryText: { color: "#fff", fontWeight: "700", fontSize: 14.5 },
});