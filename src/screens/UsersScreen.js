import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { collection, getDocs } from "firebase/firestore";
import { db, auth } from "../firebase/firebase";

export default function UsersScreen({ goToChat, goToHome }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const snap = await getDocs(collection(db, "users"));

        const list = snap.docs
          .map((doc) => ({
            uid: doc.id,
            ...doc.data()
          }))
          .filter((u) => u.uid !== auth.currentUser?.uid);

        setUsers(list);
      } catch (err) {
        console.log("Error fetching users:", err);
      }
    };

    fetchUsers();
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: "#000" }}>
      
      {/* head */}
      <View
        style={{
          paddingTop: 45,
          paddingHorizontal: 26,
          paddingBottom: 35,
          flexDirection: "row",
          alignItems: "center"
        }}
      >
        <TouchableOpacity onPress={goToHome}>
          <Text style={{ color: "#fff", fontSize: 16 }}>Back</Text>
        </TouchableOpacity>

        <Text
          style={{
            color: "#fff",
            fontSize: 22,
            fontWeight: "bold",
            marginLeft: 130
          }}
        >
          People
        </Text>
      </View>

      {/* list */}
      <View
        style={{
          flex: 1,
          backgroundColor: "#111",
          borderTopLeftRadius: 28,
          borderTopRightRadius: 28,
          paddingTop: 10
        }}
      >
        <FlatList
          data={users}
          keyExtractor={(item) => item.uid}
          contentContainerStyle={{ paddingBottom: 20 }}
          ListEmptyComponent={
            <Text
              style={{
                textAlign: "center",
                marginTop: 60,
                color: "#9ca3af"
              }}
            >
              No users found
            </Text>
          }
          renderItem={({ item }) => {
            const initial =
              item.displayName?.[0]?.toUpperCase() ||
              item.username?.[0]?.toUpperCase() ||
              "?";

            return (
              <TouchableOpacity
                onPress={() => goToChat(item)}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  backgroundColor: "#1f1f1f",
                  marginHorizontal: 16,
                  marginBottom: 12,
                  padding: 14,
                  borderRadius: 16
                }}
              >
                {/* avat */}
                <View
                  style={{
                    width: 45,
                    height: 45,
                    borderRadius: 22.5,
                    backgroundColor: "#ffffff",
                    justifyContent: "center",
                    alignItems: "center",
                    marginRight: 12
                  }}
                >
                  <Text
                    style={{
                      color: "#000000",
                      fontSize: 16,
                      fontWeight: "bold"
                    }}
                  >
                    {initial}
                  </Text>
                </View>

                {/* info */}
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      color: "#fff",
                      fontSize: 16,
                      fontWeight: "600"
                    }}
                  >
                    {item.displayName || item.username || "Unknown"}
                  </Text>

                  <Text style={{ color: "#9ca3af", fontSize: 12 }}>
                    {item.email}
                  </Text>
                </View>

                {/* arr */}
                <Text style={{ color: "#6b7280", fontSize: 18 }}>
                  ›
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>
    </View>
  );
}