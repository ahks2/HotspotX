import React from "react";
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
import Feather from "@expo/vector-icons/Feather";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

const topDevices = [
  {
    id: "1",
    rank: "1.",
    name: "iPhone 14 Pro",
    usage: "5.25 GB",
    time: "07h 20m",
  },
  {
    id: "2",
    rank: "2.",
    name: "Samsung Galaxy S23",
    usage: "3.45 GB",
    time: "05h 10m",
  },
  {
    id: "3",
    rank: "3.",
    name: "MacBook Air",
    usage: "1.80 GB",
    time: "03h 00m",
  },
];

const Reports = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* ================= FIXED / STICKY HEADER ================= */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => navigation?.goBack?.()}
        >
          <Ionicons name="arrow-back" size={s(24)} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Reports</Text>

        <TouchableOpacity style={styles.iconButton}>
          <Feather name="filter" size={s(22)} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* ================= SCROLLABLE CONTENT ================= */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Date Range Selector */}
        <Text style={styles.sectionLabel}>Select Date Range</Text>
        <TouchableOpacity style={styles.dateSelector} activeOpacity={0.8}>
          <View style={styles.dateLeft}>
            <Feather name="calendar" size={s(19)} color="#CAD3DC" />
            <Text style={styles.dateText}>May 10, 2024 - May 17, 2024</Text>
          </View>
          <Feather name="chevron-down" size={s(20)} color="#CAD3DC" />
        </TouchableOpacity>

        {/* 2x2 Grid Statistics Cards */}
        <View style={styles.grid}>
          {/* Total Usage */}
          <View style={styles.metricCard}>
            <View style={[styles.iconCircle, { backgroundColor: "#0F382E" }]}>
              <Feather name="bar-chart-2" size={s(20)} color="#00E676" />
            </View>
            <View style={styles.metricTexts}>
              <Text style={styles.metricLabel}>Total Usage</Text>
              <Text style={styles.metricValue}>12.45 GB</Text>
            </View>
          </View>

          {/* Total Time */}
          <View style={styles.metricCard}>
            <View style={[styles.iconCircle, { backgroundColor: "#421E23" }]}>
              <Feather name="clock" size={s(19)} color="#FF5252" />
            </View>
            <View style={styles.metricTexts}>
              <Text style={styles.metricLabel}>Total Time</Text>
              <Text style={styles.metricValue}>18h 30m</Text>
            </View>
          </View>

          {/* Total Devices */}
          <View style={styles.metricCard}>
            <View style={[styles.iconCircle, { backgroundColor: "#14284B" }]}>
              <MaterialCommunityIcons
                name="account-group-outline"
                size={s(21)}
                color="#268BFF"
              />
            </View>
            <View style={styles.metricTexts}>
              <Text style={styles.metricLabel}>Total Devices</Text>
              <Text style={styles.metricValue}>8</Text>
            </View>
          </View>

          {/* Total Sessions */}
          <View style={styles.metricCard}>
            <View style={[styles.iconCircle, { backgroundColor: "#25214D" }]}>
              <MaterialCommunityIcons
                name="history"
                size={s(21)}
                color="#8D7CFF"
              />
            </View>
            <View style={styles.metricTexts}>
              <Text style={styles.metricLabel}>Total Sessions</Text>
              <Text style={styles.metricValue}>15</Text>
            </View>
          </View>
        </View>

        {/* Top Devices Section */}
        <View style={styles.topDevicesCard}>
          <Text style={styles.topDevicesTitle}>Top Devices</Text>

          {topDevices.map((item, index) => (
            <View
              key={item.id}
              style={[
                styles.deviceRow,
                index === topDevices.length - 1 && { borderBottomWidth: 0 },
              ]}
            >
              <View style={styles.deviceLeft}>
                <Text style={styles.rankText}>{item.rank}</Text>
                <Text style={styles.deviceName}>{item.name}</Text>
              </View>

              <Text style={styles.deviceStats}>
                {item.usage} <Text style={styles.dot}>•</Text> {item.time}
              </Text>
            </View>
          ))}
        </View>

        {/* Export to Excel Button */}
        <TouchableOpacity style={styles.excelButton} activeOpacity={0.85}>
          <MaterialCommunityIcons
            name="file-excel-outline"
            size={s(22)}
            color="#FFFFFF"
            style={styles.excelIcon}
          />
          <Text style={styles.excelButtonText}>Export to Excel</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default Reports;

/* ============================================================
   STYLES
============================================================ */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#061426",
  },

  /* HEADER */
  header: {
    height: vs(58),
    paddingHorizontal: s(16),
    backgroundColor: "#061426",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    zIndex: 10,
  },

  iconButton: {
    width: s(36),
    height: s(36),
    alignItems: "center",
    justifyContent: "center",
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: s(20),
    fontWeight: "700",
  },

  /* SCROLL CONTENT */
  scrollContent: {
    paddingHorizontal: s(16),
    paddingTop: vs(8),
    paddingBottom: vs(24),
  },

  /* DATE RANGE */
  sectionLabel: {
    color: "#9EAAB7",
    fontSize: s(13),
    marginBottom: vs(10),
  },

  dateSelector: {
    backgroundColor: "#0B1C30",
    borderRadius: s(12),
    height: vs(50),
    paddingHorizontal: s(14),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: vs(16),
    borderWidth: 1,
    borderColor: "#12253E",
  },

  dateLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: s(10),
  },

  dateText: {
    color: "#FFFFFF",
    fontSize: s(13),
    fontWeight: "500",
  },

  /* 2x2 METRICS GRID */
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: vs(12),
    marginBottom: vs(16),
  },

  metricCard: {
    width: "48.2%",
    backgroundColor: "#0B1C30",
    borderRadius: s(14),
    padding: s(12),
    minHeight: vs(96),
    justifyContent: "space-between",
  },

  iconCircle: {
    width: s(36),
    height: s(36),
    borderRadius: s(18),
    alignItems: "center",
    justifyContent: "center",
    marginBottom: vs(8),
  },

  metricTexts: {
    justifyContent: "center",
  },

  metricLabel: {
    color: "#95A1AF",
    fontSize: s(11),
    marginBottom: vs(2),
  },

  metricValue: {
    color: "#FFFFFF",
    fontSize: s(18),
    fontWeight: "700",
  },

  /* TOP DEVICES CARD */
  topDevicesCard: {
    backgroundColor: "#0B1C30",
    borderRadius: s(15),
    paddingHorizontal: s(16),
    paddingTop: vs(16),
    paddingBottom: vs(8),
    marginBottom: vs(18),
  },

  topDevicesTitle: {
    color: "#FFFFFF",
    fontSize: s(15),
    fontWeight: "600",
    marginBottom: vs(12),
  },

  deviceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: vs(12),
    borderBottomWidth: 1,
    borderBottomColor: "#12253D",
  },

  deviceLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: s(8),
    flex: 1,
  },

  rankText: {
    color: "#8FA0B2",
    fontSize: s(13),
    fontWeight: "500",
    width: s(16),
  },

  deviceName: {
    color: "#FFFFFF",
    fontSize: s(13),
    fontWeight: "500",
  },

  deviceStats: {
    color: "#B7C2CE",
    fontSize: s(12),
  },

  dot: {
    color: "#67788A",
  },

  /* EXPORT EXCEL BUTTON */
  excelButton: {
    backgroundColor: "#059445",
    height: vs(50),
    borderRadius: s(12),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#059445",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },

  excelIcon: {
    marginRight: s(8),
  },

  excelButtonText: {
    color: "#FFFFFF",
    fontSize: s(15),
    fontWeight: "700",
  },
});
