import React, { useEffect, useState } from "react";
import {
  View,Text,FlatList,TouchableOpacity,StatusBar
} from "react-native";
import { db } from "../firebase/firebase";
import {
  collection,
  getDocs,
  query,
  orderBy,
  limit
} from "firebase/firestore";


export default function HomeScreen({ user, goToUsers, logout, goToChat }) {
  const [chats, setChats] = useState([]);
  const [usersMap, setUsersMap] = useState({});

  useEffect(() => {
    const fetchUsers = async () => {
      const snap = await getDocs(collection(db, "users"));
      const map = {};
      snap.docs.forEach((doc) => {
        map[doc.id] = doc.data();
      });
      setUsersMap(map);
    };

    const fetchChats = async () => {
      const snap = await getDocs(collection(db, "chats"));

      const filtered = snap.docs
        .map((doc) => ({
          id: doc.id,
          ...doc.data()
        }))
        .filter((chat) => chat.participants?.includes(user.uid));

      const enriched = await Promise.all(
        filtered.map(async (chat) => {
          const msgSnap = await getDocs(
            query(
              collection(db, "chats", chat.id, "messages"),
              orderBy("createdAt", "desc"),
              limit(1)
            )
          );

          const lastMessage = msgSnap.docs[0]?.data();

          const otherUserId = chat.participants?.find(
            (id) => id !== user.uid
          );

          return {
            ...chat,
            lastMessage,
            otherUserId
          };
        })
      );

      setChats(enriched);
    };

    fetchUsers();
    fetchChats();
  }, []);

  const formatTime = (timestamp) => {
    if (!timestamp?.toDate) return "";
    return new Date(timestamp.toDate()).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const renderItem = ({ item }) => {
    const otherUser = usersMap[item.otherUserId];

    const isUnread =
      item.lastMessage && item.lastMessage.senderId !== user.uid;

    const initial =
      otherUser?.displayName?.[0]?.toUpperCase() || "?";

    return (
      <TouchableOpacity
        onPress={() =>
          goToChat({
            uid: item.otherUserId,
            displayName: otherUser?.displayName,
            email: otherUser?.email
          })
        }
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#2c2c2c",
          marginHorizontal: 16,
          marginBottom: 12,
          padding: 14,
          borderRadius: 16,

          shadowColor: "#000",
          shadowOpacity: 0.08,
          shadowRadius: 10,
          elevation: 3
        }}
      >
        {/* AVATAR */}
        <View
          style={{
            width: 50,
            height: 50,
            borderRadius: 25,
            backgroundColor: "#f7f7f7",
            justifyContent: "center",
            alignItems: "center",
            marginRight: 12
          }}
        >
          <Text style={{ color: "#000000", fontSize: 18, fontWeight: "bold" }}>
            {initial}
          </Text>
        </View>

        {/* CHAT INFO */}
        <View style={{ flex: 1 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between"
            }}
          >
            <Text
              style={{
                fontSize: 16,
                fontWeight: isUnread ? "700" : "600",
                color: "#111"
              }}
            >
              {otherUser?.displayName || "Unknown User"}
            </Text>

            <Text style={{ fontSize: 12, color: "#9ca3af" }}>
              {formatTime(item.lastMessage?.createdAt)}
            </Text>
          </View>

          <Text
            numberOfLines={1}
            style={{
              marginTop: 4,
              fontSize: 13,
              color: isUnread ? "#111" : "#6b7280",
              fontWeight: isUnread ? "600" : "400"
            }}
          >
            {item.lastMessage?.text || "No messages yet"}
          </Text>
        </View>

        {/* UNREAD DOT */}
        {isUnread && (
          <View
            style={{
              width: 10,
              height: 10,
              borderRadius: 5,
              backgroundColor: "#ffffff",
              marginLeft: 10
            }}
          />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#000000" }}>
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <View
        style={{
          paddingTop: 35,
          paddingBottom: 35,
          paddingHorizontal: 16,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <Text style={{ fontSize: 28, fontWeight: "bold", color: "#fff" }}>
          Chats 
        </Text>

        <TouchableOpacity
          onPress={goToUsers}
          style={{
            backgroundColor: "#fcfcfc",
            paddingVertical: 8,
            paddingHorizontal: 14,
            borderRadius: 20
          }}
        >
          <Text style={{ color: "#020202", fontWeight: "600" }}>
            Users
          </Text>
        </TouchableOpacity>
      </View>

      {/* CHAT AREA */}
      <View
        style={{
          flex: 1,
          backgroundColor: "#f8fafc",
          borderTopLeftRadius: 28,
          borderTopRightRadius: 28,
          paddingTop: 10
        }}
      >
        <FlatList
          data={chats}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
          ListEmptyComponent={
            <Text
              style={{
                textAlign: "center",
                marginTop: 60,
                color: "#9ca3af"
              }}
            >
              No chats 
            </Text>
          }
        />
      </View>

      {/* LOGOUT */}
      <View style={{ padding: 16, backgroundColor: "#f8fafc" }}>
        <TouchableOpacity
          onPress={logout}
          style={{
            backgroundColor: "#0f0f0f",
            padding: 14,
            borderRadius: 14,
            alignItems: "center"
          }}
        >
          <Text style={{ color: "white", fontWeight: "600" }}>
            Logout
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}