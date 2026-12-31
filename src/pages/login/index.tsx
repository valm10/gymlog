import React, { useState } from "react";
import { Text, View, Image, TouchableOpacity, Linking } from "react-native";
import { MaterialIcons, AntDesign } from "@expo/vector-icons";
import Logo from "../../assets/logo.png";
import { showAlert } from "../../lib/alert";
import { style } from "./style";
import { Input } from "../../components/Input";
import { Button } from "../../components/Button";
import { useNavigation } from "@react-navigation/native";
import type { StackNavigationProp } from "@react-navigation/stack";
import type { RootStackParamList } from "../../routes/types";
import { supabase } from "../../lib/supabase";
import theme from "../../global/themes";
import { DEMO_EMAIL, DEMO_PASSWORD, REPO_URL } from "../../lib/demo";

export default function Login() {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(true);
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);

  async function signIn(e: string, p: string) {
    if (!e || !p) {
      showAlert("Missing info", "Please enter email and password.");
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({
      email: e,
      password: p,
    });
    if (error) showAlert("Login failed", error.message);
  }

  async function run(setBusy: (b: boolean) => void, e: string, p: string) {
    setBusy(true);
    try {
      await signIn(e, p);
    } catch {
      showAlert("Error", "Unexpected error, try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={style.container}>
      <View style={style.boxTop}>
        <Image source={Logo} style={style.logo} resizeMode="contain" />
        <Text style={style.text}>Gym Log</Text>
      </View>

      <View style={style.boxMid}>
        <Input
          value={email}
          onChangeText={setEmail}
          title="EMAIL ADDRESS"
          IconRigth={MaterialIcons}
          iconRigthName="email"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Input
          value={password}
          onChangeText={setPassword}
          title="PASSWORD"
          IconRigth={AntDesign}
          iconRigthName={showPassword ? "eye-invisible" : "eye"}
          secureTextEntry={showPassword}
          onIconRigthPress={() => setShowPassword(!showPassword)}
          iconRightLabel={showPassword ? "Show password" : "Hide password"}
        />
        <Text
          style={{
            color: theme.colors.primary,
            textAlign: "right",
            fontWeight: "600",
          }}
          accessibilityRole="link"
          onPress={() => navigation.navigate("ForgotPassword")}
        >
          Forgot password?
        </Text>
      </View>

      <View style={style.boxBottom}>
        <Button
          text="Log in"
          loading={loading}
          disabled={demoLoading}
          onPress={() => run(setLoading, email, password)}
        />
        <Button
          text="Demo login (for recruiters)"
          loading={demoLoading}
          disabled={loading}
          onPress={() => run(setDemoLoading, DEMO_EMAIL, DEMO_PASSWORD)}
          style={{
            marginTop: 12,
            backgroundColor: "transparent",
            borderWidth: 1.5,
            borderColor: theme.colors.primary,
          }}
          textStyle={{ color: theme.colors.primary }}
        />
        <TouchableOpacity
          onPress={() =>
            Linking.openURL(REPO_URL).catch(() =>
              showAlert("Error", "Could not open the link."),
            )
          }
          accessibilityRole="link"
          style={{ marginTop: 12, alignItems: "center" }}
        >
          <Text style={style.textBottomCreate}>View the code on GitHub</Text>
        </TouchableOpacity>
      </View>

      <View style={{ flexDirection: "row", marginBottom: 16 }}>
        <Text style={style.textBottom}>Don’t have an account? </Text>
        <TouchableOpacity
          onPress={() => navigation.navigate("SignUp")}
          accessibilityRole="link"
          hitSlop={12}
        >
          <Text style={style.textBottomCreate}>Sign up here</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
