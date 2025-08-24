import { FontAwesome5 } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function RampScreen() {
  const [rampType, setRampType] = useState("on"); // 'on' or 'off'
  const [amount, setAmount] = useState("100");
  const [paymentMethod, setPaymentMethod] = useState("card");

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>On/Off Ramp</Text>
          <Text style={styles.headerSubtitle}>
            Convert crypto to fiat and vice versa
          </Text>
        </View>

        {/* Ramp Type Selector */}
        <View style={styles.rampTypeContainer}>
          <View style={styles.rampTypeCard}>
            <View style={styles.rampTypeRow}>
              <TouchableOpacity
                onPress={() => setRampType("on")}
                style={[
                  styles.rampTypeButton,
                  rampType === "on" && styles.rampTypeButtonActive,
                ]}
              >
                <Text
                  style={[
                    styles.rampTypeButtonText,
                    rampType === "on" && styles.rampTypeButtonTextActive,
                  ]}
                >
                  On Ramp (Fiat → Crypto)
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setRampType("off")}
                style={[
                  styles.rampTypeButton,
                  rampType === "off" && styles.rampTypeButtonActive,
                ]}
              >
                <Text
                  style={[
                    styles.rampTypeButtonText,
                    rampType === "off" && styles.rampTypeButtonTextActive,
                  ]}
                >
                  Off Ramp (Crypto → Fiat)
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Main Ramp Card */}
        <View style={styles.rampContainer}>
          <View style={styles.rampCard}>
            {/* Amount Input */}
            <View style={styles.amountSection}>
              <Text style={styles.amountLabel}>
                {rampType === "on" ? "Fiat Amount (USD)" : "Crypto Amount"}
              </Text>
              <View style={styles.amountInput}>
                <TextInput
                  value={amount}
                  onChangeText={setAmount}
                  style={styles.amountTextInput}
                  placeholder="0.00"
                  keyboardType="numeric"
                />
                <Text style={styles.amountCurrency}>
                  {rampType === "on"
                    ? "USD (Fiat Currency)"
                    : "BTC (Cryptocurrency)"}
                </Text>
              </View>
            </View>

            {/* Conversion Preview */}
            <View style={styles.conversionPreview}>
              <View style={styles.conversionRow}>
                <Text style={styles.conversionLabel}>You&apos;ll receive</Text>
                <Text style={styles.conversionAmount}>
                  {rampType === "on"
                    ? "0.0024 BTC (Crypto)"
                    : "$4,200.00 (Fiat)"}
                </Text>
              </View>
              <Text style={styles.conversionRate}>
                Rate: 1 BTC = $41,250.00
              </Text>
            </View>

            {/* Payment Method Selection */}
            <View style={styles.paymentSection}>
              <Text style={styles.paymentLabel}>Payment Method</Text>

              <TouchableOpacity
                onPress={() => setPaymentMethod("card")}
                style={[
                  styles.paymentOption,
                  paymentMethod === "card" && styles.paymentOptionActive,
                ]}
              >
                <View style={styles.paymentOptionContent}>
                  <View
                    style={[styles.paymentIcon, { backgroundColor: "#dbeafe" }]}
                  >
                    <FontAwesome5
                      name="credit-card"
                      size={20}
                      color="#1a73e8"
                    />
                  </View>
                  <View style={styles.paymentText}>
                    <Text style={styles.paymentTitle}>Credit/Debit Card</Text>
                    <Text style={styles.paymentSubtitle}>
                      Instant purchase, 2.5% fee
                    </Text>
                  </View>
                </View>
                <FontAwesome5
                  name={paymentMethod === "card" ? "check-circle" : "circle"}
                  size={20}
                  color={paymentMethod === "card" ? "#1a73e8" : "#d1d5db"}
                />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setPaymentMethod("bank")}
                style={[
                  styles.paymentOption,
                  paymentMethod === "bank" && styles.paymentOptionActive,
                ]}
              >
                <View style={styles.paymentOptionContent}>
                  <View
                    style={[styles.paymentIcon, { backgroundColor: "#dcfce7" }]}
                  >
                    <FontAwesome5 name="university" size={20} color="#34a853" />
                  </View>
                  <View style={styles.paymentText}>
                    <Text style={styles.paymentTitle}>Bank Transfer</Text>
                    <Text style={styles.paymentSubtitle}>
                      1-3 business days, 0.5% fee
                    </Text>
                  </View>
                </View>
                <FontAwesome5
                  name={paymentMethod === "bank" ? "check-circle" : "circle"}
                  size={20}
                  color={paymentMethod === "bank" ? "#1a73e8" : "#d1d5db"}
                />
              </TouchableOpacity>
            </View>

            {/* Action Button */}
            <TouchableOpacity style={styles.actionButton}>
              <LinearGradient
                colors={["#1a73e8", "#4285f4"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.actionButtonGradient}
              >
                <Text style={styles.actionButtonText}>
                  {rampType === "on"
                    ? "Convert Fiat to Crypto"
                    : "Convert Crypto to Fiat"}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Amounts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Amounts</Text>

          <View style={styles.quickAmountsContainer}>
            {["50", "100", "250", "500", "1000", "Custom"].map(
              (quickAmount) => (
                <TouchableOpacity
                  key={quickAmount}
                  onPress={() =>
                    quickAmount !== "Custom" && setAmount(quickAmount)
                  }
                  style={styles.quickAmountButton}
                >
                  <Text style={styles.quickAmountText}>
                    {quickAmount === "Custom" ? "Custom" : `$${quickAmount}`}
                  </Text>
                </TouchableOpacity>
              )
            )}
          </View>
        </View>

        {/* Supported Assets */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Supported Assets</Text>

          <View style={styles.assetsCard}>
            <View style={styles.assetItem}>
              <View style={styles.assetInfo}>
                <View
                  style={[styles.assetIcon, { backgroundColor: "#fef3c7" }]}
                >
                  <FontAwesome5 name="bitcoin" size={20} color="#f7931a" />
                </View>
                <View>
                  <Text style={styles.assetName}>Bitcoin (BTC)</Text>
                  <Text style={styles.assetDescription}>
                    Most popular crypto
                  </Text>
                </View>
              </View>
              <Text style={styles.assetStatus}>Available</Text>
            </View>

            <View style={styles.assetItem}>
              <View style={styles.assetInfo}>
                <View
                  style={[styles.assetIcon, { backgroundColor: "#e0e7ff" }]}
                >
                  <FontAwesome5 name="ethereum" size={20} color="#6366f1" />
                </View>
                <View>
                  <Text style={styles.assetName}>Ethereum (ETH)</Text>
                  <Text style={styles.assetDescription}>
                    Smart contract platform
                  </Text>
                </View>
              </View>
              <Text style={styles.assetStatus}>Available</Text>
            </View>

            <View style={styles.assetItem}>
              <View style={styles.assetInfo}>
                <View
                  style={[styles.assetIcon, { backgroundColor: "#dcfce7" }]}
                >
                  <FontAwesome5 name="dollar-sign" size={20} color="#34a853" />
                </View>
                <View>
                  <Text style={styles.assetName}>USDC</Text>
                  <Text style={styles.assetDescription}>Stablecoin</Text>
                </View>
              </View>
              <Text style={styles.assetStatus}>Available</Text>
            </View>
          </View>
        </View>

        {/* Fees & Limits */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Fees & Limits</Text>

          <View style={styles.feesCard}>
            <View style={styles.feeRow}>
              <Text style={styles.feeLabel}>Minimum Purchase</Text>
              <Text style={styles.feeValue}>$10.00</Text>
            </View>

            <View style={styles.feeRow}>
              <Text style={styles.feeLabel}>Maximum Purchase</Text>
              <Text style={styles.feeValue}>$10,000.00</Text>
            </View>

            <View style={styles.feeRow}>
              <Text style={styles.feeLabel}>Processing Time</Text>
              <Text style={styles.feeValue}>Instant - 3 days</Text>
            </View>
          </View>
        </View>

        {/* Security Notice */}
        <View style={styles.section}>
          <View style={styles.securityCard}>
            <View style={styles.securityContent}>
              <View
                style={[styles.securityIcon, { backgroundColor: "#dbeafe" }]}
              >
                <FontAwesome5 name="shield-alt" size={20} color="#1a73e8" />
              </View>
              <View style={styles.securityText}>
                <Text style={styles.securityTitle}>Secure & Regulated</Text>
                <Text style={styles.securityDescription}>
                  All transactions are protected by bank-level security and
                  comply with financial regulations.
                </Text>
              </View>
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
  rampTypeContainer: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  rampTypeCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  rampTypeRow: {
    flexDirection: "row",
  },
  rampTypeButton: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  rampTypeButtonActive: {
    backgroundColor: "#2563eb",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  rampTypeButtonText: {
    textAlign: "center",
    fontWeight: "600",
    color: "#6b7280",
  },
  rampTypeButtonTextActive: {
    color: "#ffffff",
  },
  rampContainer: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  rampCard: {
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  amountSection: {
    marginBottom: 24,
  },
  amountLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
    marginBottom: 12,
  },
  amountInput: {
    backgroundColor: "#f9fafb",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  amountTextInput: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#111827",
    textAlign: "center",
    marginBottom: 12,
  },
  amountCurrency: {
    fontSize: 14,
    color: "#6b7280",
    textAlign: "center",
  },
  conversionPreview: {
    backgroundColor: "#dbeafe",
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#bfdbfe",
  },
  conversionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  conversionLabel: {
    color: "#374151",
    fontWeight: "500",
  },
  conversionAmount: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
  },
  conversionRate: {
    fontSize: 14,
    color: "#6b7280",
  },
  paymentSection: {
    marginBottom: 24,
  },
  paymentLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
    marginBottom: 16,
  },
  paymentOption: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderRadius: 16,
    borderWidth: 2,
    marginBottom: 12,
    borderColor: "#e5e7eb",
    backgroundColor: "#ffffff",
  },
  paymentOptionActive: {
    borderColor: "#2563eb",
    backgroundColor: "#eff6ff",
  },
  paymentOptionContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  paymentIcon: {
    borderRadius: 50,
    padding: 12,
    marginRight: 16,
  },
  paymentText: {
    flex: 1,
  },
  paymentTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  paymentSubtitle: {
    fontSize: 14,
    color: "#6b7280",
  },
  actionButton: {
    width: "100%",
  },
  actionButtonGradient: {
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  actionButtonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "600",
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
  quickAmountsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  quickAmountButton: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    marginRight: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  quickAmountText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  assetsCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  assetItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  assetInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  assetIcon: {
    borderRadius: 50,
    padding: 12,
    marginRight: 16,
  },
  assetName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  assetDescription: {
    color: "#6b7280",
  },
  assetStatus: {
    color: "#34a853",
    fontWeight: "600",
  },
  feesCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  feeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  feeLabel: {
    color: "#6b7280",
  },
  feeValue: {
    color: "#111827",
    fontSize: 14,
    fontWeight: "500",
  },
  securityCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  securityContent: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  securityIcon: {
    borderRadius: 50,
    padding: 8,
    marginRight: 16,
    marginTop: 2,
  },
  securityText: {
    flex: 1,
  },
  securityTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 8,
  },
  securityDescription: {
    color: "#6b7280",
    lineHeight: 20,
  },
});
