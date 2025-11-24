// src/components/TranslatorItem.js
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function TranslatorItem({ translator }) {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      style={{ padding:10, borderBottomWidth:1 }}
      onPress={() =>
        navigation.navigate("TranslatorDetail", { translator })
      }
    >
      <Text style={{ fontWeight:"bold" }}>{translator.name}</Text>
      <Text>Languages: {translator.languages}</Text>
      <Text>Availability: {translator.availability}</Text>
    </TouchableOpacity>
  );
}
