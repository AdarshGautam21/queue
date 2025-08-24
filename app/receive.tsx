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

export default function ReceiveScreen() {
  const router = useRouter();
  const [selectedChain, setSelectedChain] = useState("ethereum");
  const [selectedToken, setSelectedToken] = useState("USDC");

  const stablecoins = [
    {
      symbol: "USDC",
      name: "USD Coin",
      chain: "ethereum",
      balance: "1,250.00",
    },
    { symbol: "USDT", name: "Tether", chain: "ethereum", balance: "850.50" },
    { symbol: "DAI", name: "Dai", chain: "ethereum", balance: "500.00" },
    { symbol: "BUSD", name: "Binance USD", chain: "bsc", balance: "2,100.00" },
  ];

  const chains = [
    { id: "ethereum", name: "Ethereum", icon: "ethereum", color: "#6366f1" },
    { id: "bsc", name: "BSC", icon: "coins", color: "#f59e0b" },
    { id: "polygon", name: "Polygon", icon: "gem", color: "#8b5cf6" },
    { id: "arbitrum", name: "Arbitrum", icon: "bolt", color: "#06b6d4" },
  ];

  const walletAddress = "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6";

  const handleCopyAddress = () => {
    Alert.alert("Address Copied", "Wallet address copied to clipboard!");
  };

  const handleShareAddress = () => {
    Alert.alert("Share", "Share wallet address functionality would go here");
  };

  const availableTokens = stablecoins.filter(
    (token) => token.chain === selectedChain
  );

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
        <Text style={styles.headerTitle}>Receive Stablecoins</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Chain Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Network</Text>
          <View style={styles.chainsContainer}>
            {chains.map((chain) => (
              <TouchableOpacity
                key={chain.id}
                style={[
                  styles.chainButton,
                  selectedChain === chain.id && styles.chainButtonActive,
                ]}
                onPress={() => setSelectedChain(chain.id)}
              >
                <View
                  style={[
                    styles.chainIcon,
                    { backgroundColor: chain.color + "20" },
                  ]}
                >
                  <FontAwesome5
                    name={chain.icon}
                    size={20}
                    color={chain.color}
                  />
                </View>
                <Text
                  style={[
                    styles.chainName,
                    selectedChain === chain.id && styles.chainNameActive,
                  ]}
                >
                  {chain.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Token Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Token</Text>
          <View style={styles.tokensContainer}>
            {availableTokens.map((token) => (
              <TouchableOpacity
                key={token.symbol}
                style={[
                  styles.tokenButton,
                  selectedToken === token.symbol && styles.tokenButtonActive,
                ]}
                onPress={() => setSelectedToken(token.symbol)}
              >
                <View style={styles.tokenInfo}>
                  <View style={styles.tokenIcon}>
                    <FontAwesome5
                      name="dollar-sign"
                      size={20}
                      color="#34a853"
                    />
                  </View>
                  <View>
                    <Text style={styles.tokenSymbol}>{token.symbol}</Text>
                    <Text style={styles.tokenName}>{token.name}</Text>
                  </View>
                </View>
                <View style={styles.tokenBalance}>
                  <Text style={styles.balanceAmount}>{token.balance}</Text>
                  <Text style={styles.balanceLabel}>Available</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* QR Code Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>QR Code</Text>
          <View style={styles.qrCard}>
            <View style={styles.qrContainer}>
              <View style={styles.qrCode}>
                <FontAwesome5 name="qrcode" size={120} color="#1a73e8" />
              </View>
              <Text style={styles.qrLabel}>
                Scan to receive {selectedToken}
              </Text>
            </View>
          </View>
        </View>

        {/* Wallet Address */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Wallet Address</Text>
          <View style={styles.addressCard}>
            <Text style={styles.addressLabel}>
              Your {chains.find((c) => c.id === selectedChain)?.name} address
            </Text>
            <View style={styles.addressContainer}>
              <Text
                style={styles.addressText}
                numberOfLines={1}
                ellipsizeMode="middle"
              >
                {walletAddress}
              </Text>
              <TouchableOpacity
                style={styles.copyButton}
                onPress={handleCopyAddress}
              >
                <FontAwesome5 name="copy" size={16} color="#1a73e8" />
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              style={styles.shareButton}
              onPress={handleShareAddress}
            >
              <FontAwesome5 name="share" size={16} color="#ffffff" />
              <Text style={styles.shareButtonText}>Share Address</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Network Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Network Information</Text>
          <View style={styles.networkCard}>
            <View style={styles.networkRow}>
              <Text style={styles.networkLabel}>Network</Text>
              <Text style={styles.networkValue}>
                {chains.find((c) => c.id === selectedChain)?.name}
              </Text>
            </View>
            <View style={styles.networkRow}>
              <Text style={styles.networkLabel}>Token Standard</Text>
              <Text style={styles.networkValue}>ERC-20</Text>
            </View>
            <View style={styles.networkRow}>
              <Text style={styles.networkLabel}>Block Time</Text>
              <Text style={styles.networkValue}>~12 seconds</Text>
            </View>
            <View style={styles.networkRow}>
              <Text style={styles.networkLabel}>Gas Fee</Text>
              <Text style={styles.networkValue}>Low</Text>
            </View>
          </View>
        </View>

        {/* Important Notes */}
        <View style={styles.section}>
          <View style={styles.notesCard}>
            <View style={styles.notesHeader}>
              <FontAwesome5 name="info-circle" size={20} color="#1a73e8" />
              <Text style={styles.notesTitle}>Important Notes</Text>
            </View>
            <View style={styles.notesList}>
              <Text style={styles.noteItem}>
                • Only send {selectedToken} on{" "}
                {chains.find((c) => c.id === selectedChain)?.name} network
              </Text>
              <Text style={styles.noteItem}>
                • Sending to wrong network may result in permanent loss
              </Text>
              <Text style={styles.noteItem}>
                • Minimum deposit: 1 {selectedToken}
              </Text>
              <Text style={styles.noteItem}>
                • Deposits are credited after 12 confirmations
              </Text>
            </View>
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
  chainsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  chainButton: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#e5e7eb",
    minWidth: 80,
  },
  chainButtonActive: {
    borderColor: "#1a73e8",
    backgroundColor: "#eff6ff",
  },
  chainIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  chainName: {
    fontSize: 12,
    fontWeight: "500",
    color: "#6b7280",
  },
  chainNameActive: {
    color: "#1a73e8",
    fontWeight: "600",
  },
  tokensContainer: {
    gap: 12,
  },
  tokenButton: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 2,
    borderColor: "#e5e7eb",
  },
  tokenButtonActive: {
    borderColor: "#1a73e8",
    backgroundColor: "#eff6ff",
  },
  tokenInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  tokenIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#dcfce7",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  tokenSymbol: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  tokenName: {
    fontSize: 14,
    color: "#6b7280",
  },
  tokenBalance: {
    alignItems: "flex-end",
  },
  balanceAmount: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  balanceLabel: {
    fontSize: 12,
    color: "#6b7280",
  },
  qrCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  qrContainer: {
    alignItems: "center",
  },
  qrCode: {
    width: 160,
    height: 160,
    backgroundColor: "#f8fafc",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  qrLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: "#6b7280",
    textAlign: "center",
  },
  addressCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  addressLabel: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 12,
  },
  addressContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9fafb",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  addressText: {
    flex: 1,
    fontSize: 16,
    fontFamily: "monospace",
    color: "#111827",
  },
  copyButton: {
    padding: 8,
    marginLeft: 12,
  },
  shareButton: {
    backgroundColor: "#1a73e8",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  shareButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
  networkCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  networkRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  networkLabel: {
    fontSize: 14,
    color: "#6b7280",
  },
  networkValue: {
    fontSize: 14,
    fontWeight: "500",
    color: "#111827",
  },
  notesCard: {
    backgroundColor: "#eff6ff",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#bfdbfe",
  },
  notesHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  notesTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a73e8",
    marginLeft: 12,
  },
  notesList: {
    gap: 8,
  },
  noteItem: {
    fontSize: 14,
    color: "#374151",
    lineHeight: 20,
  },
});
