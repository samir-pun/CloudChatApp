import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";

export default function LoginScreen({ onLogin, goToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      onLogin(userCredential.user);
    } catch (error) {
      console.log("Login error:", error.message);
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
      {/* tille */}
      <Text
        style={{
          fontSize: 32,
          fontWeight: "bold",
          color: "#fff",
          marginBottom: 30,
          textAlign: "center"
        }}
      >
        Welcome Back!
      </Text>

      {/*  */}
      <View
        style={{
          backgroundColor: "#111",
          padding: 20,
          borderRadius: 20
        }}
      >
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

        {/* passwr */}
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

        {/* login-but */}
        <TouchableOpacity
          onPress={login}
          style={{
            backgroundColor: "#eeaf02",
            padding: 14,
            borderRadius: 12,
            alignItems: "center"
          }}
        >
          <Text style={{ color: "#000", fontWeight: "bold" }}>
            Login
          </Text>
        </TouchableOpacity>

        {/* register-klink  */}
        <TouchableOpacity
          onPress={goToRegister}
          style={{ marginTop: 15, alignItems: "center" }}
        >
          <Text style={{ color: "#9ca3af" }}>
            Don’t have an account?{" "}
            <Text style={{ color: "#fff", fontWeight: "bold" }}>
              Sign up
            </Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}