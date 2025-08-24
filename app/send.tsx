import { FontAwesome5 } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function SendScreen() {
  const router = useRouter();
  const [selectedChain, setSelectedChain] = useState("ethereum");
  const [selectedToken, setSelectedToken] = useState("USDC");
  const [recipientAddress, setRecipientAddress] = useState("");
  const [amount, setAmount] = useState("");
  const [gasFee] = useState("0.001");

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

  const handleSend = () => {
    if (!recipientAddress || !amount) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    Alert.alert(
      "Confirm Transaction",
      `Send ${amount} ${selectedToken} to ${recipientAddress.slice(
        0,
        10
      )}...${recipientAddress.slice(-8)}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Send",
          onPress: () => {
            Alert.alert("Success", "Transaction sent successfully!");
            router.back();
          },
        },
      ]
    );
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
        <Text style={styles.headerTitle}>Send Stablecoins</Text>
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

        {/* Recipient Address */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recipient Address</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.addressInput}
              placeholder="Enter wallet address (0x...)"
              value={recipientAddress}
              onChangeText={setRecipientAddress}
              placeholderTextColor="#9ca3af"
            />
            <TouchableOpacity style={styles.scanButton}>
              <FontAwesome5 name="qrcode" size={20} color="#1a73e8" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Amount */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Amount</Text>
          <View style={styles.amountContainer}>
            <TextInput
              style={styles.amountInput}
              placeholder="0.00"
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
              placeholderTextColor="#9ca3af"
            />
            <Text style={styles.amountCurrency}>{selectedToken}</Text>
          </View>
          <TouchableOpacity style={styles.maxButton}>
            <Text style={styles.maxButtonText}>MAX</Text>
          </TouchableOpacity>
        </View>

        {/* Transaction Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Transaction Details</Text>
          <View style={styles.detailsCard}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Network</Text>
              <Text style={styles.detailValue}>
                {chains.find((c) => c.id === selectedChain)?.name}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Token</Text>
              <Text style={styles.detailValue}>{selectedToken}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Gas Fee</Text>
              <Text style={styles.detailValue}>{gasFee} ETH</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Total</Text>
              <Text style={styles.detailValueTotal}>
                {amount || "0.00"} {selectedToken}
              </Text>
            </View>
          </View>
        </View>

        {/* Send Button */}
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <LinearGradient
            colors={["#1a73e8", "#4285f4"]}
            style={styles.sendButtonGradient}
          >
            <Text style={styles.sendButtonText}>Send {selectedToken}</Text>
          </LinearGradient>
        </TouchableOpacity>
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
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingHorizontal: 20,
  },
  addressInput: {
    flex: 1,
    paddingVertical: 20,
    fontSize: 16,
    color: "#111827",
  },
  scanButton: {
    padding: 8,
  },
  amountContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  amountInput: {
    flex: 1,
    fontSize: 24,
    fontWeight: "600",
    color: "#111827",
  },
  amountCurrency: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1a73e8",
    marginLeft: 12,
  },
  maxButton: {
    alignSelf: "flex-end",
    marginTop: 8,
  },
  maxButtonText: {
    color: "#1a73e8",
    fontWeight: "600",
    fontSize: 14,
  },
  detailsCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  detailLabel: {
    fontSize: 14,
    color: "#6b7280",
  },
  detailValue: {
    fontSize: 14,
    fontWeight: "500",
    color: "#111827",
  },
  detailValueTotal: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a73e8",
  },
  sendButton: {
    marginTop: 20,
    marginBottom: 40,
  },
  sendButtonGradient: {
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  sendButtonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "600",
  },
});
