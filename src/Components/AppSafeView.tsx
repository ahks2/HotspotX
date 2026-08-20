import { StyleSheet, Text, View } from "react-native";
import React, { Children } from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { AppColors } from "../Constants/Colors";
import { vs } from "react-native-size-matters";

const AppSafeView = ({ children }) => {
  return (
    <SafeAreaProvider style={{ flex: 1 }}>
      <SafeAreaView
        style={{ flex: 1, backgroundColor: "#061426" }}
        edges={["top"]}
      >
        {children}
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default AppSafeView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
