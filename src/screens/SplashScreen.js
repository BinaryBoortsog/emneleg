import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🏥 Hospital App</Text>
      <Text style={styles.subtitle}>Loading your experience...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    backgroundColor:"#1247f5ff",
  },
  logo: {
    fontSize:28,
    fontWeight:"bold",
    marginBottom:10,
    color:"#2c3e50",
  },
  subtitle: {
    fontSize:16,
    color:"#7f8c8d",
  },
});
