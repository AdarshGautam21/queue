import { FontAwesome5 } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function AddMoneyScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  const [selectedCrypto, setSelectedCrypto] = useState("BTC");
  const [selectedPayment, setSelectedPayment] = useState("card");
  const [amount, setAmount] = useState("");
  const [cryptoAmount, setCryptoAmount] = useState("");

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const cryptoOptions = [
    {
      symbol: "BTC",
      name: "Bitcoin",
      icon: "bitcoin",
      iconColor: "#f59e0b",
      iconBg: "#fef3c7",
      price: "$43,980.50",
    },
    {
      symbol: "ETH",
      name: "Ethereum",
      icon: "ethereum",
      iconColor: "#6366f1",
      iconBg: "#e0e7ff",
      price: "$1,724.30",
    },
    {
      symbol: "USDC",
      name: "USD Coin",
      icon: "dollar-sign",
      iconColor: "#34a853",
      iconBg: "#dcfce7",
      price: "$1.00",
    },
    {
      symbol: "ADA",
      name: "Cardano",
      icon: "coins",
      iconColor: "#8b5cf6",
      iconBg: "#f3e8ff",
      price: "$0.40",
    },
  ];

  const paymentMethods = [
    {
      id: "card",
      name: "Debit/Credit Card",
      icon: "credit-card",
      fee: "2.9%",
      time: "Instant",
      iconColor: "#1a73e8",
      iconBg: "#dbeafe",
    },
    {
      id: "bank",
      name: "Bank Transfer",
      icon: "university",
      fee: "0.5%",
      time: "1-3 days",
      iconColor: "#34a853",
      iconBg: "#dcfce7",
    },
    {
      id: "apple",
      name: "Apple Pay",
      icon: "apple",
      fee: "2.9%",
      time: "Instant",
      iconColor: "#111827",
      iconBg: "#f3f4f6",
    },
    {
      id: "google",
      name: "Google Pay",
      icon: "google",
      fee: "2.9%",
      time: "Instant",
      iconColor: "#ea4335",
      iconBg: "#fee2e2",
    },
  ];

  const quickAmounts = ["$50", "$100", "$250", "$500", "$1000"];

  const handleAmountChange = (value: string) => {
    setAmount(value);
    if (value && selectedCrypto) {
      const crypto = cryptoOptions.find((c) => c.symbol === selectedCrypto);
      if (crypto) {
        const price = parseFloat(
          crypto.price.replace("$", "").replace(",", "")
        );
        const cryptoValue = (parseFloat(value) / price).toFixed(6);
        setCryptoAmount(cryptoValue);
      }
    } else {
      setCryptoAmount("");
    }
  };

  const handleQuickAmount = (quickAmount: string) => {
    const value = quickAmount.replace("$", "");
    handleAmountChange(value);
  };

  const handleBuy = () => {
    if (!amount || !selectedCrypto || !selectedPayment) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    const paymentMethod = paymentMethods.find((p) => p.id === selectedPayment);
    Alert.alert(
      "Confirm Purchase",
      `Buy ${cryptoAmount} ${selectedCrypto} for $${amount} using ${paymentMethod?.name}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Buy Now",
          onPress: () => {
            Alert.alert("Success", "Your crypto purchase has been initiated!");
            router.back();
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />

      {/* Header */}
      <Animated.View
        style={[
          styles.header,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <FontAwesome5 name="arrow-left" size={20} color="#1a73e8" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Buy Crypto</Text>
        <TouchableOpacity style={styles.helpButton}>
          <FontAwesome5 name="question-circle" size={20} color="#1a73e8" />
        </TouchableOpacity>
      </Animated.View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Amount Input */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.sectionTitle}>Amount</Text>
          <View style={styles.amountCard}>
            <Text style={styles.amountLabel}>You Pay</Text>
            <View style={styles.amountInputContainer}>
              <Text style={styles.currencySymbol}>$</Text>
              <TextInput
                style={styles.amountInput}
                value={amount}
                onChangeText={handleAmountChange}
                placeholder="0.00"
                keyboardType="numeric"
                placeholderTextColor="#9ca3af"
              />
              <Text style={styles.currencyLabel}>USD</Text>
            </View>

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <View style={styles.exchangeIcon}>
                <FontAwesome5 name="arrow-down" size={16} color="#1a73e8" />
              </View>
              <View style={styles.dividerLine} />
            </View>

            <Text style={styles.amountLabel}>You Get</Text>
            <View style={styles.cryptoAmountContainer}>
              <Text style={styles.cryptoAmount}>
                {cryptoAmount || "0.000000"}
              </Text>
              <Text style={styles.cryptoSymbol}>{selectedCrypto}</Text>
            </View>
          </View>

          {/* Quick Amount Buttons */}
          <View style={styles.quickAmountsContainer}>
            {quickAmounts.map((quickAmount) => (
              <TouchableOpacity
                key={quickAmount}
                style={[
                  styles.quickAmountButton,
                  amount === quickAmount.replace("$", "") &&
                    styles.quickAmountButtonActive,
                ]}
                onPress={() => handleQuickAmount(quickAmount)}
              >
                <Text
                  style={[
                    styles.quickAmountText,
                    amount === quickAmount.replace("$", "") &&
                      styles.quickAmountTextActive,
                  ]}
                >
                  {quickAmount}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Crypto Selection */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.sectionTitle}>Select Cryptocurrency</Text>
          <View style={styles.cryptoGrid}>
            {cryptoOptions.map((crypto) => (
              <TouchableOpacity
                key={crypto.symbol}
                style={[
                  styles.cryptoOption,
                  selectedCrypto === crypto.symbol && styles.cryptoOptionActive,
                ]}
                onPress={() => setSelectedCrypto(crypto.symbol)}
              >
                <View
                  style={[
                    styles.cryptoIcon,
                    { backgroundColor: crypto.iconBg },
                  ]}
                >
                  <FontAwesome5
                    name={crypto.icon}
                    size={24}
                    color={crypto.iconColor}
                  />
                </View>
                <Text style={styles.cryptoName}>{crypto.name}</Text>
                <Text style={styles.cryptoSymbol}>{crypto.symbol}</Text>
                <Text style={styles.cryptoPrice}>{crypto.price}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Payment Method */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.sectionTitle}>Payment Method</Text>
          {paymentMethods.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={[
                styles.paymentMethod,
                selectedPayment === method.id && styles.paymentMethodActive,
              ]}
              onPress={() => setSelectedPayment(method.id)}
            >
              <View style={styles.paymentMethodContent}>
                <View
                  style={[
                    styles.paymentIcon,
                    { backgroundColor: method.iconBg },
                  ]}
                >
                  <FontAwesome5
                    name={method.icon}
                    size={20}
                    color={method.iconColor}
                  />
                </View>
                <View style={styles.paymentDetails}>
                  <Text style={styles.paymentName}>{method.name}</Text>
                  <View style={styles.paymentMeta}>
                    <Text style={styles.paymentFee}>Fee: {method.fee}</Text>
                    <Text style={styles.paymentTime}>• {method.time}</Text>
                  </View>
                </View>
              </View>
              <View
                style={[
                  styles.radioButton,
                  selectedPayment === method.id && styles.radioButtonActive,
                ]}
              >
                {selectedPayment === method.id && (
                  <View style={styles.radioButtonInner} />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* Summary */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Purchase Summary</Text>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>You Pay</Text>
              <Text style={styles.summaryValue}>${amount || "0.00"} USD</Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Processing Fee</Text>
              <Text style={styles.summaryValue}>
                ${amount ? (parseFloat(amount) * 0.029).toFixed(2) : "0.00"}
              </Text>
            </View>

            <View style={styles.summaryDivider} />

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabelTotal}>Total</Text>
              <Text style={styles.summaryValueTotal}>
                ${amount ? (parseFloat(amount) * 1.029).toFixed(2) : "0.00"} USD
              </Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>You Get</Text>
              <Text style={styles.summaryValue}>
                {cryptoAmount || "0.000000"} {selectedCrypto}
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Buy Button */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <TouchableOpacity style={styles.buyButton} onPress={handleBuy}>
            <LinearGradient
              colors={["#1a73e8", "#4285f4"]}
              style={styles.buyButtonGradient}
            >
              <FontAwesome5 name="shopping-cart" size={20} color="#ffffff" />
              <Text style={styles.buyButtonText}>Buy {selectedCrypto}</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Security Notice */}
          <View style={styles.securityNotice}>
            <FontAwesome5 name="shield-alt" size={16} color="#34a853" />
            <Text style={styles.securityText}>
              Your transaction is secured with bank-level encryption
            </Text>
          </View>
        </Animated.View>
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
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    letterSpacing: -0.3,
    textShadowColor: "rgba(0,0,0,0.05)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  helpButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 16,
    letterSpacing: -0.2,
    textShadowColor: "rgba(0,0,0,0.05)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  amountCard: {
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 28,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  amountLabel: {
    fontSize: 14,
    color: "#6b7280",
    fontWeight: "600",
    marginBottom: 12,
  },
  amountInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  currencySymbol: {
    fontSize: 32,
    fontWeight: "900",
    color: "#1a73e8",
    marginRight: 8,
  },
  amountInput: {
    flex: 1,
    fontSize: 32,
    fontWeight: "900",
    color: "#111827",
    padding: 0,
  },
  currencyLabel: {
    fontSize: 18,
    fontWeight: "600",
    color: "#6b7280",
    marginLeft: 8,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#e5e7eb",
  },
  exchangeIcon: {
    backgroundColor: "#f0f9ff",
    borderRadius: 20,
    padding: 8,
    marginHorizontal: 16,
  },
  cryptoAmountContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cryptoAmount: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
    flex: 1,
  },
  cryptoSymbol: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1a73e8",
  },
  quickAmountsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 16,
  },
  quickAmountButton: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderWidth: 2,
    borderColor: "#e5e7eb",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  quickAmountButtonActive: {
    borderColor: "#1a73e8",
    backgroundColor: "#eff6ff",
  },
  quickAmountText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6b7280",
  },
  quickAmountTextActive: {
    color: "#1a73e8",
  },
  cryptoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  cryptoOption: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    width: "48%",
    borderWidth: 2,
    borderColor: "#e5e7eb",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  cryptoOptionActive: {
    borderColor: "#1a73e8",
    backgroundColor: "#eff6ff",
  },
  cryptoIcon: {
    borderRadius: 50,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  cryptoName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    textAlign: "center",
    marginBottom: 4,
  },
  cryptoPrice: {
    fontSize: 12,
    color: "#9ca3af",
    textAlign: "center",
    marginTop: 4,
  },
  paymentMethod: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: "#e5e7eb",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
  },
  paymentMethodActive: {
    borderColor: "#1a73e8",
    backgroundColor: "#eff6ff",
  },
  paymentMethodContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  paymentIcon: {
    borderRadius: 50,
    padding: 12,
    marginRight: 16,
  },
  paymentDetails: {
    flex: 1,
  },
  paymentName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  paymentMeta: {
    flexDirection: "row",
    alignItems: "center",
  },
  paymentFee: {
    fontSize: 14,
    color: "#6b7280",
    fontWeight: "500",
  },
  paymentTime: {
    fontSize: 14,
    color: "#9ca3af",
    marginLeft: 8,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#d1d5db",
    alignItems: "center",
    justifyContent: "center",
  },
  radioButtonActive: {
    borderColor: "#1a73e8",
  },
  radioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#1a73e8",
  },
  summaryCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 20,
    letterSpacing: -0.2,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 14,
    color: "#6b7280",
    fontWeight: "500",
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  summaryLabelTotal: {
    fontSize: 16,
    color: "#111827",
    fontWeight: "700",
  },
  summaryValueTotal: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1a73e8",
  },
  summaryDivider: {
    height: 1,
    backgroundColor: "#e5e7eb",
    marginVertical: 16,
  },
  buyButton: {
    marginBottom: 16,
  },
  buyButtonGradient: {
    borderRadius: 16,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
  },
  buyButtonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 12,
  },
  securityNotice: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f0fdf4",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#bbf7d0",
  },
  securityText: {
    fontSize: 14,
    color: "#166534",
    fontWeight: "500",
    marginLeft: 8,
    textAlign: "center",
  },
});
