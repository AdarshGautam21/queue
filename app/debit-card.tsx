import { FontAwesome5 } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function DebitCardScreen() {
  const [cardBalance] = useState("2,847.32");
  const [isCardLocked, setIsCardLocked] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <View>
              <Text style={styles.headerTitle}>Debit Card</Text>
              <Text style={styles.headerSubtitle}>
                Spend your crypto anywhere
              </Text>
            </View>
            <TouchableOpacity style={styles.addButton}>
              <FontAwesome5 name="plus" size={20} color="#1a73e8" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Virtual Debit Card */}
        <View style={styles.cardContainer}>
          <LinearGradient
            colors={["#1a73e8", "#4285f4", "#5f9ee8"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.card}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Queue Debit</Text>
              <FontAwesome5 name="credit-card" size={24} color="white" />
            </View>

            <View style={styles.balanceSection}>
              <Text style={styles.balanceLabel}>Available Balance</Text>
              <Text style={styles.balanceAmount}>${cardBalance}</Text>
            </View>

            <View style={styles.cardFooter}>
              <View>
                <Text style={styles.cardNumberLabel}>Card Number</Text>
                <Text style={styles.cardNumber}>•••• •••• •••• 1234</Text>
              </View>
              <View style={styles.expirySection}>
                <Text style={styles.expiryLabel}>Expires</Text>
                <Text style={styles.expiryDate}>12/28</Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Card Controls */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Card Controls</Text>

          <View style={styles.sectionCard}>
            <TouchableOpacity
              onPress={() => setIsCardLocked(!isCardLocked)}
              style={styles.controlItem}
            >
              <View
                style={[
                  styles.controlIcon,
                  isCardLocked
                    ? { backgroundColor: "#fee2e2" }
                    : { backgroundColor: "#dcfce7" },
                ]}
              >
                <FontAwesome5
                  name={isCardLocked ? "lock" : "unlock"}
                  size={16}
                  color={isCardLocked ? "#ea4335" : "#34a853"}
                />
              </View>
              <View style={styles.controlContent}>
                <Text style={styles.controlTitle}>
                  {isCardLocked ? "Unlock Card" : "Lock Card"}
                </Text>
                <Text style={styles.controlSubtitle}>
                  {isCardLocked
                    ? "Card is currently locked"
                    : "Temporarily disable spending"}
                </Text>
              </View>
              <View
                style={[
                  styles.statusIndicator,
                  isCardLocked
                    ? { backgroundColor: "#ea4335" }
                    : { backgroundColor: "#34a853" },
                ]}
              />
            </TouchableOpacity>

            <TouchableOpacity style={styles.controlItem}>
              <View
                style={[styles.controlIcon, { backgroundColor: "#dbeafe" }]}
              >
                <FontAwesome5 name="eye" size={16} color="#1a73e8" />
              </View>
              <View style={styles.controlContent}>
                <Text style={styles.controlTitle}>View Card Details</Text>
                <Text style={styles.controlSubtitle}>
                  See full card number and CVV
                </Text>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color="#5f6368" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.controlItem}>
              <View
                style={[styles.controlIcon, { backgroundColor: "#f3e8ff" }]}
              >
                <FontAwesome5 name="cog" size={16} color="#8b5cf6" />
              </View>
              <View style={styles.controlContent}>
                <Text style={styles.controlTitle}>Spending Limits</Text>
                <Text style={styles.controlSubtitle}>
                  Set daily and monthly limits
                </Text>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color="#5f6368" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.controlItem}>
              <View
                style={[styles.controlIcon, { backgroundColor: "#fef3c7" }]}
              >
                <FontAwesome5 name="bell" size={16} color="#f97316" />
              </View>
              <View style={styles.controlContent}>
                <Text style={styles.controlTitle}>Transaction Alerts</Text>
                <Text style={styles.controlSubtitle}>
                  Get notified of all purchases
                </Text>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color="#5f6368" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>

          <View style={styles.quickActionsContainer}>
            <TouchableOpacity style={styles.quickActionButton}>
              <View
                style={[styles.quickActionIcon, { backgroundColor: "#dcfce7" }]}
              >
                <FontAwesome5 name="plus" size={20} color="#34a853" />
              </View>
              <Text style={styles.quickActionText}>Add Money</Text>
              <Text style={styles.quickActionSubtext}>Top up card</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.quickActionButton}>
              <View
                style={[styles.quickActionIcon, { backgroundColor: "#dbeafe" }]}
              >
                <FontAwesome5 name="history" size={20} color="#1a73e8" />
              </View>
              <Text style={styles.quickActionText}>Transactions</Text>
              <Text style={styles.quickActionSubtext}>View history</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Transactions */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Purchases</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.transactionsCard}>
            <View style={styles.transactionItem}>
              <View style={styles.transactionInfo}>
                <View
                  style={[
                    styles.transactionIcon,
                    { backgroundColor: "#dcfce7" },
                  ]}
                >
                  <FontAwesome5
                    name="shopping-cart"
                    size={16}
                    color="#34a853"
                  />
                </View>
                <View>
                  <Text style={styles.transactionTitle}>Amazon Purchase</Text>
                  <Text style={styles.transactionSubtitle}>
                    Online Shopping
                  </Text>
                  <Text style={styles.transactionTime}>2 hours ago</Text>
                </View>
              </View>
              <View style={styles.transactionValues}>
                <Text style={styles.transactionAmount}>$45.99</Text>
                <Text style={styles.transactionCrypto}>0.0011 BTC</Text>
              </View>
            </View>

            <View style={styles.transactionItem}>
              <View style={styles.transactionInfo}>
                <View
                  style={[
                    styles.transactionIcon,
                    { backgroundColor: "#dbeafe" },
                  ]}
                >
                  <FontAwesome5 name="coffee" size={16} color="#1a73e8" />
                </View>
                <View>
                  <Text style={styles.transactionTitle}>Starbucks</Text>
                  <Text style={styles.transactionSubtitle}>Food & Drink</Text>
                  <Text style={styles.transactionTime}>Yesterday</Text>
                </View>
              </View>
              <View style={styles.transactionValues}>
                <Text style={styles.transactionAmount}>$12.50</Text>
                <Text style={styles.transactionCrypto}>0.0003 BTC</Text>
              </View>
            </View>

            <View style={styles.transactionItem}>
              <View style={styles.transactionInfo}>
                <View
                  style={[
                    styles.transactionIcon,
                    { backgroundColor: "#f3e8ff" },
                  ]}
                >
                  <FontAwesome5 name="gas-pump" size={16} color="#8b5cf6" />
                </View>
                <View>
                  <Text style={styles.transactionTitle}>Shell Gas Station</Text>
                  <Text style={styles.transactionSubtitle}>Transportation</Text>
                  <Text style={styles.transactionTime}>2 days ago</Text>
                </View>
              </View>
              <View style={styles.transactionValues}>
                <Text style={styles.transactionAmount}>$65.00</Text>
                <Text style={styles.transactionCrypto}>0.0016 BTC</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Card Features */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Card Features</Text>

          <View style={styles.featuresCard}>
            <View style={styles.featureItem}>
              <View
                style={[styles.featureIcon, { backgroundColor: "#dcfce7" }]}
              >
                <FontAwesome5 name="globe" size={16} color="#34a853" />
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>Global Acceptance</Text>
                <Text style={styles.featureSubtitle}>
                  Use anywhere Visa is accepted
                </Text>
              </View>
            </View>

            <View style={styles.featureItem}>
              <View
                style={[styles.featureIcon, { backgroundColor: "#dbeafe" }]}
              >
                <FontAwesome5 name="shield-alt" size={16} color="#1a73e8" />
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>Secure Payments</Text>
                <Text style={styles.featureSubtitle}>
                  Protected by advanced encryption
                </Text>
              </View>
            </View>

            <View style={styles.featureItem}>
              <View
                style={[styles.featureIcon, { backgroundColor: "#f3e8ff" }]}
              >
                <FontAwesome5 name="bolt" size={16} color="#8b5cf6" />
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>Instant Conversion</Text>
                <Text style={styles.featureSubtitle}>
                  Crypto converted at point of sale
                </Text>
              </View>
            </View>

            <View style={styles.featureItem}>
              <View
                style={[styles.featureIcon, { backgroundColor: "#fef3c7" }]}
              >
                <FontAwesome5 name="percentage" size={16} color="#f59e0b" />
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>No Foreign Fees</Text>
                <Text style={styles.featureSubtitle}>
                  Free international transactions
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Spending Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Spending This Month</Text>

          <View style={styles.spendingCard}>
            <View style={styles.spendingItem}>
              <View style={styles.spendingInfo}>
                <View
                  style={[styles.spendingIcon, { backgroundColor: "#dcfce7" }]}
                >
                  <FontAwesome5
                    name="shopping-cart"
                    size={16}
                    color="#34a853"
                  />
                </View>
                <Text style={styles.spendingCategory}>Shopping</Text>
              </View>
              <Text style={styles.spendingAmount}>$234.50</Text>
            </View>

            <View style={styles.spendingItem}>
              <View style={styles.spendingInfo}>
                <View
                  style={[styles.spendingIcon, { backgroundColor: "#dbeafe" }]}
                >
                  <FontAwesome5 name="utensils" size={16} color="#1a73e8" />
                </View>
                <Text style={styles.spendingCategory}>Food & Dining</Text>
              </View>
              <Text style={styles.spendingAmount}>$156.75</Text>
            </View>

            <View style={styles.spendingItem}>
              <View style={styles.spendingInfo}>
                <View
                  style={[styles.spendingIcon, { backgroundColor: "#f3e8ff" }]}
                >
                  <FontAwesome5 name="car" size={16} color="#8b5cf6" />
                </View>
                <Text style={styles.spendingCategory}>Transportation</Text>
              </View>
              <Text style={styles.spendingAmount}>$89.25</Text>
            </View>

            <View style={styles.spendingItem}>
              <View style={styles.spendingInfo}>
                <View
                  style={[styles.spendingIcon, { backgroundColor: "#fef3c7" }]}
                >
                  <FontAwesome5 name="gamepad" size={16} color="#f97316" />
                </View>
                <Text style={styles.spendingCategory}>Entertainment</Text>
              </View>
              <Text style={styles.spendingAmount}>$67.80</Text>
            </View>
          </View>
        </View>

        {/* Card Management */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Card Management</Text>

          <View style={styles.managementCard}>
            <TouchableOpacity style={styles.managementItem}>
              <View
                style={[styles.managementIcon, { backgroundColor: "#dbeafe" }]}
              >
                <FontAwesome5 name="sync-alt" size={16} color="#1a73e8" />
              </View>
              <View style={styles.managementContent}>
                <Text style={styles.managementTitle}>Auto-Reload</Text>
                <Text style={styles.managementSubtitle}>
                  Automatically add funds when low
                </Text>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color="#5f6368" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.managementItem}>
              <View
                style={[styles.managementIcon, { backgroundColor: "#dcfce7" }]}
              >
                <FontAwesome5 name="piggy-bank" size={16} color="#34a853" />
              </View>
              <View style={styles.managementContent}>
                <Text style={styles.managementTitle}>Savings Goals</Text>
                <Text style={styles.managementSubtitle}>
                  Set aside crypto for goals
                </Text>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color="#5f6368" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.managementItem}>
              <View
                style={[styles.managementIcon, { backgroundColor: "#f3e8ff" }]}
              >
                <FontAwesome5 name="chart-bar" size={16} color="#8b5cf6" />
              </View>
              <View style={styles.managementContent}>
                <Text style={styles.managementTitle}>Spending Analytics</Text>
                <Text style={styles.managementSubtitle}>
                  Track your spending patterns
                </Text>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color="#5f6368" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.managementItem}>
              <View
                style={[styles.managementIcon, { backgroundColor: "#fee2e2" }]}
              >
                <FontAwesome5 name="ban" size={16} color="#ea4335" />
              </View>
              <View style={styles.managementContent}>
                <Text style={styles.managementTitle}>Freeze Card</Text>
                <Text style={styles.managementSubtitle}>
                  Temporarily disable all transactions
                </Text>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color="#5f6368" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Security Features */}
        <View style={styles.section}>
          <View style={styles.securityCard}>
            <View style={styles.securityContent}>
              <View
                style={[styles.securityIcon, { backgroundColor: "#dcfce7" }]}
              >
                <FontAwesome5 name="shield-alt" size={16} color="#34a853" />
              </View>
              <View style={styles.securityText}>
                <Text style={styles.securityTitle}>Bank-Level Security</Text>
                <Text style={styles.securityDescription}>
                  Your debit card is protected by the same security standards as
                  traditional banks, with real-time fraud monitoring and instant
                  transaction alerts.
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
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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
  addButton: {
    backgroundColor: "#ffffff",
    borderRadius: 50,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  cardContainer: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  card: {
    borderRadius: 24,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  cardTitle: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: 18,
  },
  balanceSection: {
    marginBottom: 24,
  },
  balanceLabel: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
    marginBottom: 8,
  },
  balanceAmount: {
    color: "#ffffff",
    fontSize: 32,
    fontWeight: "bold",
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  cardNumberLabel: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 12,
    marginBottom: 4,
  },
  cardNumber: {
    color: "#ffffff",
    fontFamily: "monospace",
    fontSize: 18,
  },
  expirySection: {
    alignItems: "flex-end",
  },
  expiryLabel: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 12,
    marginBottom: 4,
  },
  expiryDate: {
    color: "#ffffff",
    fontFamily: "monospace",
    fontSize: 16,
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
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 16,
  },
  viewAllText: {
    color: "#1a73e8",
    fontWeight: "500",
    fontSize: 14,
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
  controlItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  controlIcon: {
    borderRadius: 50,
    padding: 12,
    marginRight: 16,
  },
  controlContent: {
    flex: 1,
  },
  controlTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  controlSubtitle: {
    color: "#6b7280",
    marginTop: 2,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  quickActionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  quickActionButton: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    flex: 1,
    marginRight: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  quickActionIcon: {
    borderRadius: 50,
    padding: 16,
    marginBottom: 12,
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  quickActionSubtext: {
    fontSize: 12,
    color: "#6b7280",
    marginTop: 4,
  },
  transactionsCard: {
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
  transactionItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  transactionInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  transactionIcon: {
    borderRadius: 50,
    padding: 12,
    marginRight: 16,
  },
  transactionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  transactionSubtitle: {
    color: "#6b7280",
    fontSize: 14,
  },
  transactionTime: {
    color: "#9ca3af",
    fontSize: 12,
  },
  transactionValues: {
    alignItems: "flex-end",
  },
  transactionAmount: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  transactionCrypto: {
    color: "#6b7280",
    fontSize: 14,
  },
  featuresCard: {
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
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  featureIcon: {
    borderRadius: 50,
    padding: 12,
    marginRight: 16,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  featureSubtitle: {
    color: "#6b7280",
    marginTop: 2,
  },
  spendingCard: {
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
  spendingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  spendingInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  spendingIcon: {
    borderRadius: 50,
    padding: 8,
    marginRight: 12,
  },
  spendingCategory: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  spendingAmount: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
  },
  managementCard: {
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
  managementItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  managementIcon: {
    borderRadius: 50,
    padding: 12,
    marginRight: 16,
  },
  managementContent: {
    flex: 1,
  },
  managementTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  managementSubtitle: {
    color: "#6b7280",
    marginTop: 2,
  },
  securityCard: {
    backgroundColor: "#dcfce7",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#bbf7d0",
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
    color: "#374151",
    lineHeight: 20,
  },
});
