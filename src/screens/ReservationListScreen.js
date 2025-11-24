import React, { useEffect, useState, useContext } from "react";
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity } from "react-native";
import { db } from "../services/firebase";
import { collection, query, where, getDocs, doc, setDoc, Timestamp } from "firebase/firestore";
import { AuthContext } from "../context/AuthContext";
import ReservationItem from "../components/ReservationItem";

export default function ReservationListScreen() {
  const { user } = useContext(AuthContext);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReservations = async () => {
      if (!user) return;
      try {
        const q = query(collection(db, "reservations"), where("userId", "==", user.uid));
        const snapshot = await getDocs(q);
        setReservations(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchReservations();
  }, [user]);

  const addReservation = async () => {
    const newId = Date.now().toString();
    const newReservation = {
      userId: user.uid,
      hospital: "Seoul General Hospital",
      notes: "Check-up appointment",
      date: Timestamp.fromDate(new Date())
    };
    await setDoc(doc(db, "reservations", newId), newReservation);
    setReservations(prev => [...prev, { id: newId, ...newReservation }]);
  };

  if (loading) return <View style={{ flex:1, justifyContent:"center", alignItems:"center" }}><ActivityIndicator size="large" /></View>;

  return (
    <View style={{ flex:1, padding:20 }}>
      <TouchableOpacity onPress={addReservation} style={{ padding:12, backgroundColor:"blue", borderRadius:10, marginBottom:20 }}>
        <Text style={{ color:"white", textAlign:"center" }}>+ Add Test Reservation</Text>
      </TouchableOpacity>

      {reservations.length === 0 ? <Text>No reservations found.</Text> : (
        <FlatList
          data={reservations}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <ReservationItem reservation={item} />
          )}
        />
      )}
    </View>
  );
}
