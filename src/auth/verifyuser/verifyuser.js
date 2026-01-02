// VerifyUser.js
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from "react-native";
import styles from "./verifyuser.styles";
import { verifyOtpApi } from "../../services/authService";

export default function VerifyUser({ navigation, route }) {
  const { mobileNumber } = route?.params || "";
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerifyOtp = async () => {
    if (otp.length !== 6) {
      Alert.alert("Invalid OTP", "Please enter a valid 6-digit OTP.");
      return;
    }

    try {
      setLoading(true);

      // ✅ Call OTP verify API
      const response = await verifyOtpApi(mobileNumber, otp);

      // ✅ Assuming API returns user object
      const user = response?.data?.users || [];

      if (user && !user) {
        Alert.alert("Error", "Failed to fetch user data.");
        return;
      }

      // ✅ Navigate to Dashboard with user object
      navigation.reset({
        index: 0,
        routes: [
          {
            name: "Dashboard",
            params: { user }, // Pass the full user object
          },
        ],
      });
    } catch (error) {
      console.error(error);
      Alert.alert("OTP Verification Failed", "Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.heading}>Enter OTP</Text>
        <Text style={styles.subText}>
          We sent a 6-digit OTP to {mobileNumber}
        </Text>

        <TextInput
          style={styles.otpInput}
          keyboardType="number-pad"
          maxLength={6}
          value={otp}
          onChangeText={setOtp}
          placeholder="Enter OTP"
        />

        <TouchableOpacity
          style={styles.verifyButton}
          onPress={handleVerifyOtp}
          disabled={loading}
        >
          <Text style={styles.verifyButtonText}>
            {loading ? "Verifying..." : "Verify OTP"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
