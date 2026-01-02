import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Image,
} from "react-native";
import styles from "./login.styles";

// API service
import { requestOtp } from "../../services/authService";

// Phone Icon Component
const PhoneIcon = () => (
  <View style={styles.phoneIconContainer}>
    <View style={styles.phoneIconShape} />
  </View>
);

// Logo Component with uploaded image
import LogoImage from "../../../assets/images/logo.png";
const LogoComponent = () => (
  <Image
    source={LogoImage}
    style={styles.logoImage}
    resizeMode="contain"
  />
);

/* -------------------- LOGIN SCREEN -------------------- */
export default function LoginScreen({ navigation }) {
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // -------------------- VALIDATION --------------------
  const validateMobile = () => {
    if (!mobile.trim()) {
      setError("Mobile number is required");
      return false;
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(mobile)) {
      setError("Enter a valid 10-digit mobile number");
      return false;
    }

    setError("");
    return true;
  };

  // -------------------- SEND OTP --------------------
  const handleSendOtp = async () => {
    if (!validateMobile()) return;

    setLoading(true);
    setError("");

    try {
      const response = await requestOtp(mobile);
      if (response?.txnId) {
        navigation.navigate("OTP", {
          mobile,
          txnId: response.txnId,
        });
      } else {
        setError(response?.message || "Unable to send OTP. Please try again.");
      }
    } catch (err) {
      console.error("Send OTP Error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* HEADER */}
          <View style={styles.headerContainer}>
            <View style={styles.logoRow}>
              <LogoComponent />
              <View>
                <Text style={styles.brandName}>Aayuvi</Text>
                <Text style={styles.brandTagline}>
                  Personal Health Records
                </Text>
              </View>
            </View>
            <Text style={styles.welcomeText}>Welcome to Aayuvi</Text>
          </View>

          {/* FORM */}
          <View style={styles.formContainer}>
            <Text style={styles.inputLabel}>Sign in with Mobile Number</Text>
            <View
              style={[
                styles.inputWrapper,
                error && styles.inputErrorBorder,
              ]}
            >
              <PhoneIcon />
              <TextInput
                style={styles.textInput}
                placeholder="Enter your mobile number"
                placeholderTextColor="#A0A0A0"
                keyboardType="number-pad"
                maxLength={10}
                value={mobile}
                editable={!loading}
                onChangeText={(text) => {
                  setMobile(text.replace(/[^0-9]/g, ""));
                  if (error) setError("");
                }}
              />
            </View>
            {error && <Text style={styles.errorText}>{error}</Text>}

            <TouchableOpacity
              style={[
                styles.primaryButton,
                loading && styles.primaryButtonDisabled,
              ]}
              onPress={handleSendOtp}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <Text style={styles.primaryButtonText}>Send OTP</Text>
              )}
            </TouchableOpacity>
          </View>

          {/* DIVIDER */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or sign in with</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* ALT LOGIN */}
          <View style={styles.altLoginContainer}>
            <TouchableOpacity style={styles.outlineButton}>
              <Text style={styles.outlineButtonText}>ABHA Number</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.outlineButton}>
              <Text style={styles.outlineButtonText}>ABHA Address</Text>
            </TouchableOpacity>
          </View>

          {/* SIGN UP */}
          <View style={styles.signupContainer}>
            <Text style={styles.signupText}>
              Don&apos;t have an account?{" "}
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
              <Text style={styles.signupLink}>Sign up</Text>
            </TouchableOpacity>
          </View>

          {/* FOOTER */}
          <View style={styles.footerContainer}>
            <Text style={styles.poweredBy}>Powered by</Text>
            <Text style={styles.companyName}>
              Anukriti Complytech Pvt Ltd.
            </Text>
            <View style={styles.footerLinksRow}>
              <Text style={styles.footerLink}>About Us</Text>
              <Text style={styles.footerLink}>Privacy Policy</Text>
              <Text style={styles.footerLink}>Contact Us</Text>
            </View>
            <Text style={styles.footerLink}>Terms of Service</Text>
            <Text style={styles.copyright}>© 2025. All rights reserved</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
