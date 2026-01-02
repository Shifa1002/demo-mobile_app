// OTP.js
import React, { useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
  Alert,
} from "react-native";
import styles from "./otp.styles";

import { verifyOtp, verifyUser } from "../../services/authService";

export default function OTPScreen({ route, navigation }) {
  const { mobile, txnId } = route.params;

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);

  const inputs = useRef([]);

  /* -------------------- OTP INPUT -------------------- */
  const handleChange = (text, index) => {
    if (!/^[0-9]?$/.test(text)) return;

    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 5) {
      inputs.current[index + 1]?.focus();
    }

    if (!text && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  /* -------------------- VERIFY OTP -------------------- */
const handleVerifyOtp = async () => {
  if (loading) return;

  const otpValue = otp.join("");

  if (otpValue.length !== 6) {
    Alert.alert("Invalid OTP", "Please enter the 6-digit OTP.");
    return;
  }

  setLoading(true);

  try {
    /* 1️⃣ OTP VERIFIED*/
    const otpResponse = await verifyOtp(txnId, otpValue);

    console.log("OTP Verify Response:", otpResponse);
    console.log("0th ABHA:", otpResponse?.users?.[0]?.abhaAddress);

    if (otpResponse?.authResult !== "success") {
      Alert.alert(
        "Verification Failed",
        otpResponse?.message || "OTP verification failed"
      );
      return;
    }

    if (!otpResponse?.users || otpResponse.users.length === 0) {
      Alert.alert("Error", "No ABHA address found for this user");
      return;
    }

    /*2️⃣ PICK ONLY 0th USER */
    const primaryUser = otpResponse.users[0];
    const abhaAddress = primaryUser.abhaAddress;

    /* 3️⃣ USER VERIFIED*/
    const userVerifyResponse = await verifyUser(
  otpResponse.txnId,
  abhaAddress
);

console.log("User Verify Response:", userVerifyResponse);

// ❌ USER NOT VERIFIED
if (userVerifyResponse?.message !== "User verified successfully") {
  Alert.alert(
    "Access Denied",
    "User is not verified. Please login with a verified ABHA address."
  );

  navigation.reset({
    index: 0,
    routes: [{ name: "Login" }],
  });
  return;
}


    /* ============================
       ✅ ALL SUCCESS → DASHBOARD
    ============================ */
    navigation.reset({
      index: 0,
      routes: [{ name: "Dashboard" }],
    });

  } catch (error) {
    console.error("OTP Flow Error:", error);
    Alert.alert("Error", "Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
};


  /* -------------------- UI -------------------- */
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Verify OTP</Text>

        <Text style={styles.subtitle}>
          Enter the 6-digit OTP sent to{" "}
          <Text style={styles.mobileText}>{mobile}</Text>
        </Text>

        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputs.current[index] = ref)}
              style={styles.otpInput}
              keyboardType="number-pad"
              maxLength={1}
              value={digit}
              onChangeText={(text) => handleChange(text, index)}
              autoFocus={index === 0}
            />
          ))}
        </View>

        <TouchableOpacity
          style={[
            styles.verifyButton,
            loading && styles.verifyButtonDisabled,
          ]}
          onPress={handleVerifyOtp}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.verifyText}>Verify OTP</Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
