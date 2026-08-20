import React, { useMemo, useState } from "react";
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

const MIN_DATA = 1;
const MAX_DATA = 100;
const MIN_TIME = 1;
const MAX_TIME = 24;

const AddLimit = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState("data");
  const [dataLimit, setDataLimit] = useState(10);
  const [timeLimit, setTimeLimit] = useState(10);
  const [applicableTo, setApplicableTo] = useState("all");

  const dataProgress = useMemo(() => {
    return ((dataLimit - MIN_DATA) / (MAX_DATA - MIN_DATA)) * 100;
  }, [dataLimit]);

  const timeProgress = useMemo(() => {
    return ((timeLimit - MIN_TIME) / (MAX_TIME - MIN_TIME)) * 100;
  }, [timeLimit]);

  const decreaseData = () => {
    setDataLimit((prev) => Math.max(MIN_DATA, prev - 1));
  };

  const increaseData = () => {
    setDataLimit((prev) => Math.min(MAX_DATA, prev + 1));
  };

  const decreaseTime = () => {
    setTimeLimit((prev) => Math.max(MIN_TIME, prev - 1));
  };

  const increaseTime = () => {
    setTimeLimit((prev) => Math.min(MAX_TIME, prev + 1));
  };

  const handleSave = () => {
    navigation?.goBack?.();
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerSide}
          onPress={() => navigation?.goBack?.()}
        >
          <Ionicons name="arrow-back" size={s(24)} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Add Limit</Text>

        <TouchableOpacity style={styles.headerSide} onPress={handleSave}>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Segmented Tabs */}
        <View style={styles.segmentWrapper}>
          <TouchableOpacity
            style={[
              styles.segmentButton,
              activeTab === "data" && styles.segmentButtonActive,
            ]}
            onPress={() => setActiveTab("data")}
          >
            <Text
              style={[
                styles.segmentText,
                activeTab === "data" && styles.segmentTextActive,
              ]}
            >
              Data Limit
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.segmentButton,
              activeTab === "time" && styles.segmentButtonActive,
            ]}
            onPress={() => setActiveTab("time")}
          >
            <Text
              style={[
                styles.segmentText,
                activeTab === "time" && styles.segmentTextActive,
              ]}
            >
              Time Limit
            </Text>
          </TouchableOpacity>
        </View>

        {/* Data Limit */}
        <Text style={styles.sectionTitle}>Data Limit</Text>
        <View style={styles.limitCard}>
          <View style={styles.limitTopRow}>
            <View style={styles.limitIconCircle}>
              <Feather name="database" size={s(17)} color="#C6CFD8" />
            </View>

            <View style={styles.limitValueWrap}>
              <Text style={styles.limitValueNumber}>{dataLimit}</Text>
              <Text style={styles.limitValueUnit}>GB</Text>
            </View>

            <View style={styles.stepperGroup}>
              <TouchableOpacity
                style={styles.stepperButton}
                onPress={decreaseData}
              >
                <Feather name="minus" size={s(18)} color="#FFFFFF" />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.stepperButton}
                onPress={increaseData}
              >
                <Feather name="plus" size={s(18)} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.sliderTrack}>
            <View style={[styles.sliderFill, { width: `${dataProgress}%` }]} />
            <View style={[styles.sliderThumb, { left: `${dataProgress}%` }]} />
          </View>

          <View style={styles.rangeRow}>
            <Text style={styles.rangeText}>1 GB</Text>
            <Text style={styles.rangeText}>100 GB</Text>
          </View>
        </View>

        {/* Time Limit */}
        <Text style={styles.sectionTitle}>Time Limit</Text>
        <View style={styles.limitCard}>
          <View style={styles.limitTopRow}>
            <View style={styles.limitIconCircle}>
              <Feather name="clock" size={s(17)} color="#C6CFD8" />
            </View>

            <View style={styles.limitValueWrap}>
              <Text style={styles.limitValueNumber}>{timeLimit}</Text>
              <Text style={styles.limitValueUnit}>Hours</Text>
            </View>

            <View style={styles.stepperGroup}>
              <TouchableOpacity
                style={styles.stepperButton}
                onPress={decreaseTime}
              >
                <Feather name="minus" size={s(18)} color="#FFFFFF" />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.stepperButton}
                onPress={increaseTime}
              >
                <Feather name="plus" size={s(18)} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.sliderTrack}>
            <View style={[styles.sliderFill, { width: `${timeProgress}%` }]} />
            <View style={[styles.sliderThumb, { left: `${timeProgress}%` }]} />
          </View>

          <View style={styles.rangeRow}>
            <Text style={styles.rangeText}>1 Hour</Text>
            <Text style={styles.rangeText}>24 Hours</Text>
          </View>
        </View>

        {/* Applicable To */}
        <Text style={styles.sectionTitle}>Applicable To</Text>
        <View style={styles.applicableCard}>
          <TouchableOpacity
            style={styles.radioRow}
            onPress={() => setApplicableTo("all")}
          >
            <View
              style={[
                styles.radioOuter,
                applicableTo === "all" && styles.radioOuterActive,
              ]}
            >
              {applicableTo === "all" ? (
                <View style={styles.radioInner} />
              ) : null}
            </View>
            <Text style={styles.radioText}>All Devices</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.radioRow}
            onPress={() => setApplicableTo("selected")}
          >
            <View
              style={[
                styles.radioOuter,
                applicableTo === "selected" && styles.radioOuterActive,
              ]}
            >
              {applicableTo === "selected" ? (
                <View style={styles.radioInner} />
              ) : null}
            </View>
            <Text style={styles.radioText}>Selected Devices</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default AddLimit;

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

  headerSide: {
    width: s(48),
    height: s(36),
    justifyContent: "center",
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: s(19),
    fontWeight: "700",
  },

  saveText: {
    color: "#2D8FFF",
    fontSize: s(16),
    fontWeight: "600",
    textAlign: "right",
  },

  scrollContent: {
    paddingHorizontal: s(16),
    paddingTop: vs(8),
    paddingBottom: vs(24),
  },

  /* segment */
  segmentWrapper: {
    flexDirection: "row",
    backgroundColor: "#0B1C30",
    borderRadius: s(12),
    padding: s(4),
    marginBottom: vs(16),
  },

  segmentButton: {
    flex: 1,
    height: vs(42),
    borderRadius: s(10),
    alignItems: "center",
    justifyContent: "center",
  },

  segmentButtonActive: {
    backgroundColor: "#156CFF",
  },

  segmentText: {
    color: "#8F9BA8",
    fontSize: s(14),
    fontWeight: "600",
  },

  segmentTextActive: {
    color: "#FFFFFF",
  },

  /* section */
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: s(15),
    fontWeight: "600",
    marginBottom: vs(10),
  },

  /* cards */
  limitCard: {
    backgroundColor: "#0B1C30",
    borderRadius: s(14),
    padding: s(15),
    marginBottom: vs(16),
  },

  limitTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: vs(18),
  },

  limitIconCircle: {
    width: s(34),
    height: s(34),
    borderRadius: s(17),
    backgroundColor: "#13263B",
    borderWidth: 1,
    borderColor: "#22364D",
    alignItems: "center",
    justifyContent: "center",
  },

  limitValueWrap: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: s(6),
  },

  limitValueNumber: {
    color: "#FFFFFF",
    fontSize: s(25),
    fontWeight: "600",
    lineHeight: s(30),
  },

  limitValueUnit: {
    color: "#B4BEC9",
    fontSize: s(14),
    marginBottom: vs(3),
  },

  stepperGroup: {
    flexDirection: "row",
    gap: s(8),
  },

  stepperButton: {
    width: s(34),
    height: s(34),
    borderRadius: s(8),
    borderWidth: 1,
    borderColor: "#314457",
    backgroundColor: "#102336",
    alignItems: "center",
    justifyContent: "center",
  },

  /* slider */
  sliderTrack: {
    height: vs(5),
    borderRadius: s(8),
    backgroundColor: "#263746",
    position: "relative",
    marginBottom: vs(8),
  },

  sliderFill: {
    height: "100%",
    borderRadius: s(8),
    backgroundColor: "#2D8FFF",
  },

  sliderThumb: {
    position: "absolute",
    top: -vs(6),
    marginLeft: -s(9),
    width: s(18),
    height: s(18),
    borderRadius: s(9),
    backgroundColor: "#AEB7C1",
    borderWidth: 1,
    borderColor: "#C8D0D8",
  },

  rangeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  rangeText: {
    color: "#8F9CAA",
    fontSize: s(11),
  },

  /* applicable */
  applicableCard: {
    backgroundColor: "#0B1C30",
    borderRadius: s(14),
    paddingHorizontal: s(16),
    paddingVertical: vs(8),
  },

  radioRow: {
    minHeight: vs(46),
    flexDirection: "row",
    alignItems: "center",
  },

  radioOuter: {
    width: s(19),
    height: s(19),
    borderRadius: s(10),
    borderWidth: 1.5,
    borderColor: "#798797",
    alignItems: "center",
    justifyContent: "center",
    marginRight: s(12),
  },

  radioOuterActive: {
    borderColor: "#4CA0FF",
  },

  radioInner: {
    width: s(9),
    height: s(9),
    borderRadius: s(5),
    backgroundColor: "#4CA0FF",
  },

  radioText: {
    color: "#E7EBEF",
    fontSize: s(14),
    fontWeight: "500",
  },
});
