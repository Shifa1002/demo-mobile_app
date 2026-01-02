// verifyuser.styles.js
import { StyleSheet } from "react-native";

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    color: "#111",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
  },
  list: {
    paddingBottom: 20,
  },
  userCard: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    backgroundColor: "#f9fafb",
  },
  userCardSelected: {
    borderColor: "#2563eb",
    backgroundColor: "#eff6ff",
  },
  name: {
    fontSize: 16,
    fontWeight: "500",
    color: "#111",
    marginBottom: 4,
  },
  detail: {
    fontSize: 13,
    color: "#555",
  },
  verifyButton: {
    backgroundColor: "#2563eb",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  verifyButtonDisabled: {
    opacity: 0.7,
  },
  verifyText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
});
