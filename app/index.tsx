import { FontAwesome5 } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function WalletScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const [isBalanceVisible, setIsBalanceVisible] = React.useState(true);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim, scaleAnim]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Header with Profile */}
        <Animated.View
          style={[
            styles.header,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.headerContent}>
            <View>
              <Text style={styles.headerTitle}>Good morning!</Text>
              <Text style={styles.headerSubtitle}>
                Welcome back to Queue Wallet
              </Text>
            </View>
            <TouchableOpacity
              style={styles.profileButton}
              onPress={() => router.push("/account")}
            >
              <FontAwesome5 name="user-circle" size={24} color="#1a73e8" />
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Main Balance Card */}
        <Animated.View
          style={[
            styles.balanceContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
            },
          ]}
        >
          <LinearGradient
            colors={["#1a73e8", "#4285f4", "#5f9ee8"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.balanceCard}
          >
            <View style={styles.balanceHeader}>
              <Text style={styles.balanceLabel}>Total Balance</Text>
              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => setIsBalanceVisible(!isBalanceVisible)}
              >
                <FontAwesome5
                  name={isBalanceVisible ? "eye" : "eye-slash"}
                  size={16}
                  color="rgba(255,255,255,0.9)"
                />
              </TouchableOpacity>
            </View>
            <Text style={styles.balanceAmount}>
              {isBalanceVisible ? "$2,847.32" : "••••••"}
            </Text>
            <View style={styles.balanceTrend}>
              <FontAwesome5 name="trending-up" size={16} color="#34a853" />
              <Text style={styles.balanceTrendText}>
                +12.5% from last month
              </Text>
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Quick Actions */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsContainer}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => router.push("/send")}
              activeOpacity={0.8}
            >
              <View style={[styles.actionIcon, { backgroundColor: "#fef3c7" }]}>
                <FontAwesome5 name="arrow-up" size={22} color="#f59e0b" />
              </View>
              <Text style={styles.actionText}>Send</Text>
              <Text style={styles.actionSubtext}>Transfer crypto</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => router.push("/receive")}
              activeOpacity={0.8}
            >
              <View style={[styles.actionIcon, { backgroundColor: "#dcfce7" }]}>
                <FontAwesome5 name="arrow-down" size={22} color="#34a853" />
              </View>
              <Text style={styles.actionText}>Receive</Text>
              <Text style={styles.actionSubtext}>Get crypto</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Your Assets */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your Assets</Text>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => router.push("/assets")}
            >
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          {/* Bitcoin Card */}
          <View style={styles.assetCard}>
            <View style={styles.assetHeader}>
              <View style={styles.assetInfo}>
                <View
                  style={[styles.assetIcon, { backgroundColor: "#fef3c7" }]}
                >
                  <FontAwesome5 name="bitcoin" size={20} color="#f59e0b" />
                </View>
                <View>
                  <Text style={styles.assetName}>Bitcoin</Text>
                  <Text style={styles.assetSymbol}>BTC</Text>
                </View>
              </View>
              <View style={styles.assetValues}>
                <Text style={styles.assetValue}>
                  {isBalanceVisible ? "$1,847.32" : "••••••"}
                </Text>
                <Text style={styles.assetAmount}>
                  {isBalanceVisible ? "0.042 BTC" : "•••• BTC"}
                </Text>
              </View>
            </View>
            <View style={styles.assetTrend}>
              <FontAwesome5 name="trending-up" size={12} color="#34a853" />
              <Text style={styles.assetTrendText}>+8.2%</Text>
              <Text style={styles.assetTrendTime}>24h</Text>
            </View>
          </View>

          {/* Ethereum Card */}
          <View style={styles.assetCard}>
            <View style={styles.assetHeader}>
              <View style={styles.assetInfo}>
                <View
                  style={[styles.assetIcon, { backgroundColor: "#e0e7ff" }]}
                >
                  <FontAwesome5 name="ethereum" size={20} color="#6366f1" />
                </View>
                <View>
                  <Text style={styles.assetName}>Ethereum</Text>
                  <Text style={styles.assetSymbol}>ETH</Text>
                </View>
              </View>
              <View style={styles.assetValues}>
                <Text style={styles.assetValue}>
                  {isBalanceVisible ? "$1,000.00" : "••••••"}
                </Text>
                <Text style={styles.assetAmount}>
                  {isBalanceVisible ? "0.58 ETH" : "•••• ETH"}
                </Text>
              </View>
            </View>
            <View style={styles.assetTrend}>
              <FontAwesome5 name="trending-down" size={12} color="#ea4335" />
              <Text style={[styles.assetTrendText, { color: "#ea4335" }]}>
                -2.1%
              </Text>
              <Text style={styles.assetTrendTime}>24h</Text>
            </View>
          </View>
        </Animated.View>

        {/* Recent Activity */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => router.push("/activity")}
            >
              <Text style={styles.viewAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.activityCard}>
            {/* Received Transaction */}
            <View style={styles.activityItem}>
              <View style={styles.activityInfo}>
                <View
                  style={[styles.activityIcon, { backgroundColor: "#dcfce7" }]}
                >
                  <FontAwesome5 name="arrow-down" size={16} color="#34a853" />
                </View>
                <View>
                  <Text style={styles.activityTitle}>Received BTC</Text>
                  <Text style={styles.activitySubtitle}>
                    From: 0x1234...5678
                  </Text>
                  <Text style={styles.activityTime}>2 hours ago</Text>
                </View>
              </View>
              <View style={styles.activityValues}>
                <Text style={[styles.activityAmount, { color: "#34a853" }]}>
                  {isBalanceVisible ? "+0.005 BTC" : "+••••• BTC"}
                </Text>
                <Text style={styles.activityValue}>
                  {isBalanceVisible ? "$210.50" : "$••••••"}
                </Text>
              </View>
            </View>

            {/* Sent Transaction */}
            <View style={styles.activityItem}>
              <View style={styles.activityInfo}>
                <View
                  style={[styles.activityIcon, { backgroundColor: "#fee2e2" }]}
                >
                  <FontAwesome5 name="arrow-up" size={16} color="#ea4335" />
                </View>
                <View>
                  <Text style={styles.activityTitle}>Sent ETH</Text>
                  <Text style={styles.activitySubtitle}>To: 0x8765...4321</Text>
                  <Text style={styles.activityTime}>1 day ago</Text>
                </View>
              </View>
              <View style={styles.activityValues}>
                <Text style={[styles.activityAmount, { color: "#ea4335" }]}>
                  {isBalanceVisible ? "-0.1 ETH" : "-••• ETH"}
                </Text>
                <Text style={styles.activityValue}>
                  {isBalanceVisible ? "$172.30" : "$••••••"}
                </Text>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Cards Section */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.sectionTitle}>Your Cards</Text>

          <View style={styles.cardsContainer}>
            <TouchableOpacity
              style={styles.cardButton}
              onPress={() => router.push("/debit-card")}
              activeOpacity={0.8}
            >
              <View style={[styles.cardIcon, { backgroundColor: "#dbeafe" }]}>
                <FontAwesome5 name="credit-card" size={22} color="#1a73e8" />
              </View>
              <Text style={styles.cardText}>Debit Card</Text>
              <Text style={styles.cardSubtext}>Spend crypto</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cardButton}
              onPress={() => router.push("/credit-card")}
              activeOpacity={0.8}
            >
              <View style={[styles.cardIcon, { backgroundColor: "#f3e8ff" }]}>
                <FontAwesome5 name="cc-mastercard" size={22} color="#8b5cf6" />
              </View>
              <Text style={styles.cardText}>Credit Card</Text>
              <Text style={styles.cardSubtext}>Earn rewards</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Services Section */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.sectionTitle}>Services</Text>
          
          <View style={styles.servicesGrid}>
            {/* Bill Payments */}
            <TouchableOpacity
              style={styles.serviceCard}
              activeOpacity={0.8}
              onPress={() => router.push("/bill-payments")}
            >
              <View style={[styles.serviceIcon, { backgroundColor: "#fef3c7" }]}>
                <FontAwesome5 name="file-invoice-dollar" size={24} color="#f59e0b" />
              </View>
              <Text style={styles.serviceTitle}>Bill Payments</Text>
              <Text style={styles.serviceSubtitle}>Pay utilities & bills</Text>
            </TouchableOpacity>

            {/* Gift Cards */}
            <TouchableOpacity
              style={styles.serviceCard}
              activeOpacity={0.8}
              onPress={() => router.push("/gift-cards")}
            >
              <View style={[styles.serviceIcon, { backgroundColor: "#fce7f3" }]}>
                <FontAwesome5 name="gift" size={24} color="#ec4899" />
              </View>
              <Text style={styles.serviceTitle}>Gift Cards</Text>
              <Text style={styles.serviceSubtitle}>Buy & send gift cards</Text>
            </TouchableOpacity>

            {/* Mobile Recharge */}
            <TouchableOpacity
              style={styles.serviceCard}
              activeOpacity={0.8}
              onPress={() => router.push("/mobile-recharge")}
            >
              <View style={[styles.serviceIcon, { backgroundColor: "#dcfce7" }]}>
                <FontAwesome5 name="mobile-alt" size={24} color="#34a853" />
              </View>
              <Text style={styles.serviceTitle}>Mobile Recharge</Text>
              <Text style={styles.serviceSubtitle}>Top up your phone</Text>
            </TouchableOpacity>

            {/* Travel Bookings */}
            <TouchableOpacity
              style={styles.serviceCard}
              activeOpacity={0.8}
              onPress={() => router.push("/travel")}
            >
              <View style={[styles.serviceIcon, { backgroundColor: "#e0e7ff" }]}>
                <FontAwesome5 name="plane" size={24} color="#6366f1" />
              </View>
              <Text style={styles.serviceTitle}>Travel</Text>
              <Text style={styles.serviceSubtitle}>Book flights & hotels</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Quick Add Money */}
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
            style={styles.addMoneyCard}
            activeOpacity={0.8}
            onPress={() => router.push("/add-money")}
          >
            <View style={styles.addMoneyContent}>
              <View
                style={[styles.addMoneyIcon, { backgroundColor: "#dbeafe" }]}
              >
                <FontAwesome5 name="plus" size={22} color="#1a73e8" />
              </View>
              <View>
                <Text style={styles.addMoneyTitle}>Add Money</Text>
                <Text style={styles.addMoneySubtitle}>
                  Buy crypto instantly
                </Text>
              </View>
            </View>
            <FontAwesome5 name="chevron-right" size={18} color="#1a73e8" />
          </TouchableOpacity>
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
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 16,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#111827",
    textShadowColor: "rgba(0,0,0,0.1)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    color: "#6b7280",
    marginTop: 6,
    fontSize: 16,
    fontWeight: "500",
    letterSpacing: 0.2,
  },
  profileButton: {
    backgroundColor: "#ffffff",
    borderRadius: 50,
    padding: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.8)",
  },
  balanceContainer: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  balanceCard: {
    borderRadius: 28,
    padding: 28,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  balanceHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  eyeButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  balanceLabel: {
    color: "rgba(255,255,255,0.95)",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 0.5,
    textShadowColor: "rgba(0,0,0,0.1)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  balanceAmount: {
    color: "#ffffff",
    fontSize: 42,
    fontWeight: "900",
    marginBottom: 12,
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: -1,
  },
  balanceTrend: {
    flexDirection: "row",
    alignItems: "center",
  },
  balanceTrendText: {
    color: "rgba(255,255,255,0.95)",
    fontSize: 15,
    marginLeft: 10,
    fontWeight: "500",
    letterSpacing: 0.3,
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    letterSpacing: -0.3,
    textShadowColor: "rgba(0,0,0,0.05)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  viewAllText: {
    color: "#1a73e8",
    fontWeight: "500",
    fontSize: 14,
  },
  quickActionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  actionButton: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 24,
    flex: 1,
    marginRight: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    transform: [{ scale: 1 }],
  },
  actionIcon: {
    borderRadius: 50,
    padding: 18,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  actionText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    letterSpacing: -0.2,
    textShadowColor: "rgba(0,0,0,0.05)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  actionSubtext: {
    fontSize: 13,
    color: "#6b7280",
    marginTop: 6,
    fontWeight: "500",
    letterSpacing: 0.1,
  },
  assetCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 24,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  assetHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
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
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    letterSpacing: -0.3,
    textShadowColor: "rgba(0,0,0,0.05)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  assetSymbol: {
    color: "#6b7280",
  },
  assetValues: {
    alignItems: "flex-end",
  },
  assetValue: {
    fontSize: 20,
    fontWeight: "800",
    color: "#111827",
    letterSpacing: -0.3,
    textShadowColor: "rgba(0,0,0,0.05)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  assetAmount: {
    color: "#6b7280",
    fontSize: 14,
  },
  assetTrend: {
    flexDirection: "row",
    alignItems: "center",
  },
  assetTrendText: {
    color: "#34a853",
    fontSize: 12,
    fontWeight: "500",
    marginLeft: 4,
  },
  assetTrendTime: {
    color: "#9ca3af",
    fontSize: 12,
    marginLeft: 8,
  },
  activityCard: {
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
  activityItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  activityInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  activityIcon: {
    borderRadius: 50,
    padding: 12,
    marginRight: 16,
  },
  activityTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    letterSpacing: -0.2,
    textShadowColor: "rgba(0,0,0,0.05)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  activitySubtitle: {
    color: "#6b7280",
    fontSize: 14,
  },
  activityTime: {
    color: "#9ca3af",
    fontSize: 12,
  },
  activityValues: {
    alignItems: "flex-end",
  },
  activityAmount: {
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: -0.2,
    textShadowColor: "rgba(0,0,0,0.05)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  activityValue: {
    color: "#6b7280",
    fontSize: 14,
  },
  cardsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cardButton: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 24,
    flex: 1,
    marginRight: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  cardIcon: {
    borderRadius: 50,
    padding: 18,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  cardText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    letterSpacing: -0.2,
    textShadowColor: "rgba(0,0,0,0.05)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  cardSubtext: {
    fontSize: 12,
    color: "#6b7280",
    marginTop: 4,
  },
  addMoneyCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
    borderWidth: 1,
    borderColor: "#dbeafe",
  },
  addMoneyContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  addMoneyIcon: {
    borderRadius: 50,
    padding: 12,
    marginRight: 16,
  },
  addMoneyTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    letterSpacing: -0.3,
    textShadowColor: "rgba(0,0,0,0.05)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  addMoneySubtitle: {
    color: "#6b7280",
  },
  servicesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  serviceCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    width: "48%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  serviceIcon: {
    borderRadius: 50,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  serviceTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    textAlign: "center",
    marginBottom: 4,
    letterSpacing: -0.2,
    textShadowColor: "rgba(0,0,0,0.05)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  serviceSubtitle: {
    fontSize: 12,
    color: "#6b7280",
    textAlign: "center",
    fontWeight: "500",
    letterSpacing: 0.1,
  },
});
