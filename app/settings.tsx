import { FontAwesome5 } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function SettingsScreen() {
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Settings</Text>
          <Text style={styles.headerSubtitle}>
            Customize your wallet experience
          </Text>
        </View>

        {/* Profile Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Profile</Text>

          <View style={styles.sectionCard}>
            <View style={styles.profileHeader}>
              <View
                style={[styles.profileIcon, { backgroundColor: "#dbeafe" }]}
              >
                <FontAwesome5 name="user" size={24} color="#1a73e8" />
              </View>
              <View style={styles.profileInfo}>
                <Text style={styles.profileName}>John Doe</Text>
                <Text style={styles.profileEmail}>john.doe@example.com</Text>
              </View>
              <TouchableOpacity style={styles.editButton}>
                <FontAwesome5 name="chevron-right" size={16} color="#5f6368" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.settingItem}>
              <FontAwesome5 name="edit" size={16} color="#5f6368" />
              <Text style={styles.settingText}>Edit Profile</Text>
              <FontAwesome5
                name="chevron-right"
                size={16}
                color="#5f6368"
                style={styles.chevronRight}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Security Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Security</Text>

          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.settingItem}>
              <View
                style={[styles.settingIcon, { backgroundColor: "#dcfce7" }]}
              >
                <FontAwesome5 name="fingerprint" size={16} color="#34a853" />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>
                  Biometric Authentication
                </Text>
                <Text style={styles.settingSubtitle}>
                  Use fingerprint or face ID
                </Text>
              </View>
              <Switch
                value={biometricEnabled}
                onValueChange={setBiometricEnabled}
                trackColor={{ false: "#d1d5db", true: "#34a853" }}
                thumbColor="#ffffff"
              />
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View
                style={[styles.settingIcon, { backgroundColor: "#dbeafe" }]}
              >
                <FontAwesome5 name="lock" size={16} color="#1a73e8" />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>Change PIN</Text>
                <Text style={styles.settingSubtitle}>
                  Update your wallet PIN
                </Text>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color="#5f6368" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View
                style={[styles.settingIcon, { backgroundColor: "#f3e8ff" }]}
              >
                <FontAwesome5 name="key" size={16} color="#8b5cf6" />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>Backup Wallet</Text>
                <Text style={styles.settingSubtitle}>
                  Export your private keys
                </Text>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color="#5f6368" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View
                style={[styles.settingIcon, { backgroundColor: "#fee2e2" }]}
              >
                <FontAwesome5 name="shield-alt" size={16} color="#ea4335" />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>Two-Factor Auth</Text>
                <Text style={styles.settingSubtitle}>
                  Add extra security layer
                </Text>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color="#5f6368" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Preferences Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>

          <View style={styles.sectionCard}>
            <View style={styles.settingItem}>
              <View
                style={[styles.settingIcon, { backgroundColor: "#dcfce7" }]}
              >
                <FontAwesome5 name="bell" size={16} color="#34a853" />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>Push Notifications</Text>
                <Text style={styles.settingSubtitle}>
                  Get alerts for transactions
                </Text>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: "#d1d5db", true: "#1a73e8" }}
                thumbColor="#ffffff"
              />
            </View>

            <View style={styles.settingItem}>
              <View
                style={[styles.settingIcon, { backgroundColor: "#f3f4f6" }]}
              >
                <FontAwesome5 name="moon" size={16} color="#5f6368" />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>Dark Mode</Text>
                <Text style={styles.settingSubtitle}>Switch to dark theme</Text>
              </View>
              <Switch
                value={darkModeEnabled}
                onValueChange={setDarkModeEnabled}
                trackColor={{ false: "#d1d5db", true: "#5f6368" }}
                thumbColor="#ffffff"
              />
            </View>

            <TouchableOpacity style={styles.settingItem}>
              <View
                style={[styles.settingIcon, { backgroundColor: "#dcfce7" }]}
              >
                <FontAwesome5 name="globe" size={16} color="#34a853" />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>Language</Text>
                <Text style={styles.settingSubtitle}>English (US)</Text>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color="#5f6368" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View
                style={[styles.settingIcon, { backgroundColor: "#fef3c7" }]}
              >
                <FontAwesome5 name="dollar-sign" size={16} color="#f59e0b" />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>Currency</Text>
                <Text style={styles.settingSubtitle}>USD ($)</Text>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color="#5f6368" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Network Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Network</Text>

          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.settingItem}>
              <View
                style={[styles.settingIcon, { backgroundColor: "#dbeafe" }]}
              >
                <FontAwesome5 name="network-wired" size={16} color="#1a73e8" />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>Network Settings</Text>
                <Text style={styles.settingSubtitle}>
                  Configure blockchain networks
                </Text>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color="#5f6368" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View
                style={[styles.settingIcon, { backgroundColor: "#f3e8ff" }]}
              >
                <FontAwesome5 name="gas-pump" size={16} color="#8b5cf6" />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>Gas Settings</Text>
                <Text style={styles.settingSubtitle}>
                  Customize transaction fees
                </Text>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color="#5f6368" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Support Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>

          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.settingItem}>
              <View
                style={[styles.settingIcon, { backgroundColor: "#dbeafe" }]}
              >
                <FontAwesome5
                  name="question-circle"
                  size={16}
                  color="#1a73e8"
                />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>Help Center</Text>
                <Text style={styles.settingSubtitle}>
                  Find answers to common questions
                </Text>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color="#5f6368" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View
                style={[styles.settingIcon, { backgroundColor: "#dcfce7" }]}
              >
                <FontAwesome5 name="envelope" size={16} color="#34a853" />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>Contact Support</Text>
                <Text style={styles.settingSubtitle}>
                  Get help from our team
                </Text>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color="#5f6368" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View
                style={[styles.settingIcon, { backgroundColor: "#f3e8ff" }]}
              >
                <FontAwesome5 name="info-circle" size={16} color="#8b5cf6" />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>About</Text>
                <Text style={styles.settingSubtitle}>
                  App version and legal info
                </Text>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color="#5f6368" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Danger Zone */}
        <View style={styles.section}>
          <Text style={styles.dangerTitle}>Danger Zone</Text>

          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.settingItem}>
              <View
                style={[styles.settingIcon, { backgroundColor: "#fee2e2" }]}
              >
                <FontAwesome5 name="sign-out-alt" size={16} color="#ea4335" />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.dangerText}>Sign Out</Text>
                <Text style={styles.settingSubtitle}>
                  Log out of your account
                </Text>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color="#ea4335" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View
                style={[styles.settingIcon, { backgroundColor: "#fee2e2" }]}
              >
                <FontAwesome5 name="trash" size={16} color="#ea4335" />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.dangerText}>Delete Wallet</Text>
                <Text style={styles.settingSubtitle}>
                  Permanently remove wallet
                </Text>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color="#ea4335" />
            </TouchableOpacity>
          </View>
        </View>

        {/* App Version */}
        <View style={styles.versionSection}>
          <Text style={styles.versionText}>Queue Wallet v1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
  },
  headerSubtitle: {
    color: "#6b7280",
    marginTop: 4,
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 16,
  },
  sectionCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  profileHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  profileIcon: {
    borderRadius: 50,
    padding: 16,
    marginRight: 16,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  profileEmail: {
    color: "#6b7280",
  },
  editButton: {
    backgroundColor: "#f3f4f6",
    borderRadius: 50,
    padding: 8,
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  settingIcon: {
    borderRadius: 50,
    padding: 12,
    marginRight: 16,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  settingSubtitle: {
    color: "#6b7280",
    marginTop: 2,
  },
  settingText: {
    color: "#111827",
    marginLeft: 12,
    fontWeight: "500",
    flex: 1,
  },
  chevronRight: {
    marginLeft: "auto",
  },
  dangerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#dc2626",
    marginBottom: 16,
  },
  dangerText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#dc2626",
  },
  versionSection: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  versionText: {
    textAlign: "center",
    color: "#9ca3af",
    fontSize: 14,
  },
});
