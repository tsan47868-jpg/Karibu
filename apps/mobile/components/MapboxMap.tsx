import { View, Text, StyleSheet } from "react-native";
import { places, emoji } from "@karibu/shared";
import { INK2, GLASS_BORDER } from "../theme";

type Props = {
  placeIds?: string[];
  singleId?: string;
  height?: number;
};

export default function MapboxMap({ placeIds, singleId, height = 220 }: Props) {
  const ids = singleId ? [singleId] : placeIds ?? places.map((p) => p.id);
  return (
    <View style={[styles.map, { height }]}>
      {ids.map((id, i) => {
        const place = places.find((p) => p.id === id);
        return (
          <View key={id} style={[styles.pin, { top: 30 + (i * 40) % (height - 60), left: 20 + (i * 60) % 280 }]}>
            <Text style={{ color: "#fff", fontSize: 12 }}>{place ? emoji[place.category] : id}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  map: { position: "relative", borderRadius: 26, backgroundColor: "#eaf8f0", borderWidth: 1, borderColor: GLASS_BORDER, marginBottom: 16, overflow: "hidden" },
  pin: { position: "absolute", width: 30, height: 30, borderRadius: 15, backgroundColor: INK2, alignItems: "center", justifyContent: "center" },
});