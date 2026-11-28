import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import AuthScreen from "../components/AuthScreen";
import AuthDivider from "../components/AuthDivider";
import AuthField from "../components/AuthField";
import AuthButton from "../components/AuthButton";
import GoogleButton from "../components/GoogleButton";
import {
  authErrorMessage,
  signInCustomer,
  signInCustomerWithGoogle,
} from "../auth";
import { hasStarted } from "../storage";
import { INK2 } from "../theme";

export default function LoginScreen({ navigate }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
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
    <AuthScreen
      icon="user"
      eyebrow="KARIBU ACCOUNT"
      title="Welcome back"
      subtitle="Log in to keep your bookings, saved places, and profile in one place."
      error={error}
      footer={
        <>
          <Text style={styles.footerText}>New to Karibu?</Text>
          <TouchableOpacity onPress={() => navigate("signup")}>
            <Text style={styles.link}>Create an account</Text>
          </TouchableOpacity>
        </>
      }
    >
      <AuthField
        label="Email address"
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
        onPress={submit}
      />
      <AuthDivider />
      <GoogleButton loading={googleBusy} disabled={busy} onPress={google} />
    </AuthScreen>
  );
}

const styles = StyleSheet.create({
  footerText: { fontSize: 12, color: "#3f5e53" },
  link: { fontSize: 13, fontWeight: "700", color: INK2, paddingVertical: 4 },
});
