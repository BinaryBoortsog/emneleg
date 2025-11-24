// src/navigation/HospitalStack.js
import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import HospitalListScreen from "../screens/HospitalListScreen";
import HospitalDetailScreen from "../screens/HospitalDetailScreen";

const Stack = createStackNavigator();

export default function HospitalStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="HospitalList" component={HospitalListScreen} options={{ title: "Hospitals" }} />
      <Stack.Screen name="HospitalDetail" component={HospitalDetailScreen} options={{ title: "Hospital Detail" }} />
    </Stack.Navigator>
  );
}
