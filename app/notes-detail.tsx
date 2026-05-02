import { StyleSheet, Text, View, Pressable } from "react-native";
import React from "react";
import { useLocalSearchParams, router } from "expo-router";

export default function NotesDetailScreen() {

  const { id, title, description, category } = useLocalSearchParams<{
    id: string;
    title: string;
    description: string;
    category: string;
  }>();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{category}</Text>
          </View>
          <Text style={styles.idText}>ID #{id}</Text>
        </View>

        <Text style={styles.title}>{title}</Text>

        <View style={styles.divider} />
        <Text style={styles.bodyText}>{description}</Text>
      </View>

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [
            styles.backButton,
            pressed && { opacity: 0.7 },
          ]}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>Close Note</Text>
        </Pressable>
        <Pressable style={styles.editButton} onPress={() => router.push({
          pathname: "/edit-task",
          params: {id, title, description, category}
        })}>
          <Text style={styles.editButtonText}>Edit Note</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  categoryBadge: {
    backgroundColor: "#F2F2F7",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#222",
    textTransform: "uppercase",
  },
  idText: {
    fontSize: 12,
    color: "#AEAEB2",
    fontFamily: "System",
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#1C1C1E",
    lineHeight: 38,
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E5EA",
    marginVertical: 24,
  },
  bodyText: {
    fontSize: 18,
    lineHeight: 26,
    color: "#3A3A3C",
  },
  editButton: {
    backgroundColor: "#1565c0",
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 16,
  },
  editButtonText: {
    color: "#ffff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  },
  footer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: "#F2F2F7",
  },
  backButton: {
    backgroundColor: "#1C1C1E",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  backButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
