import React, { useRef } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Share,
  Alert,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { s, vs } from "react-native-size-matters";
import Ionicons from "@expo/vector-icons/Ionicons";
import Feather from "@expo/vector-icons/Feather";
import QRCode from "react-native-qrcode-svg";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const QRCodeScreen = ({ navigation }) => {
  const qrRef = useRef(null);

  const networkName = "HotspotX_5G";
  const password = "X12345678";

  // Standard Wi-Fi QR format
  const wifiQRValue = `WIFI:T:WPA;S:${networkName};P:${password};;`;

  const shareQRCode = async () => {
    try {
      await Share.share({
        message:
          `Connect to my hotspot:\n\n` +
          `Network Name: ${networkName}\n` +
          `Password: ${password}\n\n` +
          `Scan the QR code to connect to ${networkName}.`,
      });
    } catch (error) {
      Alert.alert("Error", "Unable to share the QR code.");
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation?.goBack?.()}
        >
          <Ionicons name="arrow-back" size={s(24)} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>QR Code</Text>

        <TouchableOpacity style={styles.headerButton} onPress={shareQRCode}>
          <Feather name="share-2" size={s(21)} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* QR Code Card */}
        <View style={styles.qrCard}>
          <Text style={styles.instructionText}>
            Scan this QR code to connect{"\n"}
            to HotspotX
          </Text>

          <View style={styles.qrWrapper}>
            <QRCode
              value={wifiQRValue}
              size={s(215)}
              color="#101820"
              backgroundColor="#FFFFFF"
              quietZone={s(7)}
              logoBackgroundColor="#FFFFFF"
              logoMargin={0}
              logoSize={s(55)}
              logoBorderRadius={s(30)}
            />

            {/* Center Wi-Fi Logo */}
            <View style={styles.qrCenterLogo}>
              <MaterialCommunityIcons
                name="wifi"
                size={s(29)}
                color="#FFFFFF"
              />
            </View>
          </View>
        </View>

        {/* Network Details */}
        <View style={styles.detailsCard}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Network Name</Text>

            <Text style={styles.detailValue}>{networkName}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Password</Text>

            <Text style={styles.detailValue}>{password}</Text>
          </View>
        </View>

        {/* Share Button */}
        <TouchableOpacity
          style={styles.shareButton}
          onPress={shareQRCode}
          activeOpacity={0.85}
        >
          <Feather name="share-2" size={s(19)} color="#FFFFFF" />
          <Text style={styles.shareButtonText}>Share QR Code</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default QRCodeScreen;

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

  headerButton: {
    width: s(36),
    height: s(36),
    alignItems: "center",
    justifyContent: "center",
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: s(19),
    fontWeight: "700",
  },

  scrollContent: {
    paddingHorizontal: s(16),
    paddingTop: vs(7),
    paddingBottom: vs(24),
  },

  /* QR CODE CARD */
  qrCard: {
    backgroundColor: "#0B1C30",
    borderRadius: s(14),
    minHeight: vs(325),
    alignItems: "center",
    paddingTop: vs(21),
    paddingBottom: vs(18),
  },

  instructionText: {
    color: "#E3E8ED",
    textAlign: "center",
    fontSize: s(14),
    lineHeight: vs(23),
    fontWeight: "500",
    marginBottom: vs(20),
  },

  qrWrapper: {
    width: s(225),
    height: s(225),
    backgroundColor: "#FFFFFF",
    borderRadius: s(9),
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  qrCenterLogo: {
    position: "absolute",
    width: s(52),
    height: s(52),
    borderRadius: s(26),
    backgroundColor: "#216FE5",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: s(4),
    borderColor: "#FFFFFF",
  },

  /* DETAILS */
  detailsCard: {
    backgroundColor: "#0B1C30",
    borderRadius: s(14),
    marginTop: vs(15),
    paddingHorizontal: s(17),
    paddingVertical: vs(11),
  },

  detailRow: {
    minHeight: vs(42),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  detailLabel: {
    color: "#AAB5C0",
    fontSize: s(13),
  },

  detailValue: {
    color: "#F3F5F7",
    fontSize: s(14),
    fontWeight: "500",
  },

  /* SHARE BUTTON */
  shareButton: {
    height: vs(48),
    marginTop: vs(19),
    borderRadius: s(10),
    backgroundColor: "#156CFF",
    flexDirection: "row",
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

  shareButtonText: {
    color: "#FFFFFF",
    fontSize: s(16),
    fontWeight: "700",
    marginLeft: s(8),
  },
});
