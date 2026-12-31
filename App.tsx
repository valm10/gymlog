import "react-native-gesture-handler";
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import Routes from "./src/routes/index.routes";
import { ToastProvider } from "./src/components/Toast";
import { Platform, View } from "react-native";
import { inject } from "@vercel/analytics";
import { ErrorBoundary } from "./src/components/ErrorBoundary";

if (Platform.OS === "web") inject();

export default function App() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Platform.OS === "web" ? "#ECEAE6" : undefined,
      }}
    >
      <View
        style={
          Platform.OS === "web"
            ? {
                flex: 1,
                width: "100%",
                maxWidth: 520,
                alignSelf: "center",
                backgroundColor: "#fff",
              }
            : { flex: 1 }
        }
      >
        <ErrorBoundary>
          <NavigationContainer>
            <ToastProvider>
              <Routes />
            </ToastProvider>
          </NavigationContainer>
        </ErrorBoundary>
      </View>
    </View>
  );
}
