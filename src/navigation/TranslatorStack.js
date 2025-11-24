import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import TranslatorListScreen from "../screens/TranslatorListScreen";
import TranslatorDetailScreen from "../screens/TranslatorDetailScreen"; // ✅ new detail screen

const Stack = createStackNavigator();

export default function TranslatorStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="TranslatorList"
        component={TranslatorListScreen}
        options={{
            
            title: "Translators" }}
      />
      <Stack.Screen
        name="TranslatorDetail"
        component={TranslatorDetailScreen}
        options={{ title: "Translator Detail" }}
      />
    </Stack.Navigator>
  );
}
