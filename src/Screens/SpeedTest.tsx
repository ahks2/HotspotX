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
import Svg, {
  Circle,
  Defs,
  LinearGradient,
  Path,
  Stop,
} from "react-native-svg";

const SpeedTest = ({ navigation }) => {
  const [testing, setTesting] = useState(false);
  const [speed, setSpeed] = useState(92.4);

  const runSpeedTest = () => {
    setTesting(true);
    setSpeed(0);

    setTimeout(() => {
      setSpeed(92.4);
      setTesting(false);
    }, 1800);
  };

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

        <Text style={styles.headerTitle}>Speed Test</Text>

        <View style={styles.headerPlaceholder} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Speed Gauge */}
        <View style={styles.gaugeContainer}>
          <Svg width={s(285)} height={s(220)} viewBox="0 0 285 220">
            <Defs>
              <LinearGradient
                id="gaugeGradient"
                x1="0%"
                y1="100%"
                x2="100%"
                y2="0%"
              >
                <Stop offset="0%" stopColor="#168CFF" />
                <Stop offset="45%" stopColor="#8B4DFF" />
                <Stop offset="70%" stopColor="#A548F0" />
                <Stop offset="100%" stopColor="#00E676" />
              </LinearGradient>
            </Defs>

            {/* Background Arc */}
            <Path
              d="M42 177 A105 105 0 1 1 243 177"
              fill="none"
              stroke="#1E304A"
              strokeWidth="15"
              strokeLinecap="butt"
            />

            {/* Colored Arc */}
            <Path
              d="M42 177 A105 105 0 1 1 243 177"
              fill="none"
              stroke="url(#gaugeGradient)"
              strokeWidth="15"
              strokeLinecap="butt"
              strokeDasharray="310 340"
            />

            {/* Inner Arc */}
            <Path
              d="M57 176 A90 90 0 1 1 228 176"
              fill="none"
              stroke="#192A42"
              strokeWidth="2"
            />

            {/* Gauge Tick Marks */}
            <Path
              d="M44 177 L55 170 M65 110 L78 114 M115 77 L116 92 M170 77 L168 92 M218 110 L205 115 M241 177 L230 171"
              stroke="#66758A"
              strokeWidth="1.5"
            />
          </Svg>

          {/* Gauge Labels */}
          <Text style={[styles.gaugeLabel, styles.label0]}>0</Text>
          <Text style={[styles.gaugeLabel, styles.label5]}>5</Text>
          <Text style={[styles.gaugeLabel, styles.label10Left]}>10</Text>
          <Text style={[styles.gaugeLabel, styles.label10Top]}>10</Text>
          <Text style={[styles.gaugeLabel, styles.label20]}>20</Text>
          <Text style={[styles.gaugeLabel, styles.label30]}>30</Text>
          <Text style={[styles.gaugeLabel, styles.label50]}>50</Text>
          <Text style={[styles.gaugeLabel, styles.label75]}>75</Text>
          <Text style={[styles.gaugeLabel, styles.label100]}>100</Text>

          {/* Current Speed */}
          <View style={styles.speedValueContainer}>
            <Text style={styles.speedValue}>
              {testing ? "--" : speed.toFixed(1)}
            </Text>
            <Text style={styles.speedUnit}>Mbps</Text>
          </View>
        </View>

        {/* Download and Upload */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statTitle}>
              <Text style={styles.downloadArrow}>↓ </Text>
              Download
            </Text>

            <Text style={styles.statValue}>
              92.4<Text style={styles.statUnit}> Mbps</Text>
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statTitle}>
              <Text style={styles.uploadArrow}>↑ </Text>
              Upload
            </Text>

            <Text style={styles.statValue}>
              31.6<Text style={styles.statUnit}> Mbps</Text>
            </Text>
          </View>
        </View>

        {/* Ping and Jitter */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statTitle}>
              <Text style={styles.circleIcon}>○ </Text>
              Ping
            </Text>

            <Text style={styles.statValue}>
              12<Text style={styles.statUnit}> ms</Text>
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statTitle}>
              <Text style={styles.circleIcon}>○ </Text>
              Jitter
            </Text>

            <Text style={styles.statValue}>
              3<Text style={styles.statUnit}> ms</Text>
            </Text>
          </View>
        </View>

        {/* Start Test Button */}
        <TouchableOpacity
          style={styles.startButton}
          onPress={runSpeedTest}
          activeOpacity={0.85}
          disabled={testing}
        >
          <Text style={styles.startButtonText}>
            {testing ? "Testing..." : "Start Test"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default SpeedTest;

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

  iconButton: {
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
    paddingTop: vs(4),
    paddingBottom: vs(24),
  },

  /* GAUGE */
  gaugeContainer: {
    height: vs(235),
    position: "relative",
    alignItems: "center",
    justifyContent: "flex-start",
  },

  speedValueContainer: {
    position: "absolute",
    top: vs(93),
    alignItems: "center",
  },

  speedValue: {
    color: "#FFFFFF",
    fontSize: s(43),
    fontWeight: "500",
  },

  speedUnit: {
    color: "#D3D8DF",
    fontSize: s(16),
    marginTop: vs(-2),
  },

  gaugeLabel: {
    position: "absolute",
    color: "#E6E9EE",
    fontSize: s(11),
  },

  label0: {
    left: s(51),
    bottom: vs(28),
  },

  label5: {
    left: s(42),
    top: vs(140),
  },

  label10Left: {
    left: s(51),
    top: vs(105),
  },

  label10Top: {
    left: s(103),
    top: vs(48),
  },

  label20: {
    top: vs(27),
    left: s(138),
  },

  label30: {
    right: s(92),
    top: vs(48),
  },

  label50: {
    right: s(52),
    top: vs(105),
  },

  label75: {
    right: s(43),
    top: vs(140),
  },

  label100: {
    right: s(47),
    bottom: vs(28),
  },

  /* STATS */
  statsRow: {
    flexDirection: "row",
    gap: s(8),
    marginBottom: vs(8),
  },

  statCard: {
    flex: 1,
    minHeight: vs(82),
    backgroundColor: "#0B1C30",
    borderRadius: s(12),
    paddingHorizontal: s(15),
    paddingVertical: vs(13),
    justifyContent: "center",
  },

  statTitle: {
    color: "#B2BDC8",
    fontSize: s(13),
    marginBottom: vs(5),
  },

  statValue: {
    color: "#FFFFFF",
    fontSize: s(23),
    fontWeight: "500",
  },

  statUnit: {
    color: "#D0D7DE",
    fontSize: s(13),
    fontWeight: "400",
  },

  downloadArrow: {
    color: "#00E676",
    fontSize: s(22),
    fontWeight: "700",
  },

  uploadArrow: {
    color: "#168CFF",
    fontSize: s(22),
    fontWeight: "700",
  },

  circleIcon: {
    color: "#8090A2",
    fontSize: s(20),
  },

  /* BUTTON */
  startButton: {
    height: vs(48),
    marginTop: vs(9),
    borderRadius: s(10),
    backgroundColor: "#156CFF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#156CFF",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },

  startButtonText: {
    color: "#FFFFFF",
    fontSize: s(16),
    fontWeight: "700",
  },
});
