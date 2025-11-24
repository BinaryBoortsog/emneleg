// src/components/ReservationItem.js
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function ReservationItem({ reservation }) {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      style={styles.item}
      onPress={() =>
        navigation.navigate("ReservationDetail", { reservation })
      }
    >
      <Text style={styles.hospital}>{reservation.hospital}</Text>
      <Text>Date: {reservation.date?.toDate().toLocaleString()}</Text>
      <Text>Notes: {reservation.notes}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: { padding:10, borderBottomWidth:1 },
  hospital: { fontWeight:"bold" },
});
