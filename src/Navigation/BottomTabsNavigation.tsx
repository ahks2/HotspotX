import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

import Devices from "../Screens/Devices";
import Home from "../Screens/Home";
import Reports from "../Screens/Reports";
import Setting from "../Screens/Settings";
import Home2 from "../Screens/Home2";
const Tab = createBottomTabNavigator();

const BottomTabsNavigation = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarStyle: {
          height: 80,
          backgroundColor: "#071525",
          borderTopWidth: 1,
          borderTopColor: "#14283A",
          paddingTop: 8,
          paddingBottom: 10,
        },

        tabBarActiveTintColor: "#1688FF",
        tabBarInactiveTintColor: "#77818D",

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "500",
          marginTop: 2,
        },

        tabBarIcon: ({ focused, color, size }) => {
          if (route.name === "Home") {
            return (
              <Ionicons
                name={focused ? "home" : "home-outline"}
                size={23}
                color={color}
              />
            );
          }

          if (route.name === "Devices") {
            return (
              <MaterialCommunityIcons
                name={focused ? "monitor-multiple" : "monitor-multiple"}
                size={23}
                color={color}
              />
            );
          }

          if (route.name === "Reports") {
            return (
              <MaterialCommunityIcons
                name={focused ? "chart-bar" : "chart-bar"}
                size={23}
                color={color}
              />
            );
          }

          if (route.name === "Settings") {
            return (
              <Ionicons
                name={focused ? "settings" : "settings-outline"}
                size={23}
                color={color}
              />
            );
          }

          return null;
        },
      })}
    >
      <Tab.Screen name="Home" component={Home} />

      <Tab.Screen name="Devices" component={Devices} />
      <Tab.Screen name="Reports" component={Reports} />
      <Tab.Screen name="Settings" component={Setting} />
    </Tab.Navigator>
  );
};

export default BottomTabsNavigation;
