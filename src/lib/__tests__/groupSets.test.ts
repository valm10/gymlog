import { groupSetsByExercise } from "../groupSets";
import type { SetRow } from "../../services/sets";

function makeSet(id: string, exerciseId: string, setNumber: number): SetRow {
  return {
    id,
    workout_id: "w1",
    exercise_id: exerciseId,
    set_number: setNumber,
    reps: 10,
    weight_kg: 40,
    created_at: "",
    exercises: null,
  };
}

describe("groupSetsByExercise", () => {
  it("groups by exercise in first-seen order and sorts by set number", () => {
    const sets = [
      makeSet("a", "bench", 2),
      makeSet("b", "squat", 1),
      makeSet("c", "bench", 1),
    ];
    const result = groupSetsByExercise(sets, {
      bench: "Bench",
      squat: "Squat",
    });

    expect(result.map((g) => g.title)).toEqual(["Bench", "Squat"]);
    expect(result[0].data.map((s) => s.id)).toEqual(["c", "a"]);
  });

  it("uses 'Exercise' when the name is unknown", () => {
    // Arrange: one set for an exercise with no name
    const sets = [makeSet("x", "mystery", 1)];
    // Act
    const result = groupSetsByExercise(sets, {});
    // Assert
    expect(result[0].title).toBe("Exercise");
  });
});
