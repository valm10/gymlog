import React, { useState } from "react";
import { View, Text } from "react-native";
import { AntDesign } from "@expo/vector-icons";
import { Input } from "../../components/Input";
import { Button } from "../../components/Button";
import { showAlert } from "../../lib/alert";
import { errorMessage } from "../../lib/errors";
import { validatePassword } from "../../lib/validation";
import { updatePassword } from "../../services/auth";
import { authStyles } from "../forgotPassword";

export default function NewPassword({ onDone }: { onDone: () => void }) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSave() {
    const err =
      validatePassword(password) ??
      (password !== confirm ? "Passwords don't match." : null);
    if (err) return showAlert("Check your password", err);
    setBusy(true);
    try {
      await updatePassword(password);
      showAlert("Password updated");
      onDone();
    } catch (e) {
      showAlert("Error", errorMessage(e));
      setBusy(false);
    }
  }

  return (
    <View style={authStyles.container}>
      <Text style={authStyles.title}>Set a new password</Text>
      <Input
        value={password}
        onChangeText={setPassword}
        title="NEW PASSWORD"
        IconRigth={AntDesign}
        iconRigthName="lock"
        secureTextEntry
      />
      <Input
        value={confirm}
        onChangeText={setConfirm}
        title="CONFIRM PASSWORD"
        IconRigth={AntDesign}
        iconRigthName="lock"
        secureTextEntry
      />
      <Button text="Save password" loading={busy} onPress={onSave} />
    </View>
  );
}
