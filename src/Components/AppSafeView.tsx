import { StyleSheet, Text, View } from "react-native";
import React, { Children } from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { AppColors } from "../Constants/Colors";

const AppSafeView = ({ children }) => {
  return (
    <SafeAreaProvider style={{ backgroundColor: AppColors.Background }}>
      <SafeAreaView style={{ flex: 1 }}>{children}</SafeAreaView>
    </SafeAreaProvider>
  );
};

export default AppSafeView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
