import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Platform } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { db } from "../services/firebase";
import { doc, updateDoc, deleteDoc, Timestamp } from "firebase/firestore";

export default function ReservationDetailScreen({ route, navigation }) {
  const { reservation } = route.params;
  const [hospital, setHospital] = useState(reservation.hospital);
  const [notes, setNotes] = useState(reservation.notes);
  const [date, setDate] = useState(reservation.date?.toDate() || new Date());
  const [showPicker, setShowPicker] = useState(false);

  // ✅ Update reservation
  const handleUpdate = async () => {
    try {
      await updateDoc(doc(db, "reservations", reservation.id), {
        hospital,
        notes,
        date: Timestamp.fromDate(date),
      });
      alert("Reservation updated!");
      navigation.goBack();
    } catch (error) {
      console.error("Error updating reservation:", error);
    }
  };

  // ✅ Delete reservation
  const handleDelete = async () => {
    try {
      await deleteDoc(doc(db, "reservations", reservation.id));
      alert("Reservation deleted!");
      navigation.goBack();
    } catch (error) {
      console.error("Error deleting reservation:", error);
    }
  };

  // ✅ Handle date change
  const onChangeDate = (event, selectedDate) => {
    setShowPicker(Platform.OS === "ios"); // keep picker open on iOS
    if (selectedDate) setDate(selectedDate);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reservation Detail</Text>

      <Text style={styles.label}>Hospital</Text>
      <TextInput value={hospital} onChangeText={setHospital} style={styles.input} />

      <Text style={styles.label}>Notes</Text>
      <TextInput value={notes} onChangeText={setNotes} style={[styles.input, { height: 80 }]} multiline />

      <Text style={styles.label}>Date</Text>
      <Button title={date.toLocaleString()} onPress={() => setShowPicker(true)} />

      {showPicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={onChangeDate}
        />
      )}

      <View style={styles.buttonRow}>
        <Button title="Update" onPress={handleUpdate} />
        <Button title="Delete" color="red" onPress={handleDelete} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20 },
  title: { fontSize:22, fontWeight:"bold", marginBottom:20 },
  label: { fontSize:16, marginTop:10 },
  input: {
    borderWidth:1,
    borderColor:"#ccc",
    padding:8,
    borderRadius:5,
    marginTop:5,
  },
  buttonRow: {
    flexDirection:"row",
    justifyContent:"space-between",
    marginTop:20,
  },
});
