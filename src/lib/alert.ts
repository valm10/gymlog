import { Alert, Platform } from "react-native";

/** Show a message. Alert.alert does nothing in a browser, so web uses window.alert. */
export function showAlert(title: string, message?: string) {
  if (Platform.OS === "web") {
    window.alert(message ? `${title}\n\n${message}` : title);
    return;
  }
  Alert.alert(title, message);
}

/** Ask "are you sure?" and run onConfirm only if the user agrees. */
export function confirmAction(
  title: string,
  message: string,
  onConfirm: () => void,
  confirmText = "Delete",
) {
  if (Platform.OS === "web") {
    if (window.confirm(`${title}\n\n${message}`)) onConfirm();
    return;
  }
  Alert.alert(title, message, [
    { text: "Cancel", style: "cancel" },
    { text: confirmText, style: "destructive", onPress: onConfirm },
  ]);
}
