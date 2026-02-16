import { View, Text, Image, StyleSheet } from "react-native";
import React, { useEffect, useState } from "react";
import Colors from "../utils/Colors";
import { Ionicons } from "@expo/vector-icons";
import { getUserProfile } from "@kinde/expo/utils";

export default function Header() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const profile = await getUserProfile();
        console.log("Header Profile:", profile);
        setUser(profile);
      } catch (err) {
        console.log("Header Profile Error:", err);
      }
    };

    loadProfile();
  }, []);

  if (!user) return null;

  return (
    <View style={styles.container}>
      <Image source={{ uri: user?.picture }} style={styles.avatar} />

      <View style={styles.rightContainer}>
        <View>
          <Text style={styles.welcomeText}>Welcome,</Text>
          <Text style={styles.nameText}>{user.givenName}</Text>
        </View>

        <Ionicons name="notifications" size={24} color={Colors.WHITE} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 99,
  },

  rightContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "85%",
  },

  welcomeText: {
    color: Colors.WHITE,
    fontSize: 16,
    fontFamily: "outfit",
  },

  nameText: {
    color: Colors.WHITE,
    fontSize: 20,
    fontFamily: "outfit-bold",
  },
});
