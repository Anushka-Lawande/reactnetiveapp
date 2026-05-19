
import React, { useState, useEffect } from "react";
import { View, TextInput, Alert } from "react-native";
import API from "../services/api";
import CustomButton from "../components/CustomButton";

export default function CreateScreen({ navigation, route }) {
  const existingUser = route.params?.user;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (existingUser) {
      setName(existingUser.name);
      setEmail(existingUser.email);
    }
  }, []);

  const handleSubmit = async () => {
    if (!name || !email) {
      Alert.alert("Validation", "All fields required");
      return;
    }

    if (existingUser) {
      await API.put(`/users/${existingUser.id}`, { name, email });
    } else {
      await API.post("/users", { name, email });
    }

    navigation.navigate("List");
  };

  return (
    <View style={{ flex:1, padding:20 }}>
      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={{ borderWidth:1, marginBottom:10, padding:10 }}
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth:1, marginBottom:10, padding:10 }}
      />

      <CustomButton
        title={existingUser ? "Update User" : "Create User"}
        onPress={handleSubmit}
      />
    </View>
  );
}
