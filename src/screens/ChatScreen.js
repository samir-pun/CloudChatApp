import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform
} from "react-native";
import { db } from "../firebase/firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp
} from "firebase/firestore";

export default function ChatScreen({ user, receiver, goBack }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const chatId =
    user?.uid && receiver?.uid
      ? user.uid > receiver.uid
        ? user.uid + "_" + receiver.uid
        : receiver.uid + "_" + user.uid
      : null;

  useEffect(() => {
    if (!chatId) return;

    const q = query(
      collection(db, "chats", chatId, "messages"),
      orderBy("createdAt", "asc")
    );

    const unsub = onSnapshot(q, (snap) => {
      setMessages(
        snap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }))
      );
    });

    return unsub;
  }, [chatId]);

  const sendMessage = async () => {
    if (!message.trim() || !chatId) return;

    await addDoc(collection(db, "chats", chatId, "messages"), {
      text: message,
      senderId: user.uid,
      createdAt: serverTimestamp()
    });

    setMessage("");
  };

  const renderItem = ({ item }) => {
    const isMe = item.senderId === user.uid;

    return (
      <View
        style={{
          alignSelf: isMe ? "flex-end" : "flex-start",
          backgroundColor: isMe ? "#ffffff" : "#2a2a2a",
          paddingVertical: 10,
          paddingHorizontal: 14,
          borderRadius: 16,
          marginVertical: 4,
          maxWidth: "80%"
        }}
      >
        <Text
          style={{
            color: isMe ? "#000" : "#fff",
            fontSize: 15
          }}
        >
          {item.text}
        </Text>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#000" }}>
      
      {/* head */}
      <View
        style={{
          paddingTop: 50,
          paddingBottom: 15,
          paddingHorizontal: 16,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#000"
        }}
      >
        <TouchableOpacity onPress={goBack}>
          <Text style={{ color: "#fff", fontSize: 16 }}>⬅ Back</Text>
        </TouchableOpacity>

        <Text style={{ color: "#fff", fontSize: 18, fontWeight: "bold" }}>
          {receiver?.displayName || receiver?.email}
        </Text>

        <View style={{ width: 50 }} />
      </View>

      {}
      <View
        style={{
          flex: 1,
          backgroundColor: "#111",
          borderTopLeftRadius: 28,
          borderTopRightRadius: 28,
          padding: 12
        }}
      >
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 10 }}
        />

        {}
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: "#1f1f1f",
              borderRadius: 25,
              paddingHorizontal: 12,
              paddingVertical: 8,
              marginTop: 10
            }}
          >
            <TextInput
              value={message}
              onChangeText={setMessage}
              placeholder="Type a message..."
              placeholderTextColor="#aaa"
              style={{
                flex: 1,
                color: "#fff",
                paddingHorizontal: 10
              }}
            />

            <TouchableOpacity
              onPress={sendMessage}
              style={{
                backgroundColor: "#ffffff",
                paddingVertical: 8,
                paddingHorizontal: 14,
                borderRadius: 20
              }}
            >
              <Text style={{ color: "#000", fontWeight: "bold" }}>
                Send
              </Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </View>
    </View>
  );
}