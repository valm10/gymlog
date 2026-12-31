import React from "react";
import { Modal, Pressable, SectionList, Text, View } from "react-native";
import { styles } from "../style";
import type { Exercise } from "../../../services/exercises";

type Props = {
  visible: boolean;
  exercises: Exercise[];
  onPick: (id: string) => void;
  onClose: () => void;
};

export function ExercisePicker({ visible, exercises, onPick, onClose }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <Pressable
        onPress={onClose}
        style={styles.modalBackdrop}
        accessibilityRole="button"
        accessibilityLabel="Close exercise list"
      >
        <View style={styles.modalCard}>
          <SectionList
            sections={[{ title: "Exercises", data: exercises }]}
            keyExtractor={(i) => i.id}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => {
                  onPick(item.id);
                  onClose();
                }}
                style={styles.modalItem}
                accessibilityRole="button"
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
  );
}
