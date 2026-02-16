import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  ActivityIndicator, 
  ToastAndroid 
} from 'react-native';

import React, { useState } from 'react';
import Colors from '../utils/Colors';
import ColorPicker from '../components/ColorPicker';
import { MaterialIcons } from '@expo/vector-icons';
import { FontAwesome6 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
// Kinde auth utility (to get logged-in user details)
import { getUserProfile } from "@kinde/expo/utils";
// Supabase client
import { supabase } from "../utils/SupabaseConfig";

export default function AddNewCategory() {

  // ================================
  // 🔹 STATE VARIABLES
  // ================================
  const [selectedIcon, setSelectedIcon] = useState(null);
  const [selectedColor, setSelectedColor] = useState(Colors.PRIMARY);
  const [categoryName, setCategoryName] = useState();
  const [totalBudget, setTotalBudget] = useState();
  const [loading, setLoading] = useState(false);
  const router = useRouter();


  // ================================
  // 🔹 CREATE CATEGORY FUNCTION
  // ================================
  const onCreateCategory = async () => {

    // Start loading animation
    setLoading(true);

    try {
      // 1️⃣ Get logged-in user profile from Kinde
      const user = await getUserProfile();

      // 2️⃣ Insert new category into Supabase table
      const { data, error } = await supabase
        .from('Category')
        .insert([
          {
            name: categoryName,
            assigned_budget: totalBudget,
            icon: selectedIcon,
            color: selectedColor,
            created_by: user.email  // Store user email
          }
        ])
        .select();

      // 3️⃣ If insertion successful
      if (data) {

        // Navigate to category detail page
        router.replace({
          pathname: '/category-detail',
          params: {
            categoryId: data[0].id
          }
        });

        // Stop loading
        setLoading(false);

        // Show success message (Android only)
        ToastAndroid.show('Category Created!', ToastAndroid.SHORT);
      }

      // 4️⃣ If error happens
      if (error) {
        console.log("Insert Error:", error.message);
        setLoading(false);
      }

    } catch (err) {
      console.log("Unexpected Error:", err);
      setLoading(false);
    }
  };


  // ================================
  // 🔹 UI PART
  // ================================
  return (
    <View style={styles.container}>

      {/* =========================
          ICON + COLOR SECTION
      ========================== */}
      <View style={styles.iconSection}>

        {/* Icon Input */}
        <TextInput
          value={selectedIcon}
          onChangeText={(value) => setSelectedIcon(value)}
          style={[styles.iconInput, { backgroundColor: selectedColor }]}
          placeholder="Icon"
          placeholderTextColor="#fff"
        />

        {/* Color Picker Component */}
        <ColorPicker
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
        />
      </View>


      {/* =========================
          FORM INPUT SECTION
      ========================== */}
      <View style={styles.formSection}>

        {/* Category Name Input */}
        <View style={styles.inputView}>
          <MaterialIcons 
            name="local-offer" 
            size={24} 
            color={Colors.GRAY} 
          />

          <TextInput
            placeholder="Category Name"
            onChangeText={(v) => setCategoryName(v)}
            style={styles.textInput}
          />
        </View>

        {/* Total Budget Input */}
        <View style={styles.inputView}>
          <FontAwesome6 
            name="dollar-sign" 
            size={24} 
            color={Colors.GRAY} 
          />

          <TextInput
            placeholder="Total Budget"
            keyboardType="numeric"
            onChangeText={(v) => setTotalBudget(v)}
            style={styles.textInput}
          />
        </View>

        {/* Create Button */}
        <TouchableOpacity
          style={styles.button}

          // Disable button if required fields missing
          disabled={!categoryName || !totalBudget || loading}

          onPress={onCreateCategory}
        >
          {loading ? (
            // Show spinner while loading
            <ActivityIndicator color={Colors.WHITE} />
          ) : (
            <Text style={styles.buttonText}>Create</Text>
          )}
        </TouchableOpacity>

      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 20,
    padding: 20,
    backgroundColor: Colors.WHITE,
  },

  iconSection: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },

  iconInput: {
    textAlign: "center",
    fontSize: 30,
    paddingVertical: 20,
    paddingHorizontal: 28,
    borderRadius: 99,
    color: Colors.WHITE,
    marginBottom: 15,
  },

  formSection: {
    marginTop: 10,
  },

  inputView: {
    borderWidth: 1,
    flexDirection: "row",
    padding: 14,
    borderRadius: 10,
    borderColor: Colors.GRAY,
    backgroundColor: Colors.WHITE,
    alignItems: "center",
    marginTop: 20,
  },

  textInput: {
    flex: 1,
    fontSize: 17,
    marginLeft: 10,
  },

  button: {
    backgroundColor: Colors.PRIMARY,
    padding: 15,
    borderRadius: 10,
    marginTop: 30,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonText: {
    fontSize: 16,
    color: Colors.WHITE,
    fontWeight: "600",
  },
});
