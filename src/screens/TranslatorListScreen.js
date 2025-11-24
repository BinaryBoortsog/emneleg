import React, { useEffect, useState } from "react";
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity } from "react-native";
import { db } from "../services/firebase";
import { collection, getDocs, addDoc } from "firebase/firestore";
import TranslatorItem from "../components/TranslatorItem";

export default function TranslatorListScreen({ navigation }) {
  const [translators, setTranslators] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const seedAndFetch = async () => {
      const ref = collection(db, "translators");

      // Seed sample translators if collection is empty
      const snapshot = await getDocs(ref);
      if (snapshot.empty) {
        const data = [
          { name: "John Kim", languages: "English, Korean", availability: "Weekdays 9am–5pm" },
          { name: "Sarah Lee", languages: "Mongolian, Korean", availability: "Weekends 10am–6pm" },
          { name: "Mark Chen", languages: "Chinese, English", availability: "Everyday 12pm–8pm" },
        ];
        await Promise.all(data.map(t => addDoc(ref, t)));
      }

      // Fetch translators
      const snapshot2 = await getDocs(ref);
      setTranslators(snapshot2.docs.map(d => ({ id: d.id, ...d.data() })));
      setLoading(false);
    };

    seedAndFetch();
  }, []);

  if (loading) {
    return (
      <View style={{ flex:1, justifyContent:"center", alignItems:"center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={{ flex:1, padding:20 }}>
      <Text style={{ fontSize:20, marginBottom:10 }}>Available Translators</Text>
      {translators.length === 0 ? (
        <Text>No translators found.</Text>
      ) : (
        <FlatList
          data={translators}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TranslatorItem translator={item} />
          )}
        />
      )}
    </View>
  );
}
