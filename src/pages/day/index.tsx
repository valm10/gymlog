import React, { useEffect, useState } from "react";
import theme from "../../global/themes";
import { showAlert } from "../../lib/alert";
import { View, Text, FlatList } from "react-native";
import { RouteProp, useRoute } from "@react-navigation/native";
import type { RootStackParamList } from "../../routes/types";
import {
  listExercisesDoneOnDate,
  type ExerciseSummaryForDate,
} from "../../services/sets";
import { errorMessage } from "../../lib/errors";
import { EmptyState, LoadingView } from "../../components/States";

type R = RouteProp<RootStackParamList, "DayWorkouts">;

export default function DayWorkouts() {
  const { params } = useRoute<R>();
  const { date } = params;

  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<ExerciseSummaryForDate[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const data = await listExercisesDoneOnDate(date);
        setItems(data);
      } catch (e) {
        showAlert("Error", errorMessage(e));
      } finally {
        setLoading(false);
      }
    })();
  }, [date]);

  if (loading) return <LoadingView />;

  return (
    <View
      style={{ flex: 1, padding: 16, backgroundColor: theme.colors.surface }}
    >
      <Text style={{ fontSize: 18, fontWeight: "700", marginBottom: 8 }}>
        Exercises on {date}
      </Text>

      <FlatList
        data={items}
        keyExtractor={(i) => i.exercise_id}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        renderItem={({ item }) => (
          <View
            style={{
              borderWidth: 1,
              borderColor: theme.colors.border,
              borderRadius: 12,
              padding: 12,
              backgroundColor: theme.colors.surfaceAlt,
            }}
          >
            <Text style={{ fontWeight: "700", color: theme.colors.text }}>
              {item.name}
            </Text>
            <Text style={{ marginTop: 4, color: "rgba(0,0,0,0.7)" }}>
              {item.sets} {item.sets === 1 ? "set" : "sets"}
              {item.lastReps != null || item.lastWeight != null
                ? ` • last: ${item.lastReps ?? "—"} reps @ ${item.lastWeight ?? "—"} kg`
                : ""}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <EmptyState
            title="Rest day"
            hint="No exercises were logged on this day."
          />
        }
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </View>
  );
}
