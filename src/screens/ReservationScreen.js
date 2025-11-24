import React, { useContext } from "react";
import { View, Button } from "react-native";
import { AuthContext } from "../context/AuthContext";
import ReservationListScreen from "./ReservationListScreen";

export default function ReservationScreen({ navigation }) {
  const { user } = useContext(AuthContext);

  return (
    <View style={{ flex:1 }}>
      <ReservationListScreen />
    </View>
  );
}
