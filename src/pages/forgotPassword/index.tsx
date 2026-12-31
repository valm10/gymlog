import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { MaterialIcons } from "@expo/vector-icons";
import { Input } from "../../components/Input";
import { Button } from "../../components/Button";
import theme from "../../global/themes";
import { showAlert } from "../../lib/alert";
import { errorMessage } from "../../lib/errors";
import { validateEmail } from "../../lib/validation";
import { sendResetLink } from "../../services/auth";

export default function ForgotPassword() {
  const navigation = useNavigation();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSend() {
    const err = validateEmail(email);
    if (err) return showAlert("Check your email", err);
    setBusy(true);
    try {
      await sendResetLink(email.trim());
      showAlert(
        "Email sent",
        "Open the link in the email to set a new password.",
      );
      navigation.goBack();
    } catch (e) {
      showAlert("Error", errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={authStyles.container}>
      <Text style={authStyles.title}>Reset password</Text>
      <Input
        value={email}
        onChangeText={setEmail}
        title="EMAIL"
        IconRigth={MaterialIcons}
        iconRigthName="email"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Button text="Send reset link" loading={busy} onPress={onSend} />
      <Text
        style={authStyles.link}
        accessibilityRole="link"
        onPress={() => navigation.goBack()}
      >
        Back to login
      </Text>
    </View>
  );
}

export const authStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    backgroundColor: theme.colors.background,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    color: theme.colors.text,
  },
  link: { color: theme.colors.primary, textAlign: "center", fontWeight: "600" },
});
