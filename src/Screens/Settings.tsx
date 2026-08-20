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

const SettingsItem = ({ label, value, hideChevron, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.itemRow}
      activeOpacity={0.7}
      onPress={onPress}
    >
      <Text style={styles.itemLabel}>{label}</Text>

      <View style={styles.itemRight}>
        {value ? <Text style={styles.itemValue}>{value}</Text> : null}

        {hideChevron ? null : (
          <Feather
            name="chevron-right"
            size={s(18)}
            color="#6A7A8D"
            style={styles.itemChevron}
          />
        )}
      </View>
    </TouchableOpacity>
  );
};

const Settings = ({ navigation }) => {
  const [passwordVisible, setPasswordVisible] = useState(false);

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

        <Text style={styles.headerTitle}>Settings</Text>

        <View style={styles.iconButtonPlaceholder} />
      </View>

      {/* ================= SCROLLABLE CONTENT ================= */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* General */}
        <Text style={styles.sectionTitle}>General</Text>

        <View style={styles.sectionCard}>
          <SettingsItem label="Hotspot Name" value="HotspotX_5G" />
          <SettingsItem
            label="Hotspot Password"
            value={passwordVisible ? "T@1elling_yuo" : "••••••••"}
            hideChevron
          >
            <TouchableOpacity
              style={styles.eyeButton}
              onPress={() => setPasswordVisible((prev) => !prev)}
            >
              <Feather
                name={passwordVisible ? "eye" : "eye-off"}
                size={s(18)}
                color="#9DABBC"
              />
            </TouchableOpacity>
          </SettingsItem>
          <SettingsItem label="Band" value="5 GHz" />
          <SettingsItem label="Max Connections" value="10" />
        </View>

        {/* Advanced */}
        <Text style={styles.sectionTitle}>Advanced</Text>

        <View style={styles.sectionCard}>
          <SettingsItem label="Auto Turn Off (No Devices)" value="15 min" />
          <SettingsItem label="Log History" />
        </View>

        {/* Reset */}
        <TouchableOpacity style={styles.resetButton} activeOpacity={0.75}>
          <Text style={styles.resetText}>Reset Settings</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default Settings;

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

  iconButtonPlaceholder: {
    width: s(36),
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

  /* SECTIONS */
  sectionTitle: {
    color: "#9AA5B1",
    fontSize: s(13),
    fontWeight: "600",
    marginTop: vs(12),
    marginBottom: vs(10),
  },

  sectionCard: {
    backgroundColor: "#0B1C30",
    borderRadius: s(15),
    overflow: "hidden",
  },

  /* ITEM ROW */
  itemRow: {
    height: vs(54),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: s(16),
    borderBottomWidth: 1,
    borderBottomColor: "#112539",
  },

  itemLabel: {
    color: "#E9EDF1",
    fontSize: s(14),
    fontWeight: "500",
  },

  itemRight: {
    flexDirection: "row",
    alignItems: "center",
  },

  itemValue: {
    color: "#BFC8D2",
    fontSize: s(13),
    marginRight: s(4),
  },

  itemChevron: {
    marginLeft: s(2),
  },

  eyeButton: {
    position: "absolute",
    right: s(16),
    width: s(32),
    height: s(32),
    alignItems: "center",
    justifyContent: "center",
  },

  /* RESET */
  resetButton: {
    backgroundColor: "#0B1C30",
    borderRadius: s(15),
    height: vs(54),
    alignItems: "center",
    justifyContent: "center",
    marginTop: vs(18),
  },

  resetText: {
    color: "#F05E4B",
    fontSize: s(14),
    fontWeight: "600",
  },
});
