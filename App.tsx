import "react-native-gesture-handler";
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import Routes from "./src/routes/index.routes";
import { ToastProvider } from "./src/components/Toast";
import { Platform } from "react-native";
import { inject } from "@vercel/analytics";
import { ErrorBoundary } from "./src/components/ErrorBoundary";

if (Platform.OS === "web") inject();

export default function App() {
  return (
    <ErrorBoundary>
      <NavigationContainer>
        <ToastProvider>
          <Routes />
        </ToastProvider>
      </NavigationContainer>
    </ErrorBoundary>
  );
}
