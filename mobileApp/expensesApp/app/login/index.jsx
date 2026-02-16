import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import React, { useEffect } from "react";
import { useRouter } from "expo-router";
import loginBg from "./../../assets/images/loginbg.png";
import Colors from "../../utils/Colors";
import { client } from "../../utils/KindeConfig";
import { useKindeAuth } from "@kinde/expo";

export default function LoginScreen() {
  const kinde = useKindeAuth();
  const router = useRouter();
  const { login, isAuthenticated, isLoading } = useKindeAuth();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      //kinde.logout({ revokeToken: true });
      router.replace("/");
      
    }
  }, [isAuthenticated, isLoading]);


  return (
    <View style={styles.container}>
      <Image source={loginBg} style={styles.bgImage} />

      <View style={styles.bottomContainer}>
        <Text style={styles.title}>
          Personal Budget Planner
        </Text>

        <Text style={styles.subtitle}>
          Stay on Track, Event by Event: Your Personal Budget Planner App!
        </Text>

        <TouchableOpacity style={styles.button} onPress={() => login()}
>
          <Text style={styles.buttonText}>Login / Signup</Text>
        </TouchableOpacity>

        <Text style={styles.terms}>
          * By login/signup you will agree to our terms and conditions
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: Colors.WHITE
  },

  bgImage: {
    width: 200,
    height: 400,
    marginTop: 70,
    borderWidth: 5,
    borderRadius: 20,
    borderColor: Colors.BLACK
  },

  bottomContainer: {
    backgroundColor: Colors.PRIMARY,
    width: "100%",
    height: "100%",
    padding: 20,
    marginTop: -30,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30
  },

  title: {
    fontSize: 35,
    fontWeight: "bold",
    textAlign: "center",
    color: Colors.WHITE
  },

  subtitle: {
    fontSize: 18,
    textAlign: "center",
    color: Colors.WHITE,
    marginTop: 20
  },

  button: {
    backgroundColor: Colors.WHITE,
    padding: 15,
    borderRadius: 99,
    marginTop: 30
  },

  buttonText: {
    textAlign: "center",
    color: Colors.PRIMARY,
    fontWeight: "bold"
  },

  terms: {
    fontSize: 13,
    color: Colors.GRAY,
    marginTop: 10,
    textAlign: "center"
  }
});
