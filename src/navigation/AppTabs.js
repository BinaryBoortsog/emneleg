import React, { useContext } from "react";
import { Button } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import ReservationStack from "./ReservationStack";
import TranslatorStack from "./TranslatorStack";
import ReservationScreen from "../screens/ReservationScreen";
import { AuthContext } from "../context/AuthContext";
import HospitalStack from "./HospitalStack";

const Tab = createBottomTabNavigator();

export default function AppTabs() {
  const { logout } = useContext(AuthContext);

  return (
    <Tab.Navigator
      screenOptions={{
        
        headerRight: () => <Button title="Logout" onPress={logout} />,
      }}
    >
        <Tab.Screen
        name="Hospitals"
        component={HospitalStack}
        options={{ 
            
            title: "Hospitals" }}
      />

      <Tab.Screen
        name="Reservations"
        component={ReservationStack}
        options={{ title: "Reservations" }}
      />
     
      <Tab.Screen
        name="Translators"
        component={TranslatorStack}
        options={{ title: "Translators" }}
      />
    </Tab.Navigator>
  );
}
