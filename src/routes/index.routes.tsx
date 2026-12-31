import React from "react";
import { ActivityIndicator, View } from "react-native";
import { createStackNavigator } from "@react-navigation/stack";
import type { RootStackParamList } from "./types";

import Login from "../pages/login";
import SignUp from "../pages/signup";
import BottomRoutes from "./bottom.routes";
import LogToday from "../pages/log";
import DayWorkouts from "../pages/day";
import Help from "../pages/help";
import Progress from "../pages/progress";
import { useSession } from "../hooks/useSession";
import { usePasswordRecovery } from "../hooks/usePasswordRecovery";
import ForgotPassword from "../pages/forgotPassword";
import NewPassword from "../pages/newPassword";

const Stack = createStackNavigator<RootStackParamList>();

export default function Routes() {
  const session = useSession();
  const { recovering, finish } = usePasswordRecovery();
  if (session === undefined) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }

  if (session && recovering) return <NewPassword onDone={finish} />;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {session ? (
        <>
          <Stack.Screen
            name="BottomRoutes"
            component={BottomRoutes}
            options={{ headerShown: false, title: "Home" }}
          />
          <Stack.Screen
            name="LogToday"
            component={LogToday}
            options={{
              headerShown: true,
              title: "Workout Log",
            }}
          />
          <Stack.Screen
            name="DayWorkouts"
            component={DayWorkouts}
            options={{
              headerShown: true,
              title: "Workouts",
            }}
          />
          <Stack.Screen
            name="Help"
            component={Help}
            options={{
              headerShown: true,
              title: "Help & Tips",
            }}
          />
          <Stack.Screen
            name="Progress"
            component={Progress}
            options={{ headerShown: true, title: "My progress" }}
          />
        </>
      ) : (
        <>
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="SignUp" component={SignUp} />
          <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
        </>
      )}
    </Stack.Navigator>
  );
}
