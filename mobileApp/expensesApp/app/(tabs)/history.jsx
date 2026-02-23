import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
} from "react-native";
import React, { useEffect, useState } from "react";
import { supabase } from "../../utils/SupabaseConfig";
import { getUserProfile } from "@kinde/expo/utils";
import Colors from "../../utils/Colors";
import { Ionicons } from "@expo/vector-icons";

export default function HistoryTab() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getAllExpenses();
  }, []);

  const getAllExpenses = async () => {
    try {
      setLoading(true);

      const user = await getUserProfile();
      if (!user?.email) return;

      const { data, error } = await supabase
        .from("Category")
        .select("name, CategoryItems(*)")
        .eq("created_by", user.email);

      if (error) return console.log(error);

      const allExpenses = [];

      data.forEach((cat) => {
        cat.CategoryItems?.forEach((item) => {
          allExpenses.push({
            ...item,
            categoryName: cat.name,
          });
        });
      });

      allExpenses.sort((a, b) => b.id - a.id);

      setExpenses(allExpenses);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // 
  const total = expenses.reduce((sum, item) => sum + (item.cost || 0), 0);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.left}>
        <View style={styles.iconBox}>
          <Ionicons name="wallet-outline" size={20} color="#fff" />
        </View>

        <View>
          <Text style={styles.title}>{item.name}</Text>
          <Text style={styles.category}>{item.categoryName}</Text>
        </View>
      </View>

      <Text style={styles.amount}>₹{item.cost}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      
      {/* 🔥 Header */}
      <View style={styles.header}>
        <Text style={styles.heading}>Expense History</Text>
        <Text style={styles.total}>₹{total}</Text>
      </View>

      {/* 🔥 List */}
      <FlatList
        data={expenses}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={getAllExpenses} />
        }
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="receipt-outline" size={50} color="gray" />
            <Text style={styles.empty}>No expenses found</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6f8",
    paddingHorizontal: 15,
    paddingTop: 20,
  },

  // 🔥 Header
  header: {
    marginBottom: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#222",
  },
  total: {
    fontSize: 26,
    fontWeight: "bold",
    color: Colors.PRIMARY,
    marginTop: 5,
  },

  // 🔥 Card
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    // shadow
    elevation: 3,
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  iconBox: {
    backgroundColor: Colors.PRIMARY,
    padding: 10,
    borderRadius: 10,
  },

  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#222",
  },

  category: {
    fontSize: 12,
    color: "gray",
    marginTop: 2,
  },

  amount: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.PRIMARY,
  },

  // 
  emptyBox: {
    alignItems: "center",
    marginTop: 80,
  },

  empty: {
    marginTop: 10,
    fontSize: 14,
    color: "gray",
  },
});