import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { s, vs } from "react-native-size-matters";
import Ionicons from "@expo/vector-icons/Ionicons";
import Feather from "@expo/vector-icons/Feather";

const BatteryProtection = ({ navigation }) => {
  const [isEnabled, setIsEnabled] = useState(true);
  const [selectedPercentage, setSelectedPercentage] = useState("20%");
  const [showOptions, setShowOptions] = useState(false);

  const batteryOptions = ["10%", "20%", "30%", "40%", "50%"];

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation?.goBack?.()}
        >
          <Ionicons name="arrow-back" size={s(24)} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Battery Protection</Text>

        <View style={styles.headerPlaceholder} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Battery Protection Settings */}
        <View style={styles.protectionCard}>
          <View style={styles.enableRow}>
            <Text style={styles.enableText}>Enable Battery Protection</Text>

            <TouchableOpacity
              style={[
                styles.switchTrack,
                isEnabled && styles.switchTrackEnabled,
              ]}
              onPress={() => setIsEnabled((previous) => !previous)}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.switchThumb,
                  isEnabled && styles.switchThumbEnabled,
                ]}
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.description}>
            Hotspot will automatically turn off{"\n"}
            when battery level reaches the{"\n"}
            selected percentage.
          </Text>

          <View style={styles.divider} />

          <View style={styles.turnOffRow}>
            <Text style={styles.turnOffText}>Turn off hotspot at</Text>

            <View>
              <TouchableOpacity
                style={styles.percentageButton}
                onPress={() => setShowOptions((previous) => !previous)}
                activeOpacity={0.8}
              >
                <Text style={styles.percentageText}>{selectedPercentage}</Text>

                <Feather
                  name={showOptions ? "chevron-up" : "chevron-down"}
                  size={s(17)}
                  color="#D8DEE5"
                />
              </TouchableOpacity>

              {showOptions && (
                <View style={styles.optionsMenu}>
                  {batteryOptions.map((option) => (
                    <TouchableOpacity
                      key={option}
                      style={styles.option}
                      onPress={() => {
                        setSelectedPercentage(option);
                        setShowOptions(false);
                      }}
                    >
                      <Text style={styles.optionText}>{option}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          </View>
        </View>

        {/* Current Battery */}
        <View style={styles.currentBatteryCard}>
          <Text style={styles.cardLabel}>Current Battery</Text>

          <View style={styles.batteryValueRow}>
            <View style={styles.batteryIcon}>
              <View style={styles.batteryTerminal} />
              <View style={styles.batteryBody}>
                <View style={styles.batteryLevel} />
              </View>
            </View>

            <Text style={styles.batteryPercentage}>78%</Text>
          </View>

          <Text style={styles.chargingText}>Charging</Text>
        </View>

        {/* Information Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <Text style={styles.infoIconText}>i</Text>
          </View>

          <Text style={styles.infoText}>
            When battery level reaches 20%,{"\n"}
            the hotspot will automatically{"\n"}
            turn off to save power.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default BatteryProtection;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#061426",
  },

  header: {
    height: vs(58),
    paddingHorizontal: s(16),
    backgroundColor: "#061426",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  backButton: {
    width: s(36),
    height: s(36),
    alignItems: "center",
    justifyContent: "center",
  },

  headerPlaceholder: {
    width: s(36),
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: s(19),
    fontWeight: "700",
  },

  scrollContent: {
    paddingHorizontal: s(16),
    paddingTop: vs(10),
    paddingBottom: vs(25),
  },

  protectionCard: {
    backgroundColor: "#0B1C30",
    borderRadius: s(14),
    padding: s(17),
    marginBottom: vs(15),
  },

  enableRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  enableText: {
    color: "#FFFFFF",
    fontSize: s(14),
    fontWeight: "600",
  },

  switchTrack: {
    width: s(43),
    height: vs(27),
    borderRadius: s(20),
    backgroundColor: "#354252",
    justifyContent: "center",
    paddingHorizontal: s(3),
  },

  switchTrackEnabled: {
    backgroundColor: "#0ABF5B",
  },

  switchThumb: {
    width: s(21),
    height: s(21),
    borderRadius: s(11),
    backgroundColor: "#D3D9DF",
    alignSelf: "flex-start",
  },

  switchThumbEnabled: {
    backgroundColor: "#FFFFFF",
    alignSelf: "flex-end",
  },

  description: {
    color: "#A8B3BF",
    fontSize: s(13),
    lineHeight: vs(23),
    marginTop: vs(11),
  },

  divider: {
    height: 1,
    backgroundColor: "#142A3D",
    marginTop: vs(14),
    marginBottom: vs(12),
  },

  turnOffRow: {
    minHeight: vs(39),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  turnOffText: {
    color: "#F1F3F5",
    fontSize: s(14),
    fontWeight: "500",
  },

  percentageButton: {
    width: s(82),
    height: vs(36),
    paddingHorizontal: s(12),
    borderWidth: 1,
    borderColor: "#20364C",
    borderRadius: s(8),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#0E2134",
  },

  percentageText: {
    color: "#FFFFFF",
    fontSize: s(14),
    fontWeight: "600",
  },

  optionsMenu: {
    position: "absolute",
    top: vs(40),
    right: 0,
    width: s(82),
    backgroundColor: "#132B40",
    borderRadius: s(8),
    borderWidth: 1,
    borderColor: "#294158",
    zIndex: 20,
    elevation: 8,
    overflow: "hidden",
  },

  option: {
    height: vs(34),
    alignItems: "center",
    justifyContent: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#20384D",
  },

  optionText: {
    color: "#FFFFFF",
    fontSize: s(13),
  },

  currentBatteryCard: {
    backgroundColor: "#0B1C30",
    borderRadius: s(14),
    padding: s(17),
    minHeight: vs(116),
    marginBottom: vs(15),
  },

  cardLabel: {
    color: "#F1F3F5",
    fontSize: s(14),
    fontWeight: "600",
    marginBottom: vs(13),
  },

  batteryValueRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  batteryIcon: {
    width: s(27),
    height: s(34),
    marginLeft: s(4),
    marginRight: s(12),
    alignItems: "center",
    justifyContent: "flex-end",
  },

  batteryTerminal: {
    width: s(10),
    height: vs(4),
    borderTopLeftRadius: s(2),
    borderTopRightRadius: s(2),
    backgroundColor: "#00E676",
    marginBottom: vs(1),
  },

  batteryBody: {
    width: s(20),
    height: vs(28),
    borderWidth: 2,
    borderColor: "#00E676",
    borderRadius: s(3),
    padding: s(2),
    justifyContent: "flex-end",
  },

  batteryLevel: {
    width: "100%",
    height: "78%",
    borderRadius: s(1),
    backgroundColor: "#00E676",
  },

  batteryPercentage: {
    color: "#FFFFFF",
    fontSize: s(31),
    fontWeight: "500",
  },

  chargingText: {
    color: "#00E676",
    fontSize: s(13),
    fontWeight: "600",
    marginLeft: s(43),
    marginTop: vs(-3),
  },

  infoCard: {
    minHeight: vs(105),
    backgroundColor: "#0B1C30",
    borderRadius: s(14),
    paddingHorizontal: s(17),
    paddingVertical: vs(17),
    flexDirection: "row",
    alignItems: "flex-start",
  },

  infoIcon: {
    width: s(29),
    height: s(29),
    borderWidth: 2,
    borderColor: "#168CFF",
    borderRadius: s(15),
    alignItems: "center",
    justifyContent: "center",
    marginTop: vs(1),
    marginRight: s(14),
  },

  infoIconText: {
    color: "#168CFF",
    fontSize: s(19),
    fontWeight: "700",
    lineHeight: s(21),
  },

  infoText: {
    flex: 1,
    color: "#AEB8C3",
    fontSize: s(13),
    lineHeight: vs(23),
  },
});
