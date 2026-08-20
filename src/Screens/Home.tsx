import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { AppColors } from "../Constants/Colors";
import { s } from "react-native-size-matters";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import AntDesign from "@expo/vector-icons/AntDesign";
const Home = () => {
  return (
    <View style={styles.container}>
      <View
        style={{
          backgroundColor: AppColors.Box,
          padding: s(15),
          borderRadius: s(15),
        }}
      >
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text style={{ color: "white", fontSize: s(15) }}>
            Hotspot Status
          </Text>
          <Text style={{ color: AppColors.green, fontSize: s(15) }}>On</Text>
        </View>
        <View>
          <View style={{ padding: s(15) }}>
            <AntDesign name="wifi" size={s(100)} color="white" />
          </View>
          <View>
            <Text style={{ color: "white" }}>3</Text>
            <Text style={{ color: "white" }}>Devices</Text>
            <Text style={{ color: "white" }}>Connected</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.Background,
    padding: s(15),
  },
});
