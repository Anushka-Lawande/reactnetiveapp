
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Alert } from "react-native";
import API from "../services/api";

export default function ListScreen({ navigation }) {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const res = await API.get("/users");
    setUsers(res.data);
  };

  const deleteUser = async (id) => {
    Alert.alert("Delete", "Are you sure?", [
      { text: "Cancel" },
      {
        text: "Delete",
        onPress: async () => {
          await API.delete(`/users/${id}`);
          fetchUsers();
        }
      }
    ]);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <View style={{ flex:1, padding:20 }}>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{ padding:15, borderWidth:1, marginBottom:10 }}
            onPress={() => navigation.navigate("Details", { user:item })}
          >
            <Text>{item.name}</Text>
            <Text>{item.email}</Text>
            <TouchableOpacity onPress={() => navigation.navigate("Create", { user:item })}>
              <Text>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => deleteUser(item.id)}>
              <Text>Delete</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
