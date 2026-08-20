import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import BottomTabsNavigation from "./BottomTabsNavigation";
import AddLimit from "../Screens/AddLimit";
import BatteryProtection from "../Screens/BatteryProtection";
import SpeedTest from "../Screens/SpeedTest";
import QRCodeScreen from "../Screens/QRCodeScreen";

const Stack = createNativeStackNavigator();
const MainAppNavigation = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={BottomTabsNavigation} />
      <Stack.Screen name="AddLimit" component={AddLimit} />

      <Stack.Screen name="BatteryProtection" component={BatteryProtection} />

      <Stack.Screen name="QRCodeScreen" component={QRCodeScreen} />

      <Stack.Screen name="SpeedTest" component={SpeedTest} />
    </Stack.Navigator>
  );
};

export default MainAppNavigation;

const styles = StyleSheet.create({});
