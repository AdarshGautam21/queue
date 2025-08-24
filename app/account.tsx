import { FontAwesome5 } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function AccountScreen() {
  const router = useRouter();
  const [selectedChain, setSelectedChain] = useState("ethereum");
  const [isBiometricEnabled, setIsBiometricEnabled] = useState(true);
  const [isNotificationsEnabled, setIsNotificationsEnabled] = useState(true);

  const chains = [
    {
      id: "ethereum",
      name: "Ethereum",
      icon: "ethereum",
      color: "#6366f1",
      isActive: true,
    },
    { id: "bsc", name: "BSC", icon: "coins", color: "#f59e0b", isActive: true },
    {
      id: "polygon",
      name: "Polygon",
      icon: "gem",
      color: "#8b5cf6",
      isActive: false,
    },
    {
      id: "arbitrum",
      name: "Arbitrum",
      icon: "bolt",
      color: "#06b6d4",
      isActive: true,
    },
    {
      id: "optimism",
      name: "Optimism",
      icon: "rocket",
      color: "#dc2626",
      isActive: false,
    },
  ];

  const walletAddress = "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6";
  const privateKey = "0x1234567890abcdef..."; // This would be encrypted in real app

  const handleToggleChain = (chainId: string) => {
    const chain = chains.find((c) => c.id === chainId);
    if (chain) {
      setSelectedChain(chainId);
      Alert.alert("Network Changed", `Switched to ${chain.name} network`);
    }
  };

  const handleExportPrivateKey = () => {
    Alert.alert(
      "Export Private Key",
      "This will reveal your private key. Only share with trusted applications.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Export",
          onPress: () => {
            Alert.alert("Private Key", privateKey);
          },
        },
      ]
    );
  };

  const handleDeleteWallet = () => {
    Alert.alert(
      "Delete Wallet",
      "This action cannot be undone. All funds will be lost.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            Alert.alert("Wallet Deleted", "Your wallet has been removed");
            router.push("/");
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <FontAwesome5 name="arrow-left" size={20} color="#1a73e8" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Account Details</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Section */}
        <View style={styles.section}>
          <View style={styles.profileCard}>
            <View style={styles.profileHeader}>
              <View style={styles.profileAvatar}>
                <FontAwesome5 name="user" size={40} color="#ffffff" />
              </View>
              <View style={styles.profileInfo}>
                <Text style={styles.profileName}>John Doe</Text>
                <Text style={styles.profileEmail}>john.doe@example.com</Text>
                <Text style={styles.profileStatus}>Verified Account</Text>
              </View>
              <TouchableOpacity style={styles.editButton}>
                <FontAwesome5 name="edit" size={16} color="#1a73e8" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Wallet Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Wallet Information</Text>
          <View style={styles.walletCard}>
            <View style={styles.walletRow}>
              <Text style={styles.walletLabel}>Wallet Address</Text>
              <View style={styles.walletValueContainer}>
                <Text
                  style={styles.walletValue}
                  numberOfLines={1}
                  ellipsizeMode="middle"
                >
                  {walletAddress}
                </Text>
                <TouchableOpacity style={styles.copyButton}>
                  <FontAwesome5 name="copy" size={16} color="#1a73e8" />
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.walletRow}>
              <Text style={styles.walletLabel}>Wallet Type</Text>
              <Text style={styles.walletValue}>HD Wallet (BIP-44)</Text>
            </View>
            <View style={styles.walletRow}>
              <Text style={styles.walletLabel}>Created</Text>
              <Text style={styles.walletValue}>March 15, 2024</Text>
            </View>
          </View>
        </View>

        {/* Network Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Active Networks</Text>
          <View style={styles.networksCard}>
            {chains.map((chain) => (
              <TouchableOpacity
                key={chain.id}
                style={[
                  styles.networkItem,
                  selectedChain === chain.id && styles.networkItemActive,
                ]}
                onPress={() => handleToggleChain(chain.id)}
              >
                <View style={styles.networkInfo}>
                  <View
                    style={[
                      styles.networkIcon,
                      { backgroundColor: chain.color + "20" },
                    ]}
                  >
                    <FontAwesome5
                      name={chain.icon}
                      size={20}
                      color={chain.color}
                    />
                  </View>
                  <View>
                    <Text style={styles.networkName}>{chain.name}</Text>
                    <Text style={styles.networkStatus}>
                      {chain.isActive ? "Active" : "Inactive"}
                    </Text>
                  </View>
                </View>
                <View style={styles.networkActions}>
                  {chain.isActive && (
                    <View
                      style={[styles.statusDot, { backgroundColor: "#34a853" }]}
                    />
                  )}
                  {selectedChain === chain.id && (
                    <FontAwesome5
                      name="check-circle"
                      size={20}
                      color="#1a73e8"
                    />
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Security Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Security</Text>
          <View style={styles.securityCard}>
            <View style={styles.securityItem}>
              <View style={styles.securityInfo}>
                <View
                  style={[styles.securityIcon, { backgroundColor: "#dcfce7" }]}
                >
                  <FontAwesome5 name="fingerprint" size={16} color="#34a853" />
                </View>
                <View>
                  <Text style={styles.securityTitle}>
                    Biometric Authentication
                  </Text>
                  <Text style={styles.securitySubtitle}>
                    Use fingerprint or face ID
                  </Text>
                </View>
              </View>
              <TouchableOpacity
                style={[
                  styles.toggleButton,
                  isBiometricEnabled && styles.toggleButtonActive,
                ]}
                onPress={() => setIsBiometricEnabled(!isBiometricEnabled)}
              >
                <View
                  style={[
                    styles.toggleThumb,
                    isBiometricEnabled && styles.toggleThumbActive,
                  ]}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.securityItem}>
              <View style={styles.securityInfo}>
                <View
                  style={[styles.securityIcon, { backgroundColor: "#dbeafe" }]}
                >
                  <FontAwesome5 name="lock" size={16} color="#1a73e8" />
                </View>
                <View>
                  <Text style={styles.securityTitle}>Change PIN</Text>
                  <Text style={styles.securitySubtitle}>
                    Update your wallet PIN
                  </Text>
                </View>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color="#5f6368" />
            </View>

            <View style={styles.securityItem}>
              <View style={styles.securityInfo}>
                <View
                  style={[styles.securityIcon, { backgroundColor: "#fef3c7" }]}
                >
                  <FontAwesome5 name="key" size={16} color="#f59e0b" />
                </View>
                <View>
                  <Text style={styles.securityTitle}>Export Private Key</Text>
                  <Text style={styles.securitySubtitle}>
                    Backup your private key
                  </Text>
                </View>
              </View>
              <TouchableOpacity onPress={handleExportPrivateKey}>
                <FontAwesome5 name="chevron-right" size={16} color="#5f6368" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Preferences */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <View style={styles.preferencesCard}>
            <View style={styles.preferenceItem}>
              <View style={styles.preferenceInfo}>
                <View
                  style={[
                    styles.preferenceIcon,
                    { backgroundColor: "#dcfce7" },
                  ]}
                >
                  <FontAwesome5 name="bell" size={16} color="#34a853" />
                </View>
                <View>
                  <Text style={styles.preferenceTitle}>Push Notifications</Text>
                  <Text style={styles.preferenceSubtitle}>
                    Get transaction alerts
                  </Text>
                </View>
              </View>
              <TouchableOpacity
                style={[
                  styles.toggleButton,
                  isNotificationsEnabled && styles.toggleButtonActive,
                ]}
                onPress={() =>
                  setIsNotificationsEnabled(!isNotificationsEnabled)
                }
              >
                <View
                  style={[
                    styles.toggleThumb,
                    isNotificationsEnabled && styles.toggleThumbActive,
                  ]}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.preferenceItem}>
              <View style={styles.preferenceInfo}>
                <View
                  style={[
                    styles.preferenceIcon,
                    { backgroundColor: "#f3e8ff" },
                  ]}
                >
                  <FontAwesome5 name="moon" size={16} color="#8b5cf6" />
                </View>
                <View>
                  <Text style={styles.preferenceTitle}>Dark Mode</Text>
                  <Text style={styles.preferenceSubtitle}>
                    Switch to dark theme
                  </Text>
                </View>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color="#5f6368" />
            </View>
          </View>
        </View>

        {/* Danger Zone */}
        <View style={styles.section}>
          <Text style={styles.dangerTitle}>Danger Zone</Text>
          <View style={styles.dangerCard}>
            <TouchableOpacity
              style={styles.dangerItem}
              onPress={handleDeleteWallet}
            >
              <View style={styles.dangerInfo}>
                <View
                  style={[styles.dangerIcon, { backgroundColor: "#fee2e2" }]}
                >
                  <FontAwesome5 name="trash" size={16} color="#ea4335" />
                </View>
                <View>
                  <Text style={styles.dangerText}>Delete Wallet</Text>
                  <Text style={styles.dangerSubtitle}>
                    Permanently remove wallet
                  </Text>
                </View>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color="#ea4335" />
            </TouchableOpacity>
          </View>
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
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    backgroundColor: "#ffffff",
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  placeholder: {
    width: 36,
  },
  scrollView: {
    flex: 1,
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 16,
  },
  profileCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  profileHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  profileAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#1a73e8",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 20,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 16,
    color: "#6b7280",
    marginBottom: 4,
  },
  profileStatus: {
    fontSize: 14,
    color: "#34a853",
    fontWeight: "500",
  },
  editButton: {
    padding: 12,
    backgroundColor: "#f3f4f6",
    borderRadius: 50,
  },
  walletCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  walletRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  walletLabel: {
    fontSize: 14,
    color: "#6b7280",
  },
  walletValueContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    justifyContent: "flex-end",
  },
  walletValue: {
    fontSize: 14,
    fontWeight: "500",
    color: "#111827",
    marginRight: 12,
    fontFamily: "monospace",
  },
  copyButton: {
    padding: 4,
  },
  networksCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  networkItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  networkItemActive: {
    backgroundColor: "#eff6ff",
    borderLeftWidth: 4,
    borderLeftColor: "#1a73e8",
  },
  networkInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  networkIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  networkName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  networkStatus: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 2,
  },
  networkActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  securityCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  securityItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  securityInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  securityIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  securityTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  securitySubtitle: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 2,
  },
  toggleButton: {
    width: 48,
    height: 24,
    backgroundColor: "#d1d5db",
    borderRadius: 12,
    padding: 2,
  },
  toggleButtonActive: {
    backgroundColor: "#1a73e8",
  },
  toggleThumb: {
    width: 20,
    height: 20,
    backgroundColor: "#ffffff",
    borderRadius: 10,
  },
  toggleThumbActive: {
    transform: [{ translateX: 24 }],
  },
  preferencesCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  preferenceItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  preferenceInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  preferenceIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  preferenceTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  preferenceSubtitle: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 2,
  },
  dangerTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#dc2626",
    marginBottom: 16,
  },
  dangerCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  dangerItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
  },
  dangerInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  dangerIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  dangerText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#dc2626",
  },
  dangerSubtitle: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 2,
  },
});
