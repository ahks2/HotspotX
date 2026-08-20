import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import Home from "./src/Screens/Home";
import AppSafeView from "./src/Components/AppSafeView";

export default function App() {
  return (
    <AppSafeView>
      <Home />
    </AppSafeView>
  );
}

const styles = StyleSheet.create({
  container: {},
});
