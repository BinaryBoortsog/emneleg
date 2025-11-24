import React, { useContext } from "react";
import { Button } from "react-native";
import { createStackNavigator, CardStyleInterpolators } from "@react-navigation/stack";
import ReservationScreen from "../screens/ReservationScreen";
import ReservationListScreen from "../screens/ReservationListScreen";
import TranslatorListScreen from "../screens/TranslatorListScreen";
import { AuthContext } from "../context/AuthContext";

const Stack = createStackNavigator();

export default function AppStack() {
  const { logout } = useContext(AuthContext);

  return (
    <Stack.Navigator
      screenOptions={{
        cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS, // ✅ slide animation
      }}
    >
      <Stack.Screen
        name="Reservations"
        component={ReservationListScreen}
        options={{
          title: "My Reservations",
          headerRight: () => <Button title="Logout" onPress={logout} />,
        }}
      />
      <Stack.Screen
        name="Book"
        component={ReservationScreen}
        options={{ title: "Book Reservation" }}
      />
      <Stack.Screen
        name="Translators"
        component={TranslatorListScreen}
        options={{ title: "Translators" }}
      />
    </Stack.Navigator>
  );
}
