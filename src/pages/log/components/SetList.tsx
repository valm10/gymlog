import React from "react";
import theme from "../../../global/themes";
import { Pressable, SectionList, Text, View } from "react-native";
import { styles } from "../style";
import { confirmAction } from "../../../lib/alert";
import type { Section } from "../../../lib/groupSets";
import { EmptyState } from "../../../components/States";

type Props = {
  sections: Section[];
  onDelete: (id: string) => void;
};

export function SetList({ sections, onDelete }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Today’s workout</Text>

      {/* Tip banner */}
      <View
        style={{
          borderRadius: 10,
          paddingVertical: 8,
          paddingHorizontal: 12,
          backgroundColor: theme.colors.tipBackground,
          borderWidth: 1,
          borderColor: "rgba(255,106,0,0.25)",
          marginBottom: 8,
        }}
      >
        <Text style={{ color: theme.colors.tipText }}>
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
                () => onDelete(item.id),
              )
            }
            android_ripple={{ color: "#eee" }}
            style={styles.setRow}
            accessibilityHint="Long press to delete this set"
          >
            <Text style={styles.setMeta}>
              Set {item.set_number ?? "—"} • {item.reps} reps @ {item.weight_kg}{" "}
              kg
            </Text>
          </Pressable>
        )}
        ListEmptyComponent={
          <EmptyState
            title="No sets yet"
            hint="Pick an exercise above and press Add Exercise."
          />
        }
      />
    </View>
  );
}
