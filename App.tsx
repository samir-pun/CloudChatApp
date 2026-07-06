import React, { useEffect, useState } from "react";
import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";
import HomeScreen from "./src/screens/HomeScreen";
import UsersScreen from "./src/screens/UsersScreen";
import ChatScreen from "./src/screens/ChatScreen";

import { auth } from "./src/firebase/firebase";
import { onAuthStateChanged, User } from "firebase/auth";

export default function App() {
  //   staess
  const [user, setUser] = useState<User | null>(null);
  const [screen, setScreen] = useState<string>("home");
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  //  -auth  
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (u: User | null) => {
        setUser(u);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  if (loading) return null;

  //   login-flow
  if (!user) {
    if (screen === "register") {
      return (
        <RegisterScreen
          onRegister={() => setScreen("home")}
          goToLogin={() => setScreen("login")}
        />
      );
    }

    return (
      <LoginScreen
        onLogin={() => setScreen("home")}
        goToRegister={() => setScreen("register")}
      />
    );
  }

  //  user- 
  if (screen === "users") {
    return (
      <UsersScreen
        goToChat={(u: any) => {
          setSelectedUser(u);
          setScreen("chat");
        }}
        goToHome={() => setScreen("home")}
      />
    );
  }

  //  chat 
  if (screen === "chat") {
    return (
      <ChatScreen
        user={user}
        receiver={selectedUser}
        goBack={() => setScreen("home")}
      />
    );
  }

  //  home 
  return (
    <HomeScreen
      user={user}
      goToUsers={() => setScreen("users")}
      logout={() => auth.signOut()}

      //  opening-chat 
      goToChat={(u: any) => {
        setSelectedUser(u);
        setScreen("chat");
      }}
    />
  );
}