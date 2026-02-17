import {
  View,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  Text,
} from "react-native";
import React, { useEffect, useState } from "react";
import { Link, useRouter } from "expo-router";
import { supabase } from "../../utils/SupabaseConfig";
import Colors from "../../utils/Colors";
import Header from "../../components/Header";
import { Ionicons } from "@expo/vector-icons";
import { useKindeAuth } from "@kinde/expo";
import { getUserProfile } from "@kinde/expo/utils";
import CircularChart from "../../components/CircularChart";
import CategoryList from "../../components/CategoryList";

export default function Index() {
  const router = useRouter();
  const { logout } = useKindeAuth();

  const [loading, setLoading] = useState(false);
  const [categoryList, setCategoryList] = useState<any[]>([]);

  useEffect(() => {
    getCategoryList();
  }, []);

  const getCategoryList = async () => {
    try {
      setLoading(true);

      const user = await getUserProfile();

      if (!user?.email) return;

      const { data, error } = await supabase
        .from("Category")
        .select("*,CategoryItems(*)")
        .eq("created_by", user.email)
        .order("id", { ascending: false });

      console.log("Supabase Data:", data, "with user email:", user.email);
      if (error) {
        console.log("Supabase Error:", error);
      }

      setCategoryList(data || []);
    } catch (err) {
      console.log("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Logout Function
  const handleLogout = async () => {
    try {
      await logout();
      router.replace("/login");
    } catch (error) {
      console.log("Logout Error:", error);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={getCategoryList}
          />
        }
      >
        {/* HEADER SECTION */}
        <View style={styles.headerContainer}>
          <Header />

          {/* 🔥 Logout Button */}
          {/* <TouchableOpacity
            style={styles.logoutBtn}
            onPress={handleLogout}
          >
            <Ionicons name="log-out-outline" size={20} color="white" />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity> */}
        </View>

        {/* CONTENT SECTION */}
        <View style={styles.contentContainer}>
          {/* Render Categories Here */}
          {/* <CircularChart/> */}
          <CircularChart categoryList={categoryList} />
          <CategoryList categoryList = {categoryList}/>
        </View>
      </ScrollView>

      <View style={styles.adBtnContainer}>
        <Link href={'/add-new-category'}>
          <Ionicons name="add-circle" size={64} color={Colors.PRIMARY} />
        </Link>
      </View>


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    flex: 1,
    position: 'relative',
  },

  headerContainer: {
    padding: 20,
    backgroundColor: Colors.PRIMARY,
    height: 170,
    justifyContent: "space-between",
  },

  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    alignSelf: "flex-end",
    marginTop: 10,
  },

  logoutText: {
    color: "white",
    fontSize: 14,
    fontFamily: "outfit",
  },

  contentContainer: {
    padding: 20,
    marginTop: -60,
  },
  adBtnContainer:{
      position:'absolute',
      bottom:16,
      right:16,
      
    }
});
