import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import AuthScreen from "../components/AuthScreen";
import AuthDivider from "../components/AuthDivider";
import AuthField from "../components/AuthField";
import AuthButton from "../components/AuthButton";
import GoogleButton from "../components/GoogleButton";
import {
  authErrorMessage,
  ensureCustomerProfile,
  resendCustomerVerification,
  signInCustomerWithGoogle,
  signUpCustomer,
  verifyCustomerEmail,
  type CustomerProfileDetails,
} from "../auth";
import { hasStarted } from "../storage";
import { INK2 } from "../theme";

type Step = "details" | "verify";

export default function SignupScreen({ navigate }: any) {
  const [step, setStep] = useState<Step>("details");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);

  const details: CustomerProfileDetails = { fullName, email, phone };
  const finish = (user: { id: string; email: string }) => {
    navigate(hasStarted() ? "home" : "getStarted", { user });
  };

  const submitDetails = async () => {
    setError("");
    setNotice("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setBusy(true);
    try {
      const result = await signUpCustomer(details, password);
      if (result.requiresVerification || !result.user) {
        setStep("verify");
        setNotice(`Enter the 6-digit code sent to ${email}.`);
        return;
      }

      await ensureCustomerProfile(result.user, details);
      finish(result.user);
    } catch (signupError) {
      setError(
        authErrorMessage(signupError, "Could not create your account. Please try again."),
      );
    } finally {
      setBusy(false);
    }
  };

  const google = async () => {
    setError("");
    setNotice("");
    setGoogleBusy(true);
    try {
      const user = await signInCustomerWithGoogle();
      await ensureCustomerProfile(user, {
        fullName: user.profile?.name ?? "",
        email: user.email,
      });
      finish(user);
    } catch (googleError) {
      setError(
        authErrorMessage(googleError, "Could not continue with Google."),
      );
    } finally {
      setGoogleBusy(false);
    }
  };

  const submitCode = async () => {
    setError("");
    if (code.length !== 6) {
      setError("Enter the 6-digit code from your email.");
      return;
    }

    setBusy(true);
    try {
      const user = await verifyCustomerEmail(email, code);
      await ensureCustomerProfile(user, details);
      finish(user);
    } catch (verifyError) {
      setError(authErrorMessage(verifyError, "That verification code was not accepted."));
    } finally {
      setBusy(false);
    }
  };

  const resendCode = async () => {
    setError("");
    setBusy(true);
    try {
      await resendCustomerVerification(email);
      setNotice("Verification code resent. Check your inbox.");
    } catch (resendError) {
      setError(authErrorMessage(resendError, "Could not resend the code."));
    } finally {
      setBusy(false);
    }
  };

  const isVerify = step === "verify";

  return (
    <AuthScreen
      icon={isVerify ? "shield" : "user"}
      eyebrow={isVerify ? "VERIFY EMAIL" : "KARIBU ACCOUNT"}
      title={isVerify ? "Check your email" : "Create your account"}
      subtitle={
        isVerify
          ? "Verify your email to finish setting up your Karibu account."
          : "Save places, manage bookings, and get help finding trusted care and stays."
      }
      notice={notice}
      error={error}
      footer={
        <>
          <Text style={styles.footerText}>Already have an account?</Text>
          <TouchableOpacity onPress={() => navigate("login")}>
            <Text style={styles.link}>Log in</Text>
          </TouchableOpacity>
        </>
      }
    >
      {isVerify ? (
        <>
          <AuthField
            label="Verification code"
            value={code}
            onChangeText={(value) => setCode(value.replace(/\D/g, ""))}
            placeholder="000000"
            autoComplete="one-time-code"
            keyboardType="numeric"
            textContentType="oneTimeCode"
            maxLength={6}
            style={styles.codeInput}
          />
          <AuthButton
            label="Verify email"
            loadingLabel="Verifying..."
            loading={busy}
            disabled={code.length !== 6}
            onPress={submitCode}
          />
          <AuthButton
            label="Resend code"
            secondary
            loading={busy}
            onPress={resendCode}
          />
        </>
      ) : (
        <>
          <AuthField
            label="Full name"
            value={fullName}
            onChangeText={setFullName}
            placeholder="Your name"
            autoComplete="name"
            textContentType="name"
            autoCapitalize="words"
            returnKeyType="next"
          />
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
            label="Phone number"
            hint="optional"
            value={phone}
            onChangeText={setPhone}
            placeholder="07xx xxx xxx"
            autoComplete="tel"
            keyboardType="phone-pad"
            textContentType="telephoneNumber"
            returnKeyType="next"
          />
          <AuthField
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="At least 6 characters"
            secureTextEntry
            autoComplete="new-password"
            textContentType="newPassword"
            returnKeyType="next"
          />
          <AuthField
            label="Confirm password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Repeat your password"
            secureTextEntry
            autoComplete="new-password"
            textContentType="newPassword"
            returnKeyType="go"
            onSubmitEditing={submitDetails}
          />
          <AuthButton
            label="Create account"
            loadingLabel="Creating account..."
            loading={busy}
            disabled={googleBusy}
            onPress={submitDetails}
          />
          <AuthDivider />
          <GoogleButton loading={googleBusy} disabled={busy} onPress={google} />
        </>
      )}
    </AuthScreen>
  );
}

const styles = StyleSheet.create({
  codeInput: {
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 6,
  },
  footerText: { fontSize: 12, color: "#3f5e53" },
  link: { fontSize: 13, fontWeight: "700", color: INK2, paddingVertical: 4 },
});
