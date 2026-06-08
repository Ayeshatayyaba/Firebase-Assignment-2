import { useState } from "react"; // Hook to manage state
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ActivityIndicator, KeyboardAvoidingView, Platform
} from "react-native";

// Firebase authentication config
import { auth } from "../firebaseConfig";

// Firebase functions for authentication
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";

// Main component
export default function LoginScreen({ navigation }) {

  // State variables
  const [email, setEmail] = useState("");        // stores email
  const [password, setPassword] = useState("");  // stores password
  const [loading, setLoading] = useState(false); // loading indicator
  const [error, setError] = useState("");        // error message

  // Register new user
  const handleRegister = async () => {
    setError("");       // clear error
    setLoading(true);   // start loading
    try {
      await createUserWithEmailAndPassword(auth, email, password); // create account
      navigation.replace("Home"); // go to Home screen
    } catch (e) {
      setError(e.message); // show error
    }
    setLoading(false); // stop loading
  };

  // Login existing user
  const handleLogin = async () => {
    setError("");
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password); // login
      navigation.replace("Home"); // go to Home screen
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
  };

  return (
    // Adjusts layout when keyboard appears
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >

      {/* Title */}
      <Text style={styles.title}>Welcome</Text>
      <Text style={styles.subtitle}>Sign in to continue</Text>

      {/* Show error if exists */}
      {error ? <Text style={styles.error}>{error}</Text> : null}

      {/* Email input */}
      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#888"
        value={email}
        onChangeText={setEmail} // update email
        autoCapitalize="none"
        keyboardType="email-address"
      />

      {/* Password input */}
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#888"
        value={password}
        onChangeText={setPassword} // update password
        secureTextEntry // hide password text
      />

      {/* Show loader or buttons */}
      {loading ? (
        <ActivityIndicator color="#6C63FF" size="large" style={{ marginTop: 20 }} />
      ) : (
        <>
          {/* Login button */}
          <TouchableOpacity style={styles.btnPrimary} onPress={handleLogin}>
            <Text style={styles.btnText}>Login</Text>
          </TouchableOpacity>

          {/* Register button */}
          <TouchableOpacity style={styles.btnSecondary} onPress={handleRegister}>
            <Text style={styles.btnTextSecondary}>Register</Text>
          </TouchableOpacity>
        </>
      )}
    </KeyboardAvoidingView>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F0F1A", // background color
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
  },
  title: {
    fontSize: 36,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 6,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 15,
    color: "#888",
    marginBottom: 36,
  },
  input: {
    width: "100%",
    backgroundColor: "#1C1C2E",
    borderRadius: 12,
    padding: 16,
    color: "#FFF",
    fontSize: 15,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#2E2E45",
  },
  btnPrimary: {
    width: "100%",
    backgroundColor: "#6C63FF", // main button
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginTop: 8,
  },
  btnSecondary: {
    width: "100%",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#6C63FF",
  },
  btnText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 16,
  },
  btnTextSecondary: {
    color: "#6C63FF",
    fontWeight: "700",
    fontSize: 16,
  },
  error: {
    color: "#FF6B6B", // error text color
    marginBottom: 12,
    fontSize: 13,
    textAlign: "center",
  },
});