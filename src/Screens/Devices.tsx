import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { s, vs } from "react-native-size-matters";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

const tabs = ["All (3)", "Connected (3)", "Blocked (0)"];

const devicesData = [
  {
    id: 1,
    name: "iPhone 14 Pro",
    ip: "192.168.43.101",
    usage: "1.25 GB",
    time: "02:15:30",
    limit: "Limit: 3 GB / 5h",
    progress: 43,
    icon: "cellphone",
    status: "Active",
  },
  {
    id: 2,
    name: "Samsung Galaxy S23",
    ip: "192.168.43.102",
    usage: "872 MB",
    time: "01:10:20",
    limit: "Limit: 2 GB / 3h",
    progress: 43,
    icon: "cellphone",
    status: "Active",
  },
  {
    id: 3,
    name: "MacBook Air",
    ip: "192.168.43.103",
    usage: "327 MB",
    time: "00:45:10",
    limit: "Limit: 1 GB / 2h",
    progress: 32,
    icon: "laptop",
    status: "Active",
  },
];

const Devices = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState("All (3)");

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => navigation?.goBack?.()}
        >
          <Ionicons name="arrow-back" size={s(24)} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Devices</Text>

        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="search-outline" size={s(23)} color="#FFFFFF" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton}>
            <MaterialCommunityIcons
              name="dots-vertical"
              size={s(22)}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Tabs */}
        <View style={styles.tabsRow}>
          {tabs.map((tab) => {
            const isActive = activeTab === tab;

            return (
              <TouchableOpacity
                key={tab}
                style={[styles.tabButton, isActive && styles.activeTabButton]}
                onPress={() => setActiveTab(tab)}
              >
                <Text
                  style={[styles.tabText, isActive && styles.activeTabText]}
                >
                  {tab}
                </Text>
                {isActive ? <View style={styles.activeIndicator} /> : null}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Device Cards */}
        {devicesData.map((device) => (
          <View key={device.id} style={styles.deviceCard}>
            <View style={styles.deviceTopRow}>
              <View style={styles.deviceInfoRow}>
                <View style={styles.deviceIconWrap}>
                  <MaterialCommunityIcons
                    name={device.icon}
                    size={s(25)}
                    color="#9EAAB7"
                  />
                </View>

                <View style={styles.deviceTextWrap}>
                  <Text style={styles.deviceName}>{device.name}</Text>
                  <Text style={styles.deviceIp}>{device.ip}</Text>
                  <Text style={styles.deviceUsage}>
                    {device.usage} <Text style={styles.dot}>•</Text>{" "}
                    {device.time}
                  </Text>
                </View>
              </View>

              <Text style={styles.activeStatus}>{device.status}</Text>
            </View>

            <View style={styles.deviceBottomRow}>
              <View style={styles.limitSection}>
                <Text style={styles.limitText}>{device.limit}</Text>

                <View style={styles.progressRow}>
                  <View style={styles.progressTrack}>
                    <View
                      style={[
                        styles.progressFill,
                        { width: `${device.progress}%` },
                      ]}
                    />
                  </View>
                  <Text style={styles.progressPercent}>{device.progress}%</Text>
                </View>
              </View>

              <TouchableOpacity style={styles.disconnectButton}>
                <Text style={styles.disconnectText}>Disconnect</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* Add Exception */}
        <TouchableOpacity style={styles.exceptionButton}>
          <Text style={styles.exceptionButtonText}>Add Exception</Text>
        </TouchableOpacity>

        <Text style={styles.exceptionNote}>
          Exceptions are devices that will not be{"\n"}
          restricted by data/time limits.
        </Text>
      </ScrollView>
    </View>
  );
};

export default Devices;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#061426",
  },

  header: {
    height: vs(58),
    paddingHorizontal: s(14),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#061426",
  },

  iconButton: {
    width: s(34),
    height: s(34),
    alignItems: "center",
    justifyContent: "center",
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: s(20),
    fontWeight: "700",
  },

  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: s(2),
  },

  scrollContent: {
    paddingHorizontal: s(15),
    paddingTop: vs(10),
    paddingBottom: vs(24),
  },

  tabsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: vs(16),
  },

  tabButton: {
    width: "31.5%",
    height: vs(38),
    borderRadius: s(11),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },

  activeTabButton: {
    backgroundColor: "#12243E",
  },

  tabText: {
    color: "#B0BBC6",
    fontSize: s(12),
    fontWeight: "500",
  },

  activeTabText: {
    color: "#2E8FFF",
    fontWeight: "600",
  },

  activeIndicator: {
    position: "absolute",
    bottom: vs(5),
    width: s(42),
    height: vs(2.5),
    borderRadius: s(10),
    backgroundColor: "#2E8FFF",
  },

  deviceCard: {
    backgroundColor: "#0B1C30",
    borderRadius: s(15),
    padding: s(14),
    marginBottom: vs(14),
  },

  deviceTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: vs(12),
  },

  deviceInfoRow: {
    flexDirection: "row",
    flex: 1,
    paddingRight: s(8),
  },

  deviceIconWrap: {
    width: s(48),
    height: s(48),
    borderRadius: s(24),
    borderWidth: 1,
    borderColor: "#1F334B",
    alignItems: "center",
    justifyContent: "center",
    marginRight: s(12),
  },

  deviceTextWrap: {
    flex: 1,
  },

  deviceName: {
    color: "#FFFFFF",
    fontSize: s(16),
    fontWeight: "600",
    marginBottom: vs(2),
  },

  deviceIp: {
    color: "#A8B3BF",
    fontSize: s(12),
    marginBottom: vs(6),
  },

  deviceUsage: {
    color: "#D4DBE2",
    fontSize: s(13),
  },

  dot: {
    color: "#728396",
  },

  activeStatus: {
    color: "#00E676",
    fontSize: s(14),
    fontWeight: "600",
    marginTop: vs(2),
  },

  deviceBottomRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: s(12),
  },

  limitSection: {
    flex: 1,
  },

  limitText: {
    color: "#9EABB8",
    fontSize: s(12),
    marginBottom: vs(8),
  },

  progressRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  progressTrack: {
    flex: 1,
    height: vs(6),
    backgroundColor: "#223444",
    borderRadius: s(10),
    overflow: "hidden",
    marginRight: s(10),
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#238EFF",
    borderRadius: s(10),
  },

  progressPercent: {
    color: "#C8D0D8",
    fontSize: s(12),
    fontWeight: "500",
    minWidth: s(28),
    textAlign: "right",
  },

  disconnectButton: {
    minWidth: s(92),
    height: vs(38),
    paddingHorizontal: s(14),
    borderRadius: s(10),
    backgroundColor: "#6F2E2E",
    alignItems: "center",
    justifyContent: "center",
  },

  disconnectText: {
    color: "#FF7A6E",
    fontSize: s(13),
    fontWeight: "600",
  },

  exceptionButton: {
    height: vs(48),
    borderRadius: s(10),
    alignItems: "center",
    justifyContent: "center",
    marginTop: vs(4),
    backgroundColor: "#156CFF",
  },

  exceptionButtonText: {
    color: "#FFFFFF",
    fontSize: s(16),
    fontWeight: "700",
  },

  exceptionNote: {
    color: "#8C98A5",
    fontSize: s(12),
    textAlign: "center",
    lineHeight: vs(18),
    marginTop: vs(14),
    marginBottom: vs(6),
  },
});
