import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  SectionList,
  Modal,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./style";
import { showAlert, confirmAction } from "../../lib/alert";
import { errorMessage } from "../../lib/errors";
import { useWorkout } from "../../hooks/useWorkout";

export default function LogToday() {
  const { exercises, sections, error, addSets, removeSet } = useWorkout();
  const [pickerOpen, setPickerOpen] = useState(false);

  // form
  const [pickedId, setPickedId] = useState("");
  const [reps, setReps] = useState("10");
  const [setsCount, setSetsCount] = useState("1");
  const [weight, setWeight] = useState("40");
  const [busy, setBusy] = useState(false);

  // Until the user picks one, use the first exercise
  const exerciseId = pickedId || exercises[0]?.id || "";
  const selectedExerciseName =
    exercises.find((e) => e.id === exerciseId)?.name || "Choose exercise";

  useEffect(() => {
    if (error) showAlert("Error", errorMessage(error));
  }, [error]);

  async function onAddExercise() {
    if (!exerciseId) return showAlert("Error", "Select an exercise.");
    const r = Number(reps);
    const w = Number(weight);
    const c = Math.min(20, Math.max(1, Math.floor(Number(setsCount)) || 1));
    if (!Number.isFinite(r) || r <= 0)
      return showAlert("Error", "Reps must be > 0.");
    if (!Number.isFinite(w) || w < 0)
      return showAlert("Error", "Weight must be ≥ 0.");

    setBusy(true);
    try {
      await addSets(exerciseId, r, w, c);
      setSetsCount("1");
    } catch (e) {
      showAlert("Error", errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <View style={styles.container}>
        {/* --- Existing card with form remains unchanged --- */}
        <View style={styles.card}>
          <Text style={styles.title}>Workout Log</Text>

          <Text style={styles.label}>Exercise</Text>
          <Pressable
            onPress={() => setPickerOpen(true)}
            style={styles.picker}
            android_ripple={{ color: "#eee" }}
          >
            <Text style={styles.pickerText}>{selectedExerciseName}</Text>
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
            onPress={onAddExercise}
            style={[styles.cta, busy && { opacity: 0.6 }]}
            disabled={busy}
          >
            {busy ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.ctaText}>Add Exercise</Text>
            )}
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>Today’s workout</Text>

          {/* Tip banner */}
          <View
            style={{
              borderRadius: 10,
              paddingVertical: 8,
              paddingHorizontal: 12,
              backgroundColor: "#FFF4EC",
              borderWidth: 1,
              borderColor: "rgba(255,106,0,0.25)",
              marginBottom: 8,
            }}
          >
            <Text style={{ color: "#9A3E00" }}>
              Press and hold a set to delete it.
            </Text>
          </View>

          <SectionList
            sections={sections}
            keyExtractor={(item) => item.id}
            ItemSeparatorComponent={() => <View style={styles.sep} />}
            SectionSeparatorComponent={() => <View style={{ height: 12 }} />}
            renderSectionHeader={({ section }) => (
              <Text style={styles.sectionTitle}>{section.title}</Text>
            )}
            renderItem={({ item }) => (
              <Pressable
                onLongPress={() =>
                  confirmAction(
                    "Delete set?",
                    "This action cannot be undone.",
                    async () => {
                      try {
                        await removeSet(item.id);
                      } catch (e) {
                        showAlert("Error", errorMessage(e));
                      }
                    },
                  )
                }
                android_ripple={{ color: "#eee" }}
                style={styles.setRow}
              >
                <Text style={styles.setMeta}>
                  Set {item.set_number ?? "—"} • {item.reps ?? 0} reps @{" "}
                  {item.weight_kg ?? 0} kg
                </Text>
              </Pressable>
            )}
            ListEmptyComponent={
              <Text style={styles.empty}>
                No sets yet. Add your first exercise.
              </Text>
            }
          />
        </View>
      </View>

      <Modal visible={pickerOpen} transparent animationType="fade">
        <Pressable
          onPress={() => setPickerOpen(false)}
          style={styles.modalBackdrop}
        >
          <View style={styles.modalCard}>
            <SectionList
              sections={[{ title: "Exercises", data: exercises }]}
              keyExtractor={(i) => i.id}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => {
                    setPickedId(item.id);
                    setPickerOpen(false);
                  }}
                  style={styles.modalItem}
                >
                  <Text style={styles.modalItemText}>{item.name}</Text>
                </Pressable>
              )}
              renderSectionHeader={({ section }) => (
                <Text style={[styles.sectionTitle, { padding: 12 }]}>
                  {section.title}
                </Text>
              )}
              ListEmptyComponent={
                <Text style={styles.modalEmpty}>No exercises</Text>
              }
            />
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}
