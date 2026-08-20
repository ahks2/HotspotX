import React from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { s, vs } from "react-native-size-matters";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import Ionicons from "@expo/vector-icons/Ionicons";
import Feather from "@expo/vector-icons/Feather";
import {
  Svg,
  Circle,
  Path,
  Defs,
  LinearGradient,
  Stop,
} from "react-native-svg";
import { Entypo } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

const Home = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* ================= FIXED / STICKY HEADER ================= */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerButton}>
          <Ionicons name="menu-outline" size={s(28)} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.logo}>HotspotX</Text>

        <TouchableOpacity style={styles.headerButton}>
          <View>
            <Ionicons
              name="notifications-outline"
              size={s(25)}
              color="#FFFFFF"
            />
            <View style={styles.notificationDot} />
          </View>
        </TouchableOpacity>
      </View>

      {/* ================= SCROLLABLE CONTENT ================= */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ================= STATUS CARD ================= */}
        <View style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <Text style={styles.cardTitle}>Hotspot Status</Text>
            <Text style={styles.onlineText}>ON</Text>
          </View>

          <View style={styles.statusContent}>
            {/* WIFI CIRCLE */}
            <View style={styles.wifiContainer}>
              <Svg width={s(155)} height={s(155)} viewBox="0 0 155 155">
                <Defs>
                  <LinearGradient
                    id="wifiGradient"
                    x1="0%"
                    y1="100%"
                    x2="100%"
                    y2="0%"
                  >
                    <Stop offset="0%" stopColor="#8B4DFF" />
                    <Stop offset="45%" stopColor="#2088FF" />
                    <Stop offset="100%" stopColor="#00E676" />
                  </LinearGradient>
                </Defs>

                <Circle
                  cx="77.5"
                  cy="77.5"
                  r="66"
                  fill="none"
                  stroke="#1C315C"
                  strokeWidth="7"
                />

                <Circle
                  cx="77.5"
                  cy="77.5"
                  r="66"
                  fill="none"
                  stroke="url(#wifiGradient)"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray="310 415"
                  transform="rotate(-90 77.5 77.5)"
                />
              </Svg>

              <View style={styles.wifiIcon}>
                <MaterialCommunityIcons
                  name="wifi"
                  size={s(72)}
                  color="#F7F7F7"
                />
              </View>
            </View>

            {/* STATISTICS */}
            <View style={styles.statsContainer}>
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>3</Text>
                <Text style={styles.statLabel}>Devices</Text>
                <Text style={styles.statLabel}>Connected</Text>
              </View>

              <View style={styles.statBox}>
                <Text style={styles.statNumber}>2.45 GB</Text>
                <Text style={styles.statLabel}>Total Usage</Text>
              </View>
            </View>
          </View>
        </View>

        {/* ================= LIVE TRAFFIC ================= */}
        <View style={styles.trafficCard}>
          <Text style={styles.cardTitle}>Live Traffic</Text>

          <View style={styles.trafficStats}>
            <View>
              <Text style={styles.trafficLabel}>
                <Text style={styles.downloadArrow}>↓</Text> Download
              </Text>
              <Text style={styles.trafficNumber}>
                <Text style={styles.downloadArrow}>↓</Text> 18.7
                <Text style={styles.mbps}> Mbps</Text>
              </Text>
            </View>

            <View>
              <Text style={styles.trafficLabel}>
                <Text style={styles.uploadArrow}>↑</Text> Upload
              </Text>
              <Text style={styles.trafficNumber}>
                <Text style={styles.uploadArrow}>↑</Text> 6.3
                <Text style={styles.mbps}> Mbps</Text>
              </Text>
            </View>
          </View>

          {/* GRAPH */}
          <View style={styles.graphContainer}>
            <Svg
              width="100%"
              height={vs(65)}
              viewBox="0 0 390 65"
              preserveAspectRatio="none"
            >
              <Defs>
                <LinearGradient
                  id="graphGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <Stop offset="0%" stopColor="#00E676" />
                  <Stop offset="48%" stopColor="#00E676" />
                  <Stop offset="52%" stopColor="#2088FF" />
                  <Stop offset="100%" stopColor="#2088FF" />
                </LinearGradient>
              </Defs>

              <Path
                d="
                  M0 50
                  C10 45, 15 25, 25 32
                  C35 38, 40 48, 50 38
                  C60 28, 65 48, 75 42
                  C85 35, 92 55, 105 52
                  C118 49, 125 28, 137 40
                  C148 52, 155 57, 165 48
                  C175 39, 185 42, 192 53
                  C200 60, 205 25, 214 25
                  C224 30, 230 47, 240 40
                  C250 32, 255 50, 265 45
                  C275 39, 280 50, 290 42
                  C300 35, 305 53, 315 45
                  C325 37, 330 48, 340 40
                  C350 32, 360 20, 370 30
                  C380 40, 385 45, 390 38
                "
                fill="none"
                stroke="url(#graphGradient)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </Svg>
          </View>
        </View>

        {/* ================= USAGE CARDS ================= */}
        <View style={styles.usageRow}>
          {/* DATA USED */}
          <View style={styles.usageCard}>
            <Text style={styles.usageTitle}>Data Used</Text>
            <Text style={styles.usageValue}>
              2.45<Text style={styles.usageUnit}> GB</Text>
            </Text>
            <Text style={styles.usageSubtext}>of 10 GB</Text>

            <View style={styles.progressRow}>
              <View style={styles.progressBackground}>
                <View style={[styles.progressFill, { width: "24%" }]} />
              </View>
              <Text style={styles.percent}>24%</Text>
            </View>
          </View>

          {/* TIME USED */}
          <View style={styles.usageCard}>
            <Text style={styles.usageTitle}>Time Used</Text>
            <Text style={styles.usageValue}>
              03<Text style={styles.usageUnit}>h</Text> 20
              <Text style={styles.usageUnit}>m</Text>
            </Text>
            <Text style={styles.usageSubtext}>of 10h</Text>

            <View style={styles.progressRow}>
              <View style={styles.progressBackground}>
                <View style={[styles.progressFillPurple, { width: "33%" }]} />
              </View>
              <Text style={styles.percent}>33%</Text>
            </View>
          </View>
        </View>

        {/* ================= QUICK ACTIONS ================= */}
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.actionButtonActive}
            onPress={() => navigation.navigate("BatteryProtection")}
          >
            <Entypo name="battery" size={s(28)} color="#00E676" />
            <Text style={styles.actionText}>Battery Limit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate("QRCodeScreen")}
          >
            <MaterialCommunityIcons
              name="qrcode-scan"
              size={s(28)}
              color="#8D7CFF"
            />
            <Text style={styles.actionText}>QR Code</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate("SpeedTest")}
          >
            <MaterialCommunityIcons
              name="speedometer"
              size={s(28)}
              color="#E85CFF"
            />
            <Text style={styles.actionText}>Speed Test</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default Home;

