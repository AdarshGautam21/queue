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

export default function GiftCardsScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedAmount, setSelectedAmount] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [message, setMessage] = useState("");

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

  const giftCardBrands = [
    {
      id: "amazon",
      name: "Amazon",
      icon: "amazon",
      iconColor: "#ff9900",
      iconBg: "#fef3c7",
      description: "Shop millions of products",
    },
    {
      id: "starbucks",
      name: "Starbucks",
      icon: "coffee",
      iconColor: "#006241",
      iconBg: "#dcfce7",
      description: "Coffee & beverages",
    },
    {
      id: "uber",
      name: "Uber",
      icon: "car",
      iconColor: "#000000",
      iconBg: "#f3f4f6",
      description: "Rides & food delivery",
    },
    {
      id: "netflix",
      name: "Netflix",
      icon: "play",
      iconColor: "#e50914",
      iconBg: "#fee2e2",
      description: "Streaming entertainment",
    },
    {
      id: "spotify",
      name: "Spotify",
      icon: "music",
      iconColor: "#1db954",
      iconBg: "#dcfce7",
      description: "Music streaming",
    },
    {
      id: "apple",
      name: "Apple",
      icon: "apple",
      iconColor: "#000000",
      iconBg: "#f3f4f6",
      description: "App Store & services",
    },
    {
      id: "google",
      name: "Google Play",
      icon: "google-play",
      iconColor: "#ea4335",
      iconBg: "#fee2e2",
      description: "Apps & entertainment",
    },
    {
      id: "walmart",
      name: "Walmart",
      icon: "shopping-cart",
      iconColor: "#0071ce",
      iconBg: "#dbeafe",
      description: "Everyday essentials",
    },
  ];

  const giftCardAmounts = ["$10", "$25", "$50", "$100", "$200", "$500"];

  const handleBuyGiftCard = () => {
    if (!selectedBrand || !selectedAmount || !recipientEmail) {
      Alert.alert("Error", "Please fill in all required fields");
      return;
    }

    const brand = giftCardBrands.find((b) => b.id === selectedBrand);
    const amount = selectedAmount.replace("$", "");

    Alert.alert(
      "Confirm Purchase",
      `Buy $${amount} ${brand?.name} gift card for ${recipientEmail}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Buy Now",
          onPress: () => {
            Alert.alert("Success", "Your gift card has been sent!");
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
        <Text style={styles.headerTitle}>Gift Cards</Text>
        <TouchableOpacity style={styles.helpButton}>
          <FontAwesome5 name="question-circle" size={20} color="#1a73e8" />
        </TouchableOpacity>
      </Animated.View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Popular Brands */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.sectionTitle}>Popular Brands</Text>
          <View style={styles.brandsGrid}>
            {giftCardBrands.map((brand) => (
              <TouchableOpacity
                key={brand.id}
                style={[
                  styles.brandCard,
                  selectedBrand === brand.id && styles.brandCardActive,
                ]}
                onPress={() => setSelectedBrand(brand.id)}
              >
                <View
                  style={[styles.brandIcon, { backgroundColor: brand.iconBg }]}
                >
                  <FontAwesome5
                    name={brand.icon}
                    size={24}
                    color={brand.iconColor}
                  />
                </View>
                <Text style={styles.brandName}>{brand.name}</Text>
                <Text style={styles.brandDescription}>{brand.description}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Gift Card Amount */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.sectionTitle}>Select Amount</Text>
          <View style={styles.amountsGrid}>
            {giftCardAmounts.map((amount) => (
              <TouchableOpacity
                key={amount}
                style={[
                  styles.amountCard,
                  selectedAmount === amount && styles.amountCardActive,
                ]}
                onPress={() => setSelectedAmount(amount)}
              >
                <Text
                  style={[
                    styles.amountText,
                    selectedAmount === amount && styles.amountTextActive,
                  ]}
                >
                  {amount}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Recipient Details */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.sectionTitle}>Recipient Details</Text>

          <View style={styles.inputCard}>
            <Text style={styles.inputLabel}>Recipient Email *</Text>
            <TextInput
              style={styles.textInput}
              value={recipientEmail}
              onChangeText={setRecipientEmail}
              placeholder="Enter recipient's email"
              placeholderTextColor="#9ca3af"
              keyboardType="email-address"
            />
          </View>

          <View style={styles.inputCard}>
            <Text style={styles.inputLabel}>Personal Message (Optional)</Text>
            <TextInput
              style={[styles.textInput, styles.messageInput]}
              value={message}
              onChangeText={setMessage}
              placeholder="Add a personal message..."
              placeholderTextColor="#9ca3af"
              multiline
              numberOfLines={3}
            />
          </View>
        </Animated.View>

        {/* Delivery Options */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.sectionTitle}>Delivery Options</Text>
          <View style={styles.deliveryCard}>
            <View style={styles.deliveryOption}>
              <View style={styles.deliveryIcon}>
                <FontAwesome5 name="envelope" size={20} color="#1a73e8" />
              </View>
              <View style={styles.deliveryDetails}>
                <Text style={styles.deliveryTitle}>Email Delivery</Text>
                <Text style={styles.deliverySubtitle}>
                  Instant delivery to recipient's email
                </Text>
              </View>
              <View style={styles.deliveryBadge}>
                <Text style={styles.deliveryBadgeText}>FREE</Text>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Purchase Summary */}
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
              <Text style={styles.summaryLabel}>Brand</Text>
              <Text style={styles.summaryValue}>
                {giftCardBrands.find((b) => b.id === selectedBrand)?.name ||
                  "Select brand"}
              </Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Amount</Text>
              <Text style={styles.summaryValue}>
                {selectedAmount || "Select amount"}
              </Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Recipient</Text>
              <Text style={styles.summaryValue}>
                {recipientEmail || "Enter email"}
              </Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery</Text>
              <Text style={styles.summaryValue}>Email (Free)</Text>
            </View>

            <View style={styles.summaryDivider} />

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabelTotal}>Total</Text>
              <Text style={styles.summaryValueTotal}>
                {selectedAmount || "$0.00"}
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
          <TouchableOpacity
            style={styles.buyButton}
            onPress={handleBuyGiftCard}
          >
            <LinearGradient
              colors={["#1a73e8", "#4285f4"]}
              style={styles.buyButtonGradient}
            >
              <FontAwesome5 name="gift" size={20} color="#ffffff" />
              <Text style={styles.buyButtonText}>Buy Gift Card</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Terms Notice */}
          <View style={styles.termsNotice}>
            <FontAwesome5 name="info-circle" size={16} color="#1a73e8" />
            <Text style={styles.termsText}>
              Gift cards are delivered instantly via email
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
  brandsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  brandCard: {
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
  brandCardActive: {
    borderColor: "#1a73e8",
    backgroundColor: "#eff6ff",
  },
  brandIcon: {
    borderRadius: 50,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  brandName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    textAlign: "center",
    marginBottom: 4,
    letterSpacing: -0.2,
  },
  brandDescription: {
    fontSize: 12,
    color: "#6b7280",
    textAlign: "center",
    fontWeight: "500",
  },
  amountsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  amountCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    width: "48%",
    borderWidth: 2,
    borderColor: "#e5e7eb",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
  },
  amountCardActive: {
    borderColor: "#1a73e8",
    backgroundColor: "#eff6ff",
  },
  amountText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#6b7280",
    letterSpacing: -0.2,
  },
  amountTextActive: {
    color: "#1a73e8",
  },
  inputCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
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
  messageInput: {
    height: 80,
    textAlignVertical: "top",
  },
  deliveryCard: {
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
  deliveryOption: {
    flexDirection: "row",
    alignItems: "center",
  },
  deliveryIcon: {
    borderRadius: 50,
    padding: 12,
    marginRight: 16,
    backgroundColor: "#f3f4f6",
  },
  deliveryDetails: {
    flex: 1,
  },
  deliveryTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  deliverySubtitle: {
    fontSize: 14,
    color: "#6b7280",
    fontWeight: "500",
  },
  deliveryBadge: {
    backgroundColor: "#dcfce7",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  deliveryBadgeText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#166534",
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
  termsNotice: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#eff6ff",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#dbeafe",
  },
  termsText: {
    fontSize: 14,
    color: "#1e40af",
    fontWeight: "500",
    marginLeft: 8,
    textAlign: "center",
  },
});
