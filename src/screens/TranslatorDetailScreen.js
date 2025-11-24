// src/screens/TranslatorDetailScreen.js
import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function TranslatorDetailScreen({ route }) {
  // You can pass params like translatorId when navigating
  const { translatorId } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Translator Detail</Text>
      {translatorId ? (
        <Text>Showing details for translator ID: {translatorId}</Text>
      ) : (
        <Text>No translator selected.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    justifyContent:"center",
    alignItems:"center",
  },
  title: {
    fontSize:20,
    fontWeight:"bold",
    marginBottom:10,
  },
});
