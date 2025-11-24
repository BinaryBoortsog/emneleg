import React, { useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { AuthContext } from "../context/AuthContext";
import AppTabs from "./AppTabs";
import AuthStack from "./AuthStack";
import SplashScreen from "../screens/SplashScreen";

export default function RootNavigator() {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <SplashScreen />; // ✅ branded splash while checking AsyncStorage
  }

  return (
    <NavigationContainer>
      {user ? <AppTabs /> : <AuthStack />}
    </NavigationContainer>
  );
}
