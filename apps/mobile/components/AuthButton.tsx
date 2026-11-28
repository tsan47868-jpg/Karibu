import React from "react";
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity } from "react-native";
import Icon from "./Icon";
import { INK2 } from "../theme";

type Props = {
  label: string;
  loadingLabel?: string;
  loading?: boolean;
  disabled?: boolean;
  onPress: () => void;
  secondary?: boolean;
  icon?: string;
};

export default function AuthButton({
  label,
  loadingLabel,
  loading = false,
  disabled = false,
  onPress,
  secondary = false,
  icon,
}: Props) {
  const color = secondary ? INK2 : "#fff";

  return (
    <TouchableOpacity
      accessibilityRole="button"
      disabled={disabled || loading}
      onPress={onPress}
      style={[styles.button, secondary ? styles.secondary : styles.primary]}
    >
      {loading ? (
        <>
          <ActivityIndicator color={color} />
          <Text style={[styles.text, secondary ? styles.secondaryText : styles.primaryText]}>
            {loadingLabel ?? label}
          </Text>
        </>
      ) : (
        <>
          <Text style={[styles.text, secondary ? styles.secondaryText : styles.primaryText]}>
            {label}
          </Text>
          {icon ? <Icon name={icon} size={17} color={color} /> : null}
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 999,
    paddingHorizontal: 18,
  },
  primary: { backgroundColor: INK2 },
  secondary: { backgroundColor: "#e6f4ec" },
  text: { fontSize: 14, fontWeight: "700" },
  primaryText: { color: "#fff" },
  secondaryText: { color: INK2 },
});
