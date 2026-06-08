import { useState, useEffect } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ActivityIndicator, KeyboardAvoidingView, Platform
} from "react-native";

// Import Firebase authentication and database
import { auth, db } from "../firebaseConfig";
import { signOut } from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";

export default function HomeScreen({ navigation }) {

  // State to store current note input
  const [note, setNote] = useState("");

  // State to store fetched note from Firebase
  const [savedNote, setSavedNote] = useState("");

  // Loading state for save button
  const [loading, setLoading] = useState(false);

  // Status message (success/error)
  const [status, setStatus] = useState("");

  // Get currently logged-in user
  const user = auth.currentUser;

  // Fetch note when screen loads
  useEffect(() => {
    fetchNote();
  }, []);

  // Function to fetch note from Firestore
  const fetchNote = async () => {
    try {
      const docRef = doc(db, "users", user.uid); // reference to user document
      const docSnap = await getDoc(docRef); // get document data

      if (docSnap.exists()) {
        // If note exists, set it to state
        setSavedNote(docSnap.data().note || "");
      }
    } catch (e) {
      console.log(e); // log error
    }
  };

  // Function to save note to Firebase
  const handleSave = async () => {
    setLoading(true);  // show loader
    setStatus("");     // clear previous status

    try {
      // Save note in Firestore under user document
      await setDoc(doc(db, "users", user.uid), { note });

      setSavedNote(note); // update UI immediately
      setStatus("✓ Saved successfully"); // success message
    } catch (e) {
      setStatus("Error saving: " + e.message); // error message
    }

    setLoading(false); // hide loader
  };

  // Logout function
  const handleLogout = async () => {
    await signOut(auth);           // sign out user
    navigation.replace("Login");   // navigate to login screen
  };

  return (
    // Prevent keyboard from covering input field
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >

      {/* Header section */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello 👋</Text>
          {/* Show user email */}
          <Text style={styles.email}>{user?.email}</Text>
        </View>

        {/* Logout button */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Note input card */}
      <View style={styles.card}>
        <Text style={styles.label}>Your Note</Text>

        {/* Text input for note */}
        <TextInput
          style={styles.input}
          placeholder="Enter your note..."
          placeholderTextColor="#888"
          value={note}
          onChangeText={setNote}
          multiline
        />

        {/* Show loader while saving */}
        {loading ? (
          <ActivityIndicator color="#6C63FF" style={{ marginTop: 14 }} />
        ) : (
          // Save button
          <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
            <Text style={styles.saveBtnText}>Save to Firebase</Text>
          </TouchableOpacity>
        )}

        {/* Status message */}
        {status ? <Text style={styles.status}>{status}</Text> : null}
      </View>

      {/* Show saved note if available */}
      {savedNote ? (
        <View style={styles.savedCard}>
          <Text style={styles.savedLabel}>Saved Data</Text>
          <Text style={styles.savedText}>{savedNote}</Text>
        </View>
      ) : null}

    </KeyboardAvoidingView>
  );
}

// Styles for UI
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F0F1A",
    paddingHorizontal: 24,
    paddingTop: 60,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 32,
  },

  greeting: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  email: {
    fontSize: 13,
    color: "#888",
    marginTop: 2,
  },

  logoutBtn: {
    backgroundColor: "#1C1C2E",
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#FF6B6B",
  },

  logoutText: {
    color: "#FF6B6B",
    fontWeight: "600",
    fontSize: 13,
  },

  card: {
    backgroundColor: "#1C1C2E",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#2E2E45",
    marginBottom: 20,
  },

  label: {
    color: "#AAA",
    fontSize: 13,
    marginBottom: 10,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },

  input: {
    color: "#FFF",
    fontSize: 15,
    backgroundColor: "#0F0F1A",
    borderRadius: 10,
    padding: 14,
    minHeight: 80,
    borderWidth: 1,
    borderColor: "#2E2E45",
    textAlignVertical: "top",
  },

  saveBtn: {
    backgroundColor: "#6C63FF",
    borderRadius: 10,
    padding: 14,
    alignItems: "center",
    marginTop: 14,
  },

  saveBtnText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 15,
  },

  status: {
    color: "#6DFFB3",
    marginTop: 10,
    fontSize: 13,
    textAlign: "center",
  },

  savedCard: {
    backgroundColor: "#1C1C2E",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#6C63FF44",
  },

  savedLabel: {
    color: "#6C63FF",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 8,
  },

  savedText: {
    color: "#FFF",
    fontSize: 15,
    lineHeight: 22,
  },
});