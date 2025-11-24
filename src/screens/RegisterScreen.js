import React, { useContext, useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function RegisterScreen({ navigation }) {
  const { setUser } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    // Fake register for testing
    setUser({
      uid: "newUser123",
      email,
    });
  };

  return (
    <View style={{ flex:1, justifyContent:"center", alignItems:"center", padding:20 }}>
      <Text style={{ fontSize:20, marginBottom:10 }}>Register</Text>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth:1, marginBottom:10, padding:8, width:"100%" }}
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth:1, marginBottom:10, padding:8, width:"100%" }}
      />
      <Button title="Sign Up" onPress={handleRegister} />

      {/* ✅ Back to Login link */}
      <View style={{ marginTop:20 }}>
        <Text>Already have an account?</Text>
        <Button
          title="Back to Login"
          onPress={() => navigation.navigate("Login")}
        />
      </View>
    </View>
  );
}
