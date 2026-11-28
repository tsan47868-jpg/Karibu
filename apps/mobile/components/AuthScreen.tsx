import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import Icon from "./Icon";
import { INK, INK2, MUTED, GLASS, GLASS_BORDER, DANGER } from "../theme";

type Props = {
  icon: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  notice?: string;
  error?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
};

export default function AuthScreen({
  icon,
  eyebrow,
  title,
  subtitle,
  notice,
  error,
  children,
  footer,
}: Props) {
  return (
    <View style={styles.root}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.brandRow}>
          <View style={styles.brandMark}>
            <Icon name="building" size={18} color="#fff" />
          </View>
          <Text style={styles.brandName}>Karibu</Text>
          <View style={styles.brandChip}>
            <Icon name="location" size={13} color={MUTED} />
            <Text style={styles.brandChipText}>Kakuma</Text>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.mark}>
            <Icon name={icon} size={24} color="#fff" />
          </View>
          <Text style={styles.eyebrow}>{eyebrow}</Text>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>

          {notice ? (
            <View style={styles.notice}>
              <Text style={styles.noticeText}>{notice}</Text>
            </View>
          ) : null}

          {error ? (
            <View style={styles.error} accessible accessibilityRole="alert">
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          <View style={styles.form}>{children}</View>
          {footer ? <View style={styles.footer}>{footer}</View> : null}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f5f4ef" },
  scroll: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 54, paddingBottom: 28 },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 18 },
  brandMark: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: INK2,
    alignItems: "center",
    justifyContent: "center",
  },
  brandName: { fontSize: 20, fontWeight: "700", color: INK, flex: 1 },
  brandChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: GLASS,
    borderWidth: 1,
    borderColor: GLASS_BORDER,
  },
  brandChipText: { fontSize: 11, fontWeight: "700", color: MUTED },
  card: {
    padding: 22,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.72)",
    borderWidth: 1,
    borderColor: GLASS_BORDER,
    shadowColor: "#0f4a38",
    shadowOpacity: 0.08,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 10 },
    elevation: 4,
  },
  mark: {
    width: 50,
    height: 50,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    backgroundColor: INK2,
  },
  eyebrow: { fontSize: 10, letterSpacing: 1.2, fontWeight: "800", color: MUTED },
  title: {
    fontSize: 25,
    lineHeight: 30,
    letterSpacing: -0.5,
    fontWeight: "700",
    color: INK,
    marginTop: 4,
  },
  subtitle: { fontSize: 13, lineHeight: 19, color: MUTED, marginTop: 7 },
  notice: {
    marginTop: 16,
    padding: 12,
    borderRadius: 14,
    backgroundColor: "#e3f7ec",
    borderWidth: 1,
    borderColor: "rgba(15,116,79,0.16)",
  },
  noticeText: { fontSize: 12, lineHeight: 17, color: "#126647" },
  error: {
    marginTop: 16,
    padding: 12,
    borderRadius: 14,
    backgroundColor: "#fff0ed",
    borderWidth: 1,
    borderColor: "rgba(180,35,24,0.18)",
  },
  errorText: { fontSize: 12, lineHeight: 17, color: DANGER },
  form: { gap: 15, marginTop: 18 },
  footer: { marginTop: 20, alignItems: "center", gap: 6 },
});