/* ============================================================
   STYLES
============================================================ */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#061426",
  },

  /* FIXED / STICKY HEADER */
  header: {
    height: vs(56),
    paddingHorizontal: s(16),
    backgroundColor: "#061426",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    zIndex: 10,
  },

  headerButton: {
    width: s(36),
    height: s(36),
    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    color: "#FFFFFF",
    fontSize: s(22),
    fontWeight: "700",
    letterSpacing: 0.3,
  },

  notificationDot: {
    position: "absolute",
    top: 0,
    right: 1,
    width: s(8),
    height: s(8),
    borderRadius: s(4),
    backgroundColor: "#FF4545",
    borderWidth: 1.5,
    borderColor: "#061426",
  },

  /* SCROLL CONTENT */
  scrollContent: {
    paddingHorizontal: s(15),
    paddingTop: vs(8),
    paddingBottom: vs(20),
  },

  /* STATUS CARD */
  statusCard: {
    backgroundColor: "#0B1C30",
    borderRadius: s(15),
    padding: s(15),
    marginBottom: vs(15),
  },

  statusHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: vs(4),
  },

  cardTitle: {
    color: "#FFFFFF",
    fontSize: s(15),
    fontWeight: "500",
  },

  onlineText: {
    color: "#00E676",
    fontSize: s(15),
    fontWeight: "600",
  },

  statusContent: {
    flexDirection: "row",
    alignItems: "center",
  },

  wifiContainer: {
    width: s(170),
    height: s(170),
    justifyContent: "center",
    alignItems: "center",
    marginLeft: -s(8),
  },

  wifiIcon: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
  },

  statsContainer: {
    flex: 1,
    backgroundColor: "#10253A",
    borderRadius: s(12),
    overflow: "hidden",
    minHeight: vs(145),
    justifyContent: "space-around",
  },

  statBox: {
    paddingHorizontal: s(16),
    paddingVertical: vs(12),
    justifyContent: "center",
  },

  statNumber: {
    color: "#FFFFFF",
    fontSize: s(22),
    fontWeight: "600",
    marginBottom: vs(2),
  },

  statLabel: {
    color: "#A9B2BE",
    fontSize: s(12),
    lineHeight: vs(16),
  },

  /* LIVE TRAFFIC */
  trafficCard: {
    backgroundColor: "#0B1C30",
    borderRadius: s(15),
    padding: s(15),
    marginBottom: vs(15),
  },

  trafficStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingRight: s(40),
    marginTop: vs(14),
  },

  trafficLabel: {
    color: "#9DA8B5",
    fontSize: s(12),
    marginBottom: vs(3),
  },

  trafficNumber: {
    color: "#F5F6F8",
    fontSize: s(21),
    fontWeight: "600",
  },

  mbps: {
    fontSize: s(13),
    fontWeight: "400",
    color: "#C2CCD6",
  },

  downloadArrow: {
    color: "#00E676",
    fontWeight: "700",
  },

  uploadArrow: {
    color: "#168CFF",
    fontWeight: "700",
  },

  graphContainer: {
    marginTop: vs(10),
    height: vs(65),
    justifyContent: "flex-end",
  },

  /* USAGE CARDS */
  usageRow: {
    flexDirection: "row",
    gap: s(12),
    marginBottom: vs(15),
  },

  usageCard: {
    flex: 1,
    backgroundColor: "#0B1C30",
    borderRadius: s(13),
    padding: s(14),
    minHeight: vs(120),
  },

  usageTitle: {
    color: "#B7C0CA",
    fontSize: s(12),
    marginBottom: vs(6),
  },

  usageValue: {
    color: "#FFFFFF",
    fontSize: s(20),
    fontWeight: "600",
  },

  usageUnit: {
    fontSize: s(12),
    fontWeight: "400",
  },

  usageSubtext: {
    color: "#9AA5B1",
    fontSize: s(11),
    marginTop: vs(2),
  },

  progressRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: vs(12),
  },

  progressBackground: {
    flex: 1,
    height: vs(5),
    backgroundColor: "#263746",
    borderRadius: s(10),
    overflow: "hidden",
    marginRight: s(8),
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#B4C7CC",
    borderRadius: s(10),
  },

  progressFillPurple: {
    height: "100%",
    backgroundColor: "#B34CFF",
    borderRadius: s(10),
  },

  percent: {
    color: "#D3D8DD",
    fontSize: s(11),
    fontWeight: "500",
  },

  /* ACTION BUTTONS */
  actionsRow: {
    flexDirection: "row",
    gap: s(10),
    marginBottom: vs(10),
  },

  actionButton: {
    flex: 1,
    height: vs(82),
    backgroundColor: "#0B1C30",
    borderRadius: s(12),
    alignItems: "center",
    justifyContent: "center",
  },

  actionButtonActive: {
    flex: 1,
    height: vs(82),
    backgroundColor: "#111F4E",
    borderRadius: s(12),
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#172A63",
  },

  actionText: {
    color: "#D7DCE2",
    fontSize: s(11),
    marginTop: vs(6),
  },

  /* BOTTOM NAV */
  bottomNav: {
    height: vs(64),
    backgroundColor: "#081A2C",
    borderTopWidth: 1,
    borderTopColor: "#10283D",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingBottom: vs(2),
  },

  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  navText: {
    color: "#718090",
    fontSize: s(10),
    marginTop: vs(4),
  },

  activeNavText: {
    color: "#238EFF",
    fontWeight: "600",
  },
});
