import { useEffect } from "react";
import { Text, View, StyleSheet, Pressable, StatusBar, Alert } from "react-native";
import { router } from "expo-router";
import { initDatabase } from "@/lib/database";

export default function Index() {
  useEffect(() => {
    try {
      initDatabase();
    } catch (error) {
      Alert.alert("Database Error", "Failed to initialize database");
      throw error;
    }
  }, [])


  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.content}>
        <View style={styles.iconCircle}>
          <Text style={{ fontSize: 40 }}>📝</Text>
        </View>

        <View style={styles.textGroup}>
          <Text style={styles.title}>Mini Notes</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardText}>Ready to start writing?</Text>
          <Pressable 
            style={({ pressed }) => [
              styles.button,
              { opacity: pressed ? 0.8 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }
            ]} 
            onPress={() => router.push("/notes")}
          >
            <Text style={styles.buttonText}>View My Notes</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Logged in as User</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    elevation: 5,
  },
  textGroup: {
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 34,
    fontWeight: "800",
    color: "#1A1A1A",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginTop: 4,
  },
  card: {
    width: "100%",
    backgroundColor: "#FFF",
    padding: 24,
    borderRadius: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EEE",
  },
  cardText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#444",
    marginBottom: 16,
  },
  button: {
    backgroundColor: "#222",
    width: "100%",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#FFF",
    fontSize: 17,
    fontWeight: "600",
  },
  footer: {
    paddingBottom: 20,
    alignItems: "center",
  },
  footerText: {
    color: "#999",
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
});