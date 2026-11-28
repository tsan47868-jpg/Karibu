import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import SvgBase, { Path as PathBase } from "react-native-svg";
import { INK } from "../theme";

const Svg = SvgBase as any;
const Path = PathBase as any;

type Props = {
  loading?: boolean;
  disabled?: boolean;
  onPress: () => void;
  label?: string;
};

export default function GoogleButton({
  loading = false,
  disabled = false,
  onPress,
  label = "Continue with Google",
}: Props) {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled || loading}
      onPress={onPress}
      style={styles.button}
    >
      {loading ? (
        <ActivityIndicator color={INK} />
      ) : (
        <>
          <Svg width={18} height={18} viewBox="0 0 24 24">
            <Path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
            />
            <Path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.65l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
            />
            <Path
              fill="#FBBC05"
              d="M5.84 14.11a6.6 6.6 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84z"
            />
            <Path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.36 1 3.45 3.73 2.18 7.05l3.66 2.84c.87-2.6 3.3-4.51 6.16-4.51z"
            />
          </Svg>
          <Text style={styles.text}>{label}</Text>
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
    gap: 10,
    paddingHorizontal: 18,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(15,74,56,0.18)",
    backgroundColor: "#fff",
  },
  text: { fontSize: 14, fontWeight: "700", color: INK },
});
