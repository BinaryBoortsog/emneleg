// src/screens/HospitalListScreen.js
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity } from "react-native";
import { db } from "../services/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function HospitalListScreen({ navigation }) {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHospitals = async () => {
      try {
        const snapshot = await getDocs(collection(db, "hospitals"));
        setHospitals(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHospitals();
  }, []);

  if (loading) {
    return <View style={{ flex:1, justifyContent:"center", alignItems:"center" }}>
      <ActivityIndicator size="large" />
    </View>;
  }

  return (
    <View style={{ flex:1, padding:20 }}>
      <Text style={{ fontSize:20, marginBottom:10 }}>Hospitals</Text>
      {hospitals.length === 0 ? (
        <Text>No hospitals found.</Text>
      ) : (
        <FlatList
          data={hospitals}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={{ padding:10, borderBottomWidth:1 }}
              onPress={() => navigation.navigate("HospitalDetail", { hospital: item })}
            >
              <Text style={{ fontWeight:"bold" }}>{item.name}</Text>
              <Text>Location: {item.location}</Text>
              <Text>Specialties: {item.specialties}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}
