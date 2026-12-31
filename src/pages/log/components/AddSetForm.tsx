import React from "react";
import {
  ActivityIndicator,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { styles } from "../style";
import theme from "../../../global/themes";

type Props = {
  exerciseName: string;
  reps: string;
  setReps: (v: string) => void;
  setsCount: string;
  setSetsCount: (v: string) => void;
  weight: string;
  setWeight: (v: string) => void;
  busy: boolean;
  onOpenPicker: () => void;
  onSubmit: () => void;
};

export function AddSetForm({
  exerciseName,
  reps,
  setReps,
  setsCount,
  setSetsCount,
  weight,
  setWeight,
  busy,
  onOpenPicker,
  onSubmit,
}: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Workout Log</Text>

      <Text style={styles.label}>Exercise</Text>
      <Pressable
        onPress={onOpenPicker}
        style={styles.picker}
        android_ripple={{ color: "#eee" }}
      >
        <Text style={styles.pickerText}>{exerciseName}</Text>
      </Pressable>

      <View style={styles.row}>
        <View style={styles.field}>
          <Text style={styles.label}>Reps</Text>
          <TextInput
            value={reps}
            onChangeText={setReps}
            keyboardType="number-pad"
            style={styles.input}
            placeholder="10"
          />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Sets</Text>
          <TextInput
            value={setsCount}
            onChangeText={setSetsCount}
            keyboardType="number-pad"
            style={styles.input}
            placeholder="1"
          />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Weight (kg)</Text>
          <TextInput
            value={weight}
            onChangeText={setWeight}
            keyboardType="decimal-pad"
            style={styles.input}
            placeholder="40"
          />
        </View>
      </View>

      <Pressable
        onPress={onSubmit}
        style={[styles.cta, busy && { opacity: 0.6 }]}
        disabled={busy}
      >
        {busy ? (
          <ActivityIndicator color={theme.colors.onPrimary} />
        ) : (
          <Text style={styles.ctaText}>Add Exercise</Text>
        )}
      </Pressable>
    </View>
  );
}
