import { Image, StyleSheet, View } from "react-native";
import { GLASS_BORDER } from "../theme";

type Props = { uri?: string; size?: number };

export default function ProductImage({ uri, size = 46 }: Props) {
  return (
    <View style={[styles.box, { width: size, height: size, borderRadius: Math.round(size * 0.28) }]}>
      {uri ? <Image source={{ uri }} style={{ width: size, height: size }} resizeMode="cover" /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: "#eaf8f0",
    borderWidth: 1,
    borderColor: GLASS_BORDER,
    overflow: "hidden",
  },
});
