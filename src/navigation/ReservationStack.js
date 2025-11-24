import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import ReservationListScreen from "../screens/ReservationListScreen";
import ReservationDetailScreen from "../screens/ReservationDetailScreen";

const Stack = createStackNavigator();

export default function ReservationStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ReservationList"
        component={ReservationListScreen}
        options={{ title: "My Reservations" }}
      />
      <Stack.Screen
        name="ReservationDetail"
        component={ReservationDetailScreen}
        options={{ title: "Reservation Detail" }}
      />
    </Stack.Navigator>
  );
}
