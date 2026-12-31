import React, { useEffect, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import dayjs from "dayjs";
import theme from "../../global/themes";
import { EmptyState, LoadingView } from "../../components/States";
import { ExercisePicker } from "../log/components/ExercisePicker";
import { listExercises, type Exercise } from "../../services/exercises";
import { listExerciseHistory } from "../../services/sets";
import { bestSetPerDay, personalBest, type DayBest } from "../../lib/progress";
import { errorMessage } from "../../lib/errors";

export default function Progress() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [days, setDays] = useState<DayBest[] | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedId = pickedId ?? exercises[0]?.id;
  const selected = exercises.find((e) => e.id === selectedId);

  useEffect(() => {
    listExercises()
      .then(setExercises)
      .catch((e) => setError(errorMessage(e)));
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    let cancelled = false;
    listExerciseHistory(selectedId)
      .then((rows) => {
        if (!cancelled) setDays(bestSetPerDay(rows));
      })
      .catch((e) => {
        if (!cancelled) setError(errorMessage(e));
      });
    return () => {
      cancelled = true;
      setDays(null);
    };
  }, [selectedId]);

  if (error) return <EmptyState title="Couldn't load progress" hint={error} />;
  if (!selected || days === null) return <LoadingView />;

  const best = personalBest(days);

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.picker}
        onPress={() => setPickerOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={`Exercise: ${selected.name}. Change exercise`}
      >
        <Text style={styles.pickerText}>{selected.name}</Text>
        <MaterialIcons name="expand-more" size={22} color={theme.colors.text} />
      </Pressable>

      {best ? (
        <>
          <View style={styles.pbCard}>
            <Text style={styles.pbLabel}>Personal best</Text>
            <Text style={styles.pbValue}>
              {best.weightKg} kg × {best.reps}
            </Text>
            <Text style={styles.pbDate}>
              {dayjs(best.date).format("D MMM YYYY")}
            </Text>
          </View>

          <FlatList
            data={days}
            keyExtractor={(d) => d.date}
            renderItem={({ item }) => (
              <View
                style={styles.row}
                accessible
                accessibilityLabel={`${dayjs(item.date).format("D MMMM")}: ${item.weightKg} kilos for ${item.reps} reps`}
              >
                <Text style={styles.rowDate}>
                  {dayjs(item.date).format("D MMM")}
                </Text>
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.bar,
                      {
                        width: `${best.weightKg > 0 ? (item.weightKg / best.weightKg) * 100 : 100}%`,
                      },
                    ]}
                  />
                </View>
                <Text style={styles.rowValue}>
                  {item.weightKg} × {item.reps}
                </Text>
              </View>
            )}
          />
        </>
      ) : (
        <EmptyState
          title="No sets for this exercise yet"
          hint="Log a workout and your progress shows up here."
        />
      )}

      <ExercisePicker
        visible={pickerOpen}
        exercises={exercises}
        onPick={setPickedId}
        onClose={() => setPickerOpen(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing.md,
    gap: theme.spacing.md,
    backgroundColor: theme.colors.background,
  },
  picker: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  pickerText: { fontSize: 16, fontWeight: "600", color: theme.colors.text },
  pbCard: {
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.primary,
  },
  pbLabel: { color: theme.colors.onPrimary, fontWeight: "600" },
  pbValue: { color: theme.colors.onPrimary, fontSize: 28, fontWeight: "800" },
  pbDate: { color: theme.colors.onPrimary },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.sm,
    paddingVertical: theme.spacing.sm,
  },
  rowDate: { width: 56, color: theme.colors.textMuted },
  barTrack: {
    flex: 1,
    height: 10,
    borderRadius: 5,
    backgroundColor: theme.colors.surfaceAlt,
    overflow: "hidden",
  },
  bar: { height: 10, borderRadius: 5, backgroundColor: theme.colors.primary },
  rowValue: {
    width: 72,
    textAlign: "right",
    fontWeight: "600",
    color: theme.colors.text,
  },
});
