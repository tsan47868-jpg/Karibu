import React from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextStyle,
} from "react-native";
import { INK, INK2, MUTED, GLASS, GLASS_BORDER } from "../theme";

type Props = Omit<React.ComponentProps<typeof TextInput>, "style"> & {
  label: string;
  hint?: string;
  style?: StyleProp<TextStyle>;
};

export default function AuthField({ label, hint, style, ...inputProps }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>
        {label}
        {hint ? <Text style={styles.hint}> ({hint})</Text> : null}
      </Text>
      <TextInput
        style={[styles.input, style]}
        placeholderTextColor="#8aa096"
        {...inputProps}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 7 },
  label: { fontSize: 12, fontWeight: "700", color: INK2 },
  hint: { fontWeight: "500", color: MUTED },
  input: {
    minHeight: 48,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(15,74,56,0.16)",
    backgroundColor: GLASS,
    color: INK,
    fontSize: 14,
    fontWeight: "500",
  },
  border: { borderColor: GLASS_BORDER },
});
