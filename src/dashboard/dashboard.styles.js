// dashboard.styles.js
import { StyleSheet } from "react-native";

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8F9F5",
  },

  /* HEADER */
  header: {
    backgroundColor: "#5B6D2B",
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  welcomeText: {
    color: "#EAEEDB",
    fontSize: 14,
  },
  userName: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
  },
  tagline: {
    color: "#EAEEDB",
    marginTop: 4,
    fontSize: 13,
  },

  headerIcons: {
    flexDirection: "row",
    gap: 12,
  },
  iconCircle: {
    width: 36,
    height: 36,
    backgroundColor: "#6F7F3A",
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  iconText: {
    fontSize: 16,
  },
  notificationBadge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: "#E53935",
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },

  /* PROFILE DROPDOWN IN HEADER */
  profileDropdownHeader: {
    position: "absolute",
    top: 70, // below header
    right: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    elevation: 8, // shadow for android
    shadowColor: "#000", // shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    zIndex: 999,
    width: 180,
  },
  profileName: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 12,
  },
  logoutButton: {
    backgroundColor: "#E53935",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  logoutText: {
    color: "#fff",
    fontWeight: "600",
  },

  /* SCAN & SHARE */
  scanButton: {
    margin: 16,
    backgroundColor: "#5B6D2B",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  scanText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  /* STATS */
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  statCard: {
    width: "31%",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
  },
  statCardGreen: {
    borderWidth: 1,
    borderColor: "#A3D65C",
  },
  statCardOrange: {
    borderWidth: 1,
    borderColor: "#FFA726",
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2E2E2E",
  },
  statLabel: {
    fontSize: 12,
    textAlign: "center",
    marginTop: 4,
    color: "#666",
  },

  /* PENDING CONSENTS */
  pendingContainer: {
    margin: 16,
    backgroundColor: "#FFF8F2",
    borderRadius: 16,
    padding: 16,
  },
  pendingHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  pendingTitle: {
    fontWeight: "700",
    fontSize: 15,
  },
  viewAll: {
    color: "#E65100",
    fontSize: 13,
  },

  consentCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  consentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  hospital: {
    fontWeight: "600",
    fontSize: 14,
  },
  pendingBadge: {
    backgroundColor: "#FFE0B2",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  pendingBadgeText: {
    fontSize: 11,
    color: "#E65100",
    fontWeight: "600",
  },
  doctor: {
    fontSize: 13,
    marginTop: 6,
  },
  details: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
  timeLeft: {
    marginTop: 6,
    fontSize: 12,
    color: "#E53935",
  },

  manageButton: {
    backgroundColor: "#5B6D2B",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  manageText: {
    color: "#fff",
    fontWeight: "600",
  },

  /* BOTTOM NAVIGATION */
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    marginTop: 10,
  },
  navItem: {
    fontSize: 12,
    textAlign: "center",
    color: "#444",
    alignItems: "center",
  },
  navText: {
    fontSize: 12,
    textAlign: "center",
    marginTop: 2,
  },
});
