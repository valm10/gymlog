import React, { useEffect, useState } from "react";
import { SetList } from "./components/SetList";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./style";
import { showAlert } from "../../lib/alert";
import { errorMessage } from "../../lib/errors";
import { useWorkout } from "../../hooks/useWorkout";
import { ExercisePicker } from "./components/ExercisePicker";
import { AddSetForm } from "./components/AddSetForm";
import { LIMITS, validateSetInput } from "../../lib/validation";
import { LoadingView } from "../../components/States";

export default function LogToday() {
  const { loading, exercises, sections, error, addSets, removeSet } =
    useWorkout();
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
    const c = Math.min(
      LIMITS.maxSetsAtOnce,
      Math.max(1, Math.floor(Number(setsCount)) || 1),
    );
    const problem = validateSetInput(r, w);
    if (problem) return showAlert("Check your set", problem);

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

  async function onDeleteSet(id: string) {
    try {
      await removeSet(id);
    } catch (e) {
      showAlert("Error", errorMessage(e));
    }
  }
  if (loading) return <LoadingView />;
  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <View style={styles.container}>
        <AddSetForm
          exerciseName={selectedExerciseName}
          reps={reps}
          setReps={setReps}
          setsCount={setsCount}
          setSetsCount={setSetsCount}
          weight={weight}
          setWeight={setWeight}
          busy={busy}
          onOpenPicker={() => setPickerOpen(true)}
          onSubmit={onAddExercise}
        />
        <SetList sections={sections} onDelete={onDeleteSet} />
      </View>
      <ExercisePicker
        visible={pickerOpen}
        exercises={exercises}
        onPick={setPickedId}
        onClose={() => setPickerOpen(false)}
      />
    </SafeAreaView>
  );
}
