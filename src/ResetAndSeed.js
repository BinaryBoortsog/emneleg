import React, { useEffect } from "react";
import { View, Text, ActivityIndicator } from "react-native";
import { db } from "./services/firebase";
import { collection, getDocs, deleteDoc, doc, addDoc, Timestamp } from "firebase/firestore";

export default function ResetAndSeed() {
  useEffect(() => {
    const resetAndSeed = async () => {
      try {
        // -----------------------------
        // DELETE ALL RESERVATIONS
        // -----------------------------
        const reservationsSnap = await getDocs(collection(db, "reservations"));
        const reservationsDeletes = reservationsSnap.docs.map(d => deleteDoc(doc(db, "reservations", d.id)));
        await Promise.all(reservationsDeletes);

        // -----------------------------
        // DELETE ALL TRANSLATORS
        // -----------------------------
        const translatorsSnap = await getDocs(collection(db, "translators"));
        const translatorsDeletes = translatorsSnap.docs.map(d => deleteDoc(doc(db, "translators", d.id)));
        await Promise.all(translatorsDeletes);

        console.log("All collections cleared!");

        // -----------------------------
        // ADD SAMPLE RESERVATION
        // -----------------------------
        await addDoc(collection(db, "reservations"), {
          userId: "abc123",
          hospital: "Seoul General Hospital",
          notes: "Check-up appointment",
          date: Timestamp.fromDate(new Date()),
        });

        // -----------------------------
        // ADD SAMPLE TRANSLATORS
        // -----------------------------
        const translatorData = [
          { name: "John Kim", languages: "English, Korean", availability: "Weekdays 9am–5pm" },
          { name: "Sarah Lee", languages: "Mongolian, Korean", availability: "Weekends 10am–6pm" },
          { name: "Mark Chen", languages: "Chinese, English", availability: "Everyday 12pm–8pm" },
        ];

        const translatorPromises = translatorData.map(t => addDoc(collection(db, "translators"), t));
        await Promise.all(translatorPromises);

        console.log("Sample reservations and translators added!");
      } catch (error) {
        console.error("Reset and seed error:", error);
      }
    };

    resetAndSeed();
  }, []);

  return (
    <View style={{ flex:1, justifyContent:"center", alignItems:"center" }}>
      <ActivityIndicator size="large" />
      <Text style={{ marginTop:10 }}>Resetting Firestore and seeding sample data...</Text>
    </View>
  );
}
