// src/screens/HospitalDetailScreen.js
import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function HospitalDetailScreen({ route }) {
  const { hospital } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{hospital.name}</Text>
      <Text style={styles.info}>Location: {hospital.location}</Text>
      <Text style={styles.info}>Specialties: {hospital.specialties}</Text>
      <Text style={styles.info}>Contact: {hospital.contact}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:"center", alignItems:"center", padding:20 },
  name: { fontSize:24, fontWeight:"bold", marginBottom:10 },
  info: { fontSize:18, marginBottom:5 },
});
