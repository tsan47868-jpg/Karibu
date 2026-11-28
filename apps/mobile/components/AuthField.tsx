import React from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextStyle,
} from "react-native";
import Icon from "./Icon";
import { INK, INK2, MUTED, GLASS } from "../theme";

type Props = Omit<React.ComponentProps<typeof TextInput>, "style"> & {
  label: string;
  hint?: string;
  icon?: string;
  style?: StyleProp<TextStyle>;
};

export default function AuthField({ label, hint, icon, style, ...inputProps }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>
        {label}
        {hint ? <Text style={styles.hint}> ({hint})</Text> : null}
      </Text>
      <View style={styles.inputRow}>
        {icon ? (
          <View style={styles.iconWrap}>
            <Icon name={icon} size={18} color={MUTED} />
          </View>
        ) : null}
        <TextInput
          style={[styles.input, icon ? styles.inputWithIcon : null, style]}
          placeholderTextColor="#8aa096"
          {...inputProps}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 7 },
  label: { fontSize: 12, fontWeight: "700", color: INK2 },
  hint: { fontWeight: "500", color: MUTED },
  inputRow: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(15,74,56,0.16)",
    backgroundColor: GLASS,
    overflow: "hidden",
  },
  iconWrap: { paddingLeft: 14, paddingRight: 8 },
  input: {
    flex: 1,
    minHeight: 48,
    paddingHorizontal: 14,
    color: INK,
    fontSize: 14,
    fontWeight: "500",
  },
  inputWithIcon: { paddingLeft: 0 },
});
