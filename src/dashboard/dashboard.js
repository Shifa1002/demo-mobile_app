// dashboard.js
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Pressable,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import styles from "./dashboard.styles";

export default function DashboardScreen({ navigation, route }) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const user = route?.params?.user;
  const userName = user?.fullName || "User";
  const firstName = userName.split(" ")[0];

  const handleLogout = () => {
    setShowProfileMenu(false);
    navigation.reset({
      index: 0,
      routes: [{ name: "Login" }],
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeText}>Welcome back,</Text>
            <Text style={styles.userName}>{firstName}</Text>
            <Text style={styles.tagline}>
              Your Health, Secured & Accessible
            </Text>
          </View>

          <View style={styles.headerIcons}>
            {/* Search */}
            <Pressable style={styles.iconCircle}>
              <Ionicons name="search" size={18} color="#fff" />
            </Pressable>

            {/* Profile */}
            <Pressable
              style={styles.iconCircle}
              onPress={() => setShowProfileMenu(!showProfileMenu)}
            >
              <Ionicons name="person-circle" size={20} color="#fff" />
            </Pressable>
          </View>
        </View>

        {/* PROFILE DROPDOWN */}
        {showProfileMenu && (
          <View style={styles.profileDropdownHeader}>
            <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 12 }}>
              <Ionicons name="person" size={18} color="#444" />
              <Text style={[styles.profileName, { marginLeft: 8 }]}>
                {userName}
              </Text>
            </View>

            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
              <Ionicons name="log-out-outline" size={18} color="#fff" />
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* SCAN & SHARE */}
        <TouchableOpacity style={styles.scanButton}>
          <Ionicons name="qr-code-outline" size={18} color="#fff" />
          <Text style={styles.scanText}>Scan & Share</Text>
        </TouchableOpacity>

        {/* STATS */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Ionicons name="document-text" size={25} color="#444" />
            <Text style={styles.statNumber}>15</Text>
            <Text style={styles.statLabel}>Health Records</Text>
          </View>
          <View style={[styles.statCard, styles.statCardGreen]}>
            <Ionicons name="business" size={25} color="#444" />
            <Text style={styles.statNumber}>3</Text>
            <Text style={styles.statLabel}>Linked Facilities</Text>
          </View>
          <View style={[styles.statCard, styles.statCardOrange]}>
            <Ionicons name="shield" size={25} color="#444" />
            <Text style={styles.statNumber}>4</Text>
            <Text style={styles.statLabel}>Pending Consents</Text>
          </View>
        </View>

        {/* PENDING CONSENTS */}
        <View style={styles.pendingContainer}>
          <View style={styles.pendingHeader}>
            <Text style={styles.pendingTitle}>Pending Consent Requests</Text>
            <Text style={styles.viewAll}>View All ›</Text>
          </View>

          <View style={styles.consentCard}>
            <View style={styles.consentHeader}>
              <Text style={styles.hospital}>Fortis Hospital, Mumbai</Text>
              <View style={styles.pendingBadge}>
                <Text style={styles.pendingBadgeText}>Pending</Text>
              </View>
            </View>
            <Text style={styles.doctor}>Dr. Rajesh Kumar</Text>
            <Text style={styles.details}>
              View Lab Reports & Prescriptions
            </Text>
            <Text style={styles.timeLeft}>
              <Ionicons name="time-outline" size={12} /> 2 days left
            </Text>
          </View>

          <View style={styles.consentCard}>
            <View style={styles.consentHeader}>
              <Text style={styles.hospital}>Max Healthcare, Delhi</Text>
              <View style={styles.pendingBadge}>
                <Text style={styles.pendingBadgeText}>Pending</Text>
              </View>
            </View>
            <Text style={styles.doctor}>Dr. Priya Sharma</Text>
            <Text style={styles.details}>
              Access Complete Medical History
            </Text>
            <Text style={styles.timeLeft}>
              <Ionicons name="time-outline" size={12} /> 5 days left
            </Text>
          </View>

          <TouchableOpacity style={styles.manageButton}>
            <Text style={styles.manageText}>
              Manage All Consent Requests
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* BOTTOM NAV */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="home-outline" size={22} />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="shield-checkmark-outline" size={22} />
          <Text style={styles.navText}>Consents</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="folder-outline" size={22} />
          <Text style={styles.navText}>Health Locker</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="person-outline" size={22} />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
