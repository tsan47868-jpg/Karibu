import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import AuthDivider from "../components/AuthDivider";
import AuthField from "../components/AuthField";
import AuthButton from "../components/AuthButton";
import GoogleButton from "../components/GoogleButton";
import Icon from "../components/Icon";
import {
  authErrorMessage,
  signInCustomer,
  signInCustomerWithGoogle,
} from "../auth";
import { hasStarted } from "../storage";
import {
  AMBER,
  BLUE,
  DANGER,
  GLASS,
  GLASS_BORDER,
  GREEN,
  INK,
  INK2,
  MUTED,
} from "../theme";

export default function LoginScreen({ navigate }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [phoneNotice, setPhoneNotice] = useState(false);
  const [busy, setBusy] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);

  const submit = async () => {
    setError("");
    setBusy(true);
    try {
      await signInCustomer(email.trim(), password);
      navigate(hasStarted() ? "home" : "getStarted");
    } catch (loginError) {
      setError(
        authErrorMessage(loginError, "Could not log in. Check your email and password."),
      );
    } finally {
      setBusy(false);
    }
  };

  const google = async () => {
    setError("");
    setGoogleBusy(true);
    try {
      await signInCustomerWithGoogle();
      navigate(hasStarted() ? "home" : "getStarted");
    } catch (googleError) {
      setError(
        authErrorMessage(googleError, "Could not continue with Google."),
      );
    } finally {
      setGoogleBusy(false);
    }
  };

  return (
    <View style={styles.root}>
      <View pointerEvents="none" style={styles.blobA} />
      <View pointerEvents="none" style={styles.blobB} />
      <View pointerEvents="none" style={styles.blobC} />

      <View style={styles.flex}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.brandRow}>
            <View style={styles.brandMark}>
              <View style={styles.brandMarkGlow} />
              <Icon name="plus" size={19} color="#fff" />
            </View>
            <Text style={styles.brandName}>Karibu</Text>
            <View style={styles.brandChip}>
              <Text style={styles.brandChipText}>EN · SW</Text>
            </View>
          </View>

          <View style={styles.hero}>
            <Text style={styles.eyebrow}>Welcome to Karibu</Text>
            <Text style={styles.heroTitle}>{"Find care.\nFind rest."}</Text>
            <Text style={styles.heroCopy}>
              One account for hotels, clinics and hospitals near you. Log in with your email
              and password.
            </Text>
          </View>

          <View style={styles.segmented} accessibilityRole="tablist">
            <TouchableOpacity
              accessibilityRole="tab"
              accessibilityState={{ selected: true }}
              onPress={() => setPhoneNotice(false)}
              style={[styles.segment, styles.segmentActive]}
            >
              <Text style={styles.segmentTextActive}>Email</Text>
            </TouchableOpacity>
            <TouchableOpacity
              accessibilityRole="tab"
              accessibilityState={{ selected: false, disabled: true }}
              onPress={() => setPhoneNotice(true)}
              style={styles.segment}
            >
              <Text style={styles.segmentText}>Phone</Text>
            </TouchableOpacity>
          </View>

          {phoneNotice ? (
            <View style={styles.notice}>
              <Text style={styles.noticeText}>
                Phone sign-in is coming soon. Use email or Google for now.
              </Text>
            </View>
          ) : null}

          {error ? (
            <View style={styles.error} accessible accessibilityRole="alert">
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          <View style={styles.form}>
            <AuthField
              label="Email address"
              icon="user"
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              autoComplete="email"
              autoCapitalize="none"
              keyboardType="email-address"
              textContentType="emailAddress"
              returnKeyType="next"
            />
            <AuthField
              label="Password"
              icon="shield"
              value={password}
              onChangeText={setPassword}
              placeholder="Your password"
              secureTextEntry
              autoComplete="current-password"
              textContentType="password"
              returnKeyType="go"
              onSubmitEditing={submit}
            />
            <AuthButton
              label="Log in"
              loadingLabel="Logging in..."
              loading={busy}
              disabled={googleBusy}
              icon="chevron"
              onPress={submit}
            />
            <AuthDivider label="or continue with" />
            <GoogleButton
              label="Google"
              loading={googleBusy}
              disabled={busy}
              onPress={google}
            />
          </View>

          <Text style={styles.legal}>
            By continuing you agree to Karibu’s <Text style={styles.legalLink}>Terms</Text> and{" "}
            <Text style={styles.legalLink}>Privacy Notice</Text>. Health data is handled under
            Kenya’s Data Protection Act.
          </Text>

          <View style={styles.trustCard}>
            <View style={styles.trustIcon}>
              <Icon name="verified" size={19} color={INK2} />
            </View>
            <View style={styles.trustBody}>
              <Text style={styles.trustTitle}>Verified before listed</Text>
              <Text style={styles.trustCopy}>
                Clinics and hospitals are checked against KMPDC records before they appear as
                verified.
              </Text>
            </View>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>New to Karibu?</Text>
            <TouchableOpacity onPress={() => navigate("signup")}>
              <Text style={styles.link}>Create an account</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f5f4ef", overflow: "hidden" },
  flex: { flex: 1 },
  blobA: {
    position: "absolute",
    top: -90,
    right: -90,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: GREEN,
    opacity: 0.16,
  },
  blobB: {
    position: "absolute",
    bottom: 180,
    left: -130,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: BLUE,
    opacity: 0.08,
  },
  blobC: {
    position: "absolute",
    bottom: -80,
    right: -60,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: AMBER,
    opacity: 0.08,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 28,
  },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 26 },
  brandMark: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: INK2,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  brandMarkGlow: {
    position: "absolute",
    top: -12,
    left: -12,
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: GREEN,
    opacity: 0.9,
  },
  brandName: {
    flex: 1,
    fontFamily: "Space Grotesk",
    fontSize: 21,
    fontWeight: "700",
    letterSpacing: -0.3,
    color: INK,
  },
  brandChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: GLASS,
    borderWidth: 1,
    borderColor: GLASS_BORDER,
  },
  brandChipText: { fontSize: 11.5, fontWeight: "700", color: MUTED },
  hero: { marginBottom: 24 },
  eyebrow: { fontSize: 12, fontWeight: "800", letterSpacing: 1, color: MUTED },
  heroTitle: {
    marginTop: 8,
    marginBottom: 8,
    fontSize: 34,
    lineHeight: 39,
    letterSpacing: -1,
    fontWeight: "700",
    color: INK,
  },
  heroCopy: { fontSize: 13, lineHeight: 20, color: MUTED },
  segmented: {
    flexDirection: "row",
    padding: 4,
    marginBottom: 16,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.6)",
    borderWidth: 1,
    borderColor: GLASS_BORDER,
  },
  segment: {
    flex: 1,
    minHeight: 36,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 999,
  },
  segmentActive: { backgroundColor: INK2 },
  segmentText: { fontSize: 13, fontWeight: "700", color: MUTED },
  segmentTextActive: { fontSize: 13, fontWeight: "700", color: "#fff" },
  notice: {
    marginBottom: 16,
    padding: 12,
    borderRadius: 14,
    backgroundColor: "#e3f7ec",
    borderWidth: 1,
    borderColor: "rgba(15,116,79,0.16)",
  },
  noticeText: { fontSize: 12, lineHeight: 17, color: "#126647" },
  error: {
    marginBottom: 16,
    padding: 12,
    borderRadius: 14,
    backgroundColor: "#fff0ed",
    borderWidth: 1,
    borderColor: "rgba(180,35,24,0.18)",
  },
  errorText: { fontSize: 12, lineHeight: 17, color: DANGER },
  form: { gap: 15 },
  legal: {
    marginTop: 20,
    fontSize: 11,
    lineHeight: 17,
    color: MUTED,
    textAlign: "center",
  },
  legalLink: { color: INK2, fontWeight: "700" },
  trustCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    marginTop: 22,
    padding: 14,
    borderRadius: 18,
    backgroundColor: GLASS,
    borderWidth: 1,
    borderColor: GLASS_BORDER,
  },
  trustIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#e6f4ec",
  },
  trustBody: { flex: 1, gap: 3 },
  trustTitle: { fontSize: 13, fontWeight: "700", color: INK },
  trustCopy: { fontSize: 11, lineHeight: 16, color: MUTED },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: 22,
  },
  footerText: { fontSize: 12, color: MUTED },
  link: { fontSize: 13, fontWeight: "700", color: INK2, paddingVertical: 4 },
});
