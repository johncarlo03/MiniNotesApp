import { Pressable, StyleSheet, Text, View, FlatList, Alert, } from "react-native";
import React, { useCallback, useState } from "react";
import { router, useFocusEffect } from "expo-router";
import { getNotes, deleteNotes, Note } from "@/lib/database";

export default function Notes() {
  const [notes, setNotes] = useState<Note[]>([]);

  const loadNotes = () => {
    try {
      const data = getNotes();
      setNotes(data);
    } catch (error) {
      Alert.alert("Load Error", "Failed to load tasks");
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadNotes();
    }, []),
  );

  const handleDelete = (id: number) => {
    Alert.alert(
      "Delete Note",
      "Are you sure you want to delete this note? This action cannot be undone.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            try {
              deleteNotes(id);
              loadNotes();
            } catch (error) {
              Alert.alert("Delete Error", "Failed to delete task");
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Notes</Text>
        <Text style={styles.count}>{notes.length} notes</Text>
      </View>

      <Pressable style={styles.fab} onPress={() => router.push("/add-notes")}>
        <Text style={styles.fabText}>+</Text>
      </Pressable>

      {notes.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>📂</Text>
          <Text style={styles.emptyTitle}>No notes found</Text>
          <Text style={styles.emptySubtitle}>
            Tap the plus button to create your first note and stay organized!
          </Text>
        </View>
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <Pressable
              style={({ pressed }) => [
                styles.noteCard,
                pressed && styles.noteCardPressed,
              ]}
              onPress={() =>
                router.push({
                  pathname: "/notes-detail",
                  params: {
                    id: item.id,
                    title: item.title,
                    category: item.category,
                    description: item.description,
                  },
                })
              }
            >
              <View style={styles.cardInfo}>
                <Text style={styles.noteTitle}>{item.title}</Text>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryText}>{item.category}</Text>
                </View>
              </View>
              <Pressable
                style={styles.deleteButton}
                onPress={(e) => handleDelete(item.id)}
              >
                <Text style={styles.deleteButtonText}>Delete</Text>
              </Pressable>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F7",
  },
  header: {
    padding: 20,
    paddingBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#1C1C1E",
  },
  count: {
    fontSize: 16,
    color: "#8E8E93",
    fontWeight: "500",
  },
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
    marginTop: -80,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
    opacity: 0.5,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1C1C1E",
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 15,
    color: "#8E8E93",
    textAlign: "center",
    lineHeight: 20,
  },
  deleteButton: {
    backgroundColor: "#FFE5E5",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginLeft: 10,
  },
  deleteButtonText: {
    color: "#FF3B30",
    fontSize: 14,
    fontWeight: "700",
  },
  cardInfo: {
    flex: 1,
  },
  noteCard: {
    backgroundColor: "#FFF",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  emptyText: {},
  noteCardPressed: {
    backgroundColor: "#F9F9F9",
    transform: [{ scale: 0.98 }],
  },
  noteTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#2C2C2E",
    marginBottom: 6,
  },
  categoryBadge: {
    backgroundColor: "#E5E5EA",
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  categoryText: {
    fontSize: 12,
    color: "#48484A",
    fontWeight: "600",
    textTransform: "uppercase",
  },
  chevron: {
    fontSize: 24,
    color: "#C7C7CC",
    marginLeft: 10,
  },
  fab: {
    position: "absolute",
    bottom: 30,
    right: 30,
    backgroundColor: "#222",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
    elevation: 5,
  },
  fabText: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "300",
    marginTop: -4,
  },
});
