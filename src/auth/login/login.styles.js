import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
    justifyContent: "space-between",
  },

  headerContainer: {
    marginTop: 30,
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  logoImage: {
  width: 80,
  height: 80,
  marginRight: 15,
},
 
  notificationBadge: {
    position: "absolute",
    bottom: -2,
    right: -2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  pulseLine: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#FF3B30",
  },
  brandName: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1A1A1A",
  },
  brandTagline: {
    fontSize: 12,
    color: "#888",
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: "600",
    marginTop: 20,
    color: "#1A1A1A",
  },

  formContainer: {
    marginTop: 30,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 8,
    color: "#555",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 50,
    marginBottom: 10,
  },
  inputErrorBorder: {
    borderColor: "#FF3B30",
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    marginLeft: 8,
    color: "#000",
  },
  errorText: {
    color: "#FF3B30",
    fontSize: 12,
    marginBottom: 8,
  },
  primaryButton: {
    backgroundColor: "#4A6CF7",
    height: 50,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  primaryButtonDisabled: {
    opacity: 0.7,
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 25,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#ccc",
  },
  dividerText: {
    marginHorizontal: 10,
    fontSize: 12,
    color: "#888",
  },

  altLoginContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  outlineButton: {
    flex: 0.48,
    borderWidth: 1,
    borderColor: "#4A6CF7",
    borderRadius: 10,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  outlineButtonText: {
    color: "#4A6CF7",
    fontSize: 14,
    fontWeight: "600",
  },

  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 25,
  },
  signupText: {
    fontSize: 12,
    color: "#555",
  },
  signupLink: {
    fontSize: 12,
    color: "#4A6CF7",
    fontWeight: "600",
  },

  footerContainer: {
    marginTop: 40,
    alignItems: "center",
    paddingBottom: 20,
  },
  poweredBy: {
    fontSize: 10,
    color: "#888",
  },
  companyName: {
    fontSize: 10,
    color: "#1A1A1A",
    fontWeight: "600",
    marginBottom: 5,
  },
  footerLinksRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: width * 0.8,
    marginVertical: 5,
  },
  footerLink: {
    fontSize: 10,
    color: "#4A6CF7",
  },
  copyright: {
    fontSize: 10,
    color: "#888",
    marginTop: 5,
  },

  phoneIconContainer: {
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  phoneIconShape: {
    width: 18,
    height: 18,
    borderRadius: 4,
    backgroundColor: "#4A6CF7",
  },
});
