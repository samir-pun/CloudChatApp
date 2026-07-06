import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert
} from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../firebase/firebase";

export default function RegisterScreen({ onRegister, goToLogin }) {
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    if (!username || !email || !password) {
      Alert.alert("Error", "Please fill all required fields");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        username: username.toLowerCase(),
        displayName: displayName || username,
        email: email,
        createdAt: serverTimestamp()
      });

      onRegister(user);
    } catch (error) {
      console.log("Register error:", error.message);
      Alert.alert("Register Failed", error.message);
    }
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#000",
        justifyContent: "center",
        padding: 20
      }}
    >
      {/* TITLE */}
      <Text
        style={{
          fontSize: 30,
          fontWeight: "bold",
          color: "#fff",
          marginBottom: 25,
          textAlign: "center"
        }}
      >
        Create Account
      </Text>

      {/*  */}
      <View
        style={{
          backgroundColor: "#111",
          padding: 20,
          borderRadius: 20
        }}
      >
        {/* username */}
        <TextInput
          placeholder="Username"
          placeholderTextColor="#888"
          value={username}
          onChangeText={setUsername}
          style={{
            backgroundColor: "#1f1f1f",
            color: "#fff",
            padding: 14,
            borderRadius: 12,
            marginBottom: 12
          }}
        />

        {/* display-name  */}
        <TextInput
          placeholder="Display Name (optional)"
          placeholderTextColor="#888"
          value={displayName}
          onChangeText={setDisplayName}
          style={{
            backgroundColor: "#1f1f1f",
            color: "#fff",
            padding: 14,
            borderRadius: 12,
            marginBottom: 12
          }}
        />

        {/* email */}
        <TextInput
          placeholder="Email"
          placeholderTextColor="#888"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          style={{
            backgroundColor: "#1f1f1f",
            color: "#fff",
            padding: 14,
            borderRadius: 12,
            marginBottom: 12
          }}
        />

        {/* password */}
        <TextInput
          placeholder="Password"
          placeholderTextColor="#888"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={{
            backgroundColor: "#1f1f1f",
            color: "#fff",
            padding: 14,
            borderRadius: 12,
            marginBottom: 20
          }}
        />

        {/* registe-button  */}
        <TouchableOpacity
          onPress={register}
          activeOpacity={0.8}
          style={{
            backgroundColor: "#eeaf02",
            padding: 14,
            borderRadius: 12,
            alignItems: "center"
          }}
        >
          <Text style={{ color: "#000", fontWeight: "bold" }}>
            Create Account
          </Text>
        </TouchableOpacity>

        {}
        <TouchableOpacity
          onPress={goToLogin}
          style={{ marginTop: 15, alignItems: "center" }}
        >
          <Text style={{ color: "#9ca3af" }}>
            Already have an account?{" "}
            <Text style={{ color: "#fff", fontWeight: "bold" }}>
              Login
            </Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}