import React from "react";
import { Pressable, Text, View } from "react-native";
import theme from "../../global/themes";

type Props = { children: React.ReactNode };
type State = { hasError: boolean };

export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    if (__DEV__) console.error("App crashed:", error);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
          gap: 12,
        }}
      >
        <Text style={{ fontSize: 20, fontWeight: "700" }}>
          Something went wrong
        </Text>
        <Text style={{ textAlign: "center", color: "#555" }}>
          Sorry about that. Try again, and if it keeps happening, reload the
          page.
        </Text>
        <Pressable
          onPress={() => this.setState({ hasError: false })}
          accessibilityRole="button"
          style={{
            marginTop: 8,
            backgroundColor: theme.colors.primary,
            paddingVertical: 12,
            paddingHorizontal: 24,
            borderRadius: 12,
          }}
        >
          <Text style={{ color: theme.colors.onPrimary, fontWeight: "700" }}>
            Try again
          </Text>
        </Pressable>
      </View>
    );
  }
}
