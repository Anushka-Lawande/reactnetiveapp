
import React, { useContext } from "react";
import { View } from "react-native";
import CustomButton from "../components/CustomButton";
import { AuthContext } from "../context/AuthContext";

export default function HomeScreen({ navigation }) {
  const { logout } = useContext(AuthContext);

  return (
    <View style={{ flex:1, justifyContent:"center", padding:20 }}>
      <CustomButton title="Users List" onPress={() => navigation.navigate("List")} />
      <CustomButton title="Create User" onPress={() => navigation.navigate("Create")} />
      <CustomButton title="Logout" onPress={logout} />
    </View>
  );
}
