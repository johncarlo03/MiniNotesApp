import { useState } from 'react'
import { router, useLocalSearchParams } from 'expo-router'
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import Toast from 'react-native-toast-message'
import { editNotes } from '@/lib/database';

const categoryOptions = ["School", "House", "Personal"];

export default function EditNotesScreen() {
    const params = useLocalSearchParams<{
        id: string;
        title: string;
        description: string;
        category: string;
    }>()

    const [title, setTitle] = useState(params.title || "");
    const [category, setCategory] = useState(params.category || "Personal");
    const [description, setDescription] = useState(params.description || "");

    const [error, setError] = useState<string | null>(null);

    const handleEdit = () => {

        setError(null);

        try {
            if(!title.trim()){
                throw new Error("Notes title is required!");
            }

            editNotes(Number(params.id), title, category, description);

            Toast.show({
            type: 'success',
            text1: 'Success!',
            text2: `"${title}" has been updated.`,
            position: 'top',
            visibilityTime: 5000,
        });

            router.replace("/notes");
        } catch (err) {
            const message = err instanceof Error ? err.message : "Something went wrong.";
            setError(message);

            Toast.show({
            type: 'error',
            text1: 'Error',
            text2: message
        });
        }
    }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Edit Notes</Text>
      <TextInput
        style={[
          styles.input, 
          error ? styles.inputError : null 
        ]}
        placeholder="Enter notes title"
        value={title}
        onChangeText={(text) => {
            setTitle(text);
            if(error) setError(null);
        }}
      />

      <TextInput
        style={[
          styles.input, styles.textArea,
          error ? styles.inputError : null 
        ]}
        placeholder="Enter notes description"
        value={description}
        onChangeText={(text) => {
            setDescription(text);
            if(error) setError(null);
        }}
        multiline
      />

      <Text style={styles.label}>Select Category</Text>
      <View style={styles.categoryContainer}>
        {categoryOptions.map((option) => (
            <Pressable
                key={option}
                style={[
                    styles.categoryButton,
                    category === option && styles.categoryButtonActive,
                ]}
                onPress={() => setCategory(option)}
                >
                    <Text style={[
                    styles.categoryButtonText,
                    category === option && styles.categoryButtonTextActive,
                ]}
                    >{option}</Text>
                </Pressable>
        ))}
      </View>

      {error && <Text style={styles.errorText}>{error}</Text>}

      <Pressable style={styles.button} onPress={handleEdit}> 
        <Text style={styles.buttonText}>
            Update Notes
        </Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: 20
    },

    input: {
        borderWidth: 1,
        borderTopColor: "#ccc",
        borderRadius: 8,
        padding: 12,
        marginBottom: 16,
    },

    textArea: {
        minHeight: 100,
        textAlignVertical: "top",
    },

    label: {
        fontSize: 16,
        fontWeight: "600",
        marginBottom: 10,
    },

    categoryContainer: {
        flexDirection: "row",
        gap: 10,
        marginBottom: 20,
        flexWrap: "wrap",
    },

    categoryButton: {
        borderWidth: 1,
        borderColor: "#999",
        borderRadius: 8,
        paddingVertical: 10,
        paddingHorizontal: 14,
        backgroundColor: "#FFF",
    },

    categoryButtonActive:{
        backgroundColor: "#111",
        borderColor: "#111",

    },

    categoryButtonText: {
        color: "#111",
        fontWeight: "600",
    },

    categoryButtonTextActive: {
        color: "#fff",
    },
    
    button: {
        backgroundColor: "#111",
        padding: 14,
        borderRadius: 8,
    },  

    inputError: {
        borderColor: '#FF3B30',
        backgroundColor: '#FFF2F2',
    },

    errorText: {
        marginTop: -9,
        marginBottom: 5,
        color: '#FF3B30',
        fontSize: 14,
        fontWeight: '500',
    },

    buttonText: {
        color: "#fff",
        textAlign: "center",
        fontWeight: "600"
    },

    title: {
        fontSize: 26,
        fontWeight: "700",
        marginBottom: 16,
    },
    
})