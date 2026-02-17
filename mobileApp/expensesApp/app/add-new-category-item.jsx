import {
  View,
  Text,
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  ToastAndroid,
  ActivityIndicator,
} from "react-native";
import React, { useState } from "react";
import Colors from "../utils/Colors";
import { Ionicons, FontAwesome } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { supabase } from "../utils/SupabaseConfig";
import { decode } from "base64-arraybuffer";
import { useLocalSearchParams, useRouter } from "expo-router";

const placeholder =
  "https://www.russorizio.com/wp-content/uploads/2016/07/ef3-placeholder-image.jpg";

export default function AddNewCategoryItem() {
  const [image, setImage] = useState(null); // base64 only
  const [previewImage, setPreviewImage] = useState(placeholder);
  const { categoryId } = useLocalSearchParams();

  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [cost, setCost] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  // ✅ Pick Image
  const onImagePick = async () => {
    try {
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images, // for your SDK
        allowsEditing: false,
        quality: 0.7,
        base64: true,
      });

      if (!result.canceled) {
        setPreviewImage(result.assets[0].uri);
        setImage(result.assets[0].base64);
      }
    } catch (err) {
      console.log("Image Pick Error:", err);
    }
  };

  // ✅ Add Item
  const onClickAdd = async () => {
    if (!image) {
      ToastAndroid.show("Please select an image", ToastAndroid.SHORT);
      return;
    }

    if (!name || !cost) {
      ToastAndroid.show("Please fill required fields", ToastAndroid.SHORT);
      return;
    }

    setLoading(true);

    try {
      const fileName = Date.now() + ".png";

      // Upload Image
      const { error: uploadError } = await supabase.storage
        .from("images")
        .upload(fileName, decode(image), {
          contentType: "image/png",
        });

      if (uploadError) throw uploadError;

      const fileUrl =
        "https://wlrxucipmiememrosjfs.supabase.co/storage/v1/object/public/images/" +
        fileName;

      // Insert Data
      const { error: insertError } = await supabase
        .from("CategoryItems")
        .insert([
          {
            name,
            cost,
            url,
            image: fileUrl,
            note,
            category_id: categoryId,
          },
        ]);

      if (insertError) throw insertError;

      ToastAndroid.show("New Item Added!!!", ToastAndroid.SHORT);

      router.replace({
        pathname: "/category-detail",
        params: { categoryId },
      });
    } catch (err) {
      console.log("Upload Error:", err);
      ToastAndroid.show("Something went wrong!", ToastAndroid.SHORT);
    }

    setLoading(false);
  };

  return (
    <KeyboardAvoidingView>
      <ScrollView
        style={{ padding: 20, backgroundColor: Colors.WHITE }}
      >
        <TouchableOpacity onPress={onImagePick}>
          <Image source={{ uri: previewImage }} style={styles.image} />
        </TouchableOpacity>

        <View style={styles.textInputContainer}>
          <Ionicons name="pricetag" size={24} color={Colors.GRAY} />
          <TextInput
            placeholder="Item Name"
            style={styles.input}
            onChangeText={setName}
          />
        </View>

        <View style={styles.textInputContainer}>
          <FontAwesome name="dollar" size={24} color={Colors.GRAY} />
          <TextInput
            placeholder="Cost"
            keyboardType="number-pad"
            onChangeText={setCost}
            style={styles.input}
          />
        </View>

        <View style={styles.textInputContainer}>
          <Ionicons name="link" size={24} color={Colors.GRAY} />
          <TextInput
            placeholder="Url"
            onChangeText={setUrl}
            style={styles.input}
          />
        </View>

        <View style={styles.textInputContainer}>
          <Ionicons name="pencil" size={24} color={Colors.GRAY} />
          <TextInput
            placeholder="Note"
            onChangeText={setNote}
            style={styles.input}
            numberOfLines={3}
          />
        </View>

        <TouchableOpacity
          style={styles.button}
          disabled={loading}
          onPress={onClickAdd}
        >
          {loading ? (
            <ActivityIndicator color={Colors.WHITE} />
          ) : (
            <Text
              style={{
                textAlign: "center",
                fontFamily: "outfit-bold",
                color: Colors.WHITE,
              }}
            >
              Add
            </Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  image: {
    width: 150,
    height: 150,
    backgroundColor: Colors.GRAY,
    borderRadius: 15,
    alignSelf: "center",
  },
  textInputContainer: {
    padding: 10,
    borderWidth: 1,
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    borderRadius: 10,
    borderColor: Colors.GRAY,
    marginTop: 10,
  },
  input: {
    fontSize: 17,
    flex: 1,
  },
  button: {
    padding: 17,
    backgroundColor: Colors.PRIMARY,
    borderRadius: 99,
    marginTop: 25,
  },
});
