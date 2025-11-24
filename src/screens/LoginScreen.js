import React, { useContext } from "react";
import { View, Text, Button } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function LoginScreen({ navigation }) {
  const { setUser } = useContext(AuthContext);

  const handleLogin = () => {
    // Fake login for testing
    setUser({
      uid: "abc123",
      email: "testuser@example.com"
    });
  };

  return (
    <View style={{ flex:1, justifyContent:"center", alignItems:"center" }}>
      <Text style={{ fontSize:20, marginBottom:20 }}>Login Screen</Text>
      <Button title="Log In" onPress={handleLogin} />
      <View style={{ marginTop:20 }}>
        <Text>Don't have an account?</Text>
        <Button
          title="Go to Register"
          onPress={() => navigation.navigate("Register")} // ✅ navigate to RegisterScreen
        />
      </View>
    </View>
  );
}
