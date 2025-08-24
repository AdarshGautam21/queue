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

export default function BillPaymentsScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  
  const [selectedCategory, setSelectedCategory] = useState("electricity");
  const [selectedProvider, setSelectedProvider] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");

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

  const billCategories = [
    {
      id: "electricity",
      name: "Electricity",
      icon: "bolt",
      iconColor: "#f59e0b",
      iconBg: "#fef3c7",
    },
    {
      id: "water",
      name: "Water",
      icon: "tint",
      iconColor: "#06b6d4",
      iconBg: "#cffafe",
    },
    {
      id: "gas",
      name: "Gas",
      icon: "fire",
      iconColor: "#ea4335",
      iconBg: "#fee2e2",
    },
    {
      id: "internet",
      name: "Internet",
      icon: "wifi",
      iconColor: "#8b5cf6",
      iconBg: "#f3e8ff",
    },
    {
      id: "phone",
      name: "Phone",
      icon: "phone",
      iconColor: "#34a853",
      iconBg: "#dcfce7",
    },
    {
      id: "insurance",
      name: "Insurance",
      icon: "shield-alt",
      iconColor: "#1a73e8",
      iconBg: "#dbeafe",
    },
  ];

  const providers = {
    electricity: [
      { id: "coned", name: "ConEdison", logo: "bolt" },
      { id: "nationalgrid", name: "National Grid", logo: "bolt" },
      { id: "pseg", name: "PSE&G", logo: "bolt" },
    ],
    water: [
      { id: "nycwater", name: "NYC Water", logo: "tint" },
      { id: "lacitywater", name: "LA City Water", logo: "tint" },
      { id: "chicagowater", name: "Chicago Water", logo: "tint" },
    ],
    gas: [
      { id: "conedgas", name: "ConEdison Gas", logo: "fire" },
      { id: "nationalgridgas", name: "National Grid Gas", logo: "fire" },
      { id: "socalgas", name: "SoCal Gas", logo: "fire" },
    ],
    internet: [
      { id: "comcast", name: "Comcast", logo: "wifi" },
      { id: "verizon", name: "Verizon", logo: "wifi" },
      { id: "spectrum", name: "Spectrum", logo: "wifi" },
    ],
    phone: [
      { id: "att", name: "AT&T", logo: "phone" },
      { id: "verizon", name: "Verizon", logo: "phone" },
      { id: "tmobile", name: "T-Mobile", logo: "phone" },
    ],
    insurance: [
      { id: "statefarm", name: "State Farm", logo: "shield-alt" },
      { id: "allstate", name: "Allstate", logo: "shield-alt" },
      { id: "geico", name: "GEICO", logo: "shield-alt" },
    ],
  };

  const quickAmounts = ["$50", "$100", "$200", "$500"];

  const handlePayBill = () => {
    if (!selectedProvider || !accountNumber || !amount) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    const provider = providers[selectedCategory as keyof typeof providers]?.find(
      p => p.id === selectedProvider
    );

    Alert.alert(
      "Confirm Payment",
      `Pay $${amount} to ${provider?.name} for account ${accountNumber}?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Pay Now", onPress: () => {
          Alert.alert("Success", "Your bill payment has been processed!");
          router.back();
        }},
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
            transform: [{ translateY: slideAnim }]
          }
        ]}
      >
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <FontAwesome5 name="arrow-left" size={20} color="#1a73e8" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bill Payments</Text>
        <TouchableOpacity style={styles.helpButton}>
          <FontAwesome5 name="question-circle" size={20} color="#1a73e8" />
        </TouchableOpacity>
      </Animated.View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Bill Categories */}
        <Animated.View 
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }
          ]}
        >
          <Text style={styles.sectionTitle}>Select Bill Type</Text>
          <View style={styles.categoriesGrid}>
            {billCategories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryCard,
                  selectedCategory === category.id && styles.categoryCardActive,
                ]}
                onPress={() => {
                  setSelectedCategory(category.id);
                  setSelectedProvider("");
                }}
              >
                <View style={[styles.categoryIcon, { backgroundColor: category.iconBg }]}>
                  <FontAwesome5 name={category.icon} size={24} color={category.iconColor} />
                </View>
                <Text style={styles.categoryName}>{category.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Provider Selection */}
        <Animated.View 
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }
          ]}
        >
          <Text style={styles.sectionTitle}>Select Provider</Text>
          {providers[selectedCategory as keyof typeof providers]?.map((provider) => (
            <TouchableOpacity
              key={provider.id}
              style={[
                styles.providerCard,
                selectedProvider === provider.id && styles.providerCardActive,
              ]}
              onPress={() => setSelectedProvider(provider.id)}
            >
              <View style={styles.providerContent}>
                <View style={styles.providerIcon}>
                  <FontAwesome5 name={provider.logo} size={20} color="#1a73e8" />
                </View>
                <Text style={styles.providerName}>{provider.name}</Text>
              </View>
              <View style={[
                styles.radioButton,
                selectedProvider === provider.id && styles.radioButtonActive,
              ]}>
                {selectedProvider === provider.id && (
                  <View style={styles.radioButtonInner} />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* Account Details */}
        <Animated.View 
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }
          ]}
        >
          <Text style={styles.sectionTitle}>Account Details</Text>
          <View style={styles.inputCard}>
            <Text style={styles.inputLabel}>Account Number</Text>
            <TextInput
              style={styles.textInput}
              value={accountNumber}
              onChangeText={setAccountNumber}
              placeholder="Enter account number"
              placeholderTextColor="#9ca3af"
            />
          </View>
        </Animated.View>

        {/* Amount */}
        <Animated.View 
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }
          ]}
        >
          <Text style={styles.sectionTitle}>Payment Amount</Text>
          <View style={styles.amountCard}>
            <View style={styles.amountInputContainer}>
              <Text style={styles.currencySymbol}>$</Text>
              <TextInput
                style={styles.amountInput}
                value={amount}
                onChangeText={setAmount}
                placeholder="0.00"
                keyboardType="numeric"
                placeholderTextColor="#9ca3af"
              />
            </View>
          </View>

          {/* Quick Amount Buttons */}
          <View style={styles.quickAmountsContainer}>
            {quickAmounts.map((quickAmount) => (
              <TouchableOpacity
                key={quickAmount}
                style={[
                  styles.quickAmountButton,
                  amount === quickAmount.replace("$", "") && styles.quickAmountButtonActive,
                ]}
                onPress={() => setAmount(quickAmount.replace("$", ""))}
              >
                <Text
                  style={[
                    styles.quickAmountText,
                    amount === quickAmount.replace("$", "") && styles.quickAmountTextActive,
                  ]}
                >
                  {quickAmount}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Payment Summary */}
        <Animated.View 
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }
          ]}
        >
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Payment Summary</Text>
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Bill Type</Text>
              <Text style={styles.summaryValue}>
                {billCategories.find(c => c.id === selectedCategory)?.name || "Select"}
              </Text>
            </View>
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Provider</Text>
              <Text style={styles.summaryValue}>
                {providers[selectedCategory as keyof typeof providers]?.find(p => p.id === selectedProvider)?.name || "Select"}
              </Text>
            </View>
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Account</Text>
              <Text style={styles.summaryValue}>
                {accountNumber || "Enter account"}
              </Text>
            </View>
            
            <View style={styles.summaryDivider} />
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabelTotal}>Total Amount</Text>
              <Text style={styles.summaryValueTotal}>
                ${amount || "0.00"}
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Pay Button */}
        <Animated.View 
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }
          ]}
        >
          <TouchableOpacity style={styles.payButton} onPress={handlePayBill}>
            <LinearGradient
              colors={["#1a73e8", "#4285f4"]}
              style={styles.payButtonGradient}
            >
              <FontAwesome5 name="credit-card" size={20} color="#ffffff" />
              <Text style={styles.payButtonText}>Pay Bill</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Security Notice */}
          <View style={styles.securityNotice}>
            <FontAwesome5 name="shield-alt" size={16} color="#34a853" />
            <Text style={styles.securityText}>
              Your payment is secured with bank-level encryption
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
  categoriesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  categoryCard: {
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
  categoryCardActive: {
    borderColor: "#1a73e8",
    backgroundColor: "#eff6ff",
  },
  categoryIcon: {
    borderRadius: 50,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    textAlign: "center",
    letterSpacing: -0.2,
  },
  providerCard: {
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
  providerCardActive: {
    borderColor: "#1a73e8",
    backgroundColor: "#eff6ff",
  },
  providerContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  providerIcon: {
    borderRadius: 50,
    padding: 12,
    marginRight: 16,
    backgroundColor: "#f3f4f6",
  },
  providerName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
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
  inputCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  inputLabel: {
    fontSize: 14,
    color: "#6b7280",
    fontWeight: "600",
    marginBottom: 8,
  },
  textInput: {
    fontSize: 16,
    color: "#111827",
    padding: 0,
    fontWeight: "500",
  },
  amountCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  amountInputContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  currencySymbol: {
    fontSize: 24,
    fontWeight: "900",
    color: "#1a73e8",
    marginRight: 8,
  },
  amountInput: {
    flex: 1,
    fontSize: 24,
    fontWeight: "900",
    color: "#111827",
    padding: 0,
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
  payButton: {
    marginBottom: 16,
  },
  payButtonGradient: {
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
  payButtonText: {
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
