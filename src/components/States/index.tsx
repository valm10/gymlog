import React from "react";
import { ActivityIndicator, Text, View } from "react-native";
import theme from "../../global/themes";

export function LoadingView() {
  return (
    <View
      style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
      accessibilityLabel="Loading"
    >
      <ActivityIndicator size="large" color={theme.colors.primary} />
    </View>
  );
}

export function EmptyState({ title, hint }: { title: string; hint?: string }) {
  return (
    <View style={{ alignItems: "center", paddingVertical: 32, gap: 6 }}>
      <Text style={{ fontSize: 16, fontWeight: "700", color: "#222" }}>
        {title}
      </Text>
      {hint ? (
        <Text style={{ color: "#666", textAlign: "center" }}>{hint}</Text>
      ) : null}
    </View>
  );
}
