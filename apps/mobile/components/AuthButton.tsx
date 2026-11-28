import React from "react";
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity } from "react-native";
import { INK2 } from "../theme";

type Props = {
  label: string;
  loadingLabel?: string;
  loading?: boolean;
  disabled?: boolean;
  onPress: () => void;
  secondary?: boolean;
};

export default function AuthButton({
  label,
  loadingLabel,
  loading = false,
  disabled = false,
  onPress,
  secondary = false,
}: Props) {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      disabled={disabled || loading}
      onPress={onPress}
      style={[styles.button, secondary ? styles.secondary : styles.primary]}
    >
      {loading ? (
        <ActivityIndicator color={secondary ? INK2 : "#fff"} />
      ) : (
        <Text style={[styles.text, secondary ? styles.secondaryText : styles.primaryText]}>
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 50,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
  },
  primary: { backgroundColor: INK2 },
  secondary: { backgroundColor: "#e6f4ec" },
  text: { fontSize: 14, fontWeight: "700" },
  primaryText: { color: "#fff" },
  secondaryText: { color: INK2 },
});
