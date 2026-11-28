import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { MUTED } from "../theme";

export default function AuthDivider() {
  return (
    <View style={styles.row}>
      <View style={styles.line} />
      <Text style={styles.text}>or</Text>
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12, marginVertical: 3 },
  line: { flex: 1, height: 1, backgroundColor: "rgba(15,74,56,0.16)" },
  text: { fontSize: 11, fontWeight: "700", color: MUTED, textTransform: "uppercase" },
});
