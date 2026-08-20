import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import Home from "./src/Screens/Home";
import AppSafeView from "./src/Components/AppSafeView";
import BottomTabsNavigation from "./src/Navigation/BottomTabsNavigation";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import MainAppNavigation from "./src/Navigation/MainAppNavigation";

export default function App() {
  return (
    <AppSafeView>
      <NavigationContainer>
        <MainAppNavigation />
      </NavigationContainer>
    </AppSafeView>
  );
}

const styles = StyleSheet.create({
  container: {},
});
