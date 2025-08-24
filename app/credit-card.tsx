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

export default function CreditCardScreen() {
  const [creditLimit] = useState("5,000.00");
  const [availableCredit] = useState("4,234.50");
  const [currentBalance] = useState("765.50");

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
              <Text style={styles.headerTitle}>Credit Card</Text>
              <Text style={styles.headerSubtitle}>
                Build credit with crypto rewards
              </Text>
            </View>
            <TouchableOpacity style={styles.addButton}>
              <FontAwesome5 name="credit-card" size={20} color="#1a73e8" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Credit Card */}
        <View style={styles.cardContainer}>
          <LinearGradient
            colors={["#8b5cf6", "#a855f7", "#c084fc"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.card}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Queue Credit</Text>
              <FontAwesome5 name="cc-mastercard" size={24} color="white" />
            </View>

            <View style={styles.balanceSection}>
              <Text style={styles.balanceLabel}>Available Credit</Text>
              <Text style={styles.balanceAmount}>${availableCredit}</Text>
              <Text style={styles.balanceSubtext}>of ${creditLimit} limit</Text>
            </View>

            <View style={styles.cardFooter}>
              <View>
                <Text style={styles.cardNumberLabel}>Card Number</Text>
                <Text style={styles.cardNumber}>•••• •••• •••• 5678</Text>
              </View>
              <View style={styles.expirySection}>
                <Text style={styles.expiryLabel}>Current Balance</Text>
                <Text style={styles.expiryDate}>${currentBalance}</Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Credit Overview */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Credit Overview</Text>

          <View style={styles.overviewCard}>
            <View style={styles.overviewItem}>
              <Text style={styles.overviewLabel}>Current Balance</Text>
              <Text style={styles.overviewValue}>${currentBalance}</Text>
            </View>

            <View style={styles.overviewItem}>
              <Text style={styles.overviewLabel}>Available Credit</Text>
              <Text style={styles.overviewValueAvailable}>
                ${availableCredit}
              </Text>
            </View>

            <View style={styles.overviewItem}>
              <Text style={styles.overviewLabel}>Credit Limit</Text>
              <Text style={styles.overviewValueLimit}>${creditLimit}</Text>
            </View>

            <View style={styles.overviewItem}>
              <Text style={styles.overviewLabel}>Next Payment Due</Text>
              <Text style={styles.overviewValueLimit}>Dec 15, 2024</Text>
            </View>

            <View style={styles.overviewItem}>
              <Text style={styles.overviewLabel}>Minimum Payment</Text>
              <Text style={styles.overviewValueLimit}>$25.00</Text>
            </View>
          </View>
        </View>

        {/* Rewards Program */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Crypto Rewards</Text>

          <View style={styles.rewardsCard}>
            <View style={styles.rewardsHeader}>
              <View
                style={[styles.rewardsIcon, { backgroundColor: "#f3e8ff" }]}
              >
                <FontAwesome5 name="star" size={20} color="#8b5cf6" />
              </View>
              <View style={styles.rewardsContent}>
                <Text style={styles.rewardsTitle}>Earn 2% Back in Bitcoin</Text>
                <Text style={styles.rewardsSubtitle}>
                  On all purchases, paid monthly
                </Text>
              </View>
            </View>

            <View style={styles.rewardsDetails}>
              <View style={styles.rewardsRow}>
                <Text style={styles.rewardsLabel}>
                  This Month&apos;s Rewards
                </Text>
                <Text style={styles.rewardsAmount}>0.0023 BTC</Text>
              </View>
              <View style={styles.rewardsRow}>
                <Text style={styles.rewardsLabel}>Total Earned</Text>
                <Text style={styles.rewardsTotal}>0.0156 BTC</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Payment Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Options</Text>

          <View style={styles.paymentCard}>
            <TouchableOpacity style={styles.paymentOption}>
              <View
                style={[styles.paymentIcon, { backgroundColor: "#dcfce7" }]}
              >
                <FontAwesome5
                  name="money-bill-wave"
                  size={16}
                  color="#34a853"
                />
              </View>
              <View style={styles.paymentContent}>
                <Text style={styles.paymentTitle}>Pay with Crypto</Text>
                <Text style={styles.paymentSubtitle}>
                  Use your crypto balance directly
                </Text>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color="#5f6368" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.paymentOption}>
              <View
                style={[styles.paymentIcon, { backgroundColor: "#dbeafe" }]}
              >
                <FontAwesome5 name="university" size={16} color="#1a73e8" />
              </View>
              <View style={styles.paymentContent}>
                <Text style={styles.paymentTitle}>Bank Transfer</Text>
                <Text style={styles.paymentSubtitle}>
                  Pay from your bank account
                </Text>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color="#5f6368" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.paymentOption}>
              <View
                style={[styles.paymentIcon, { backgroundColor: "#f3e8ff" }]}
              >
                <FontAwesome5 name="calendar-alt" size={16} color="#8b5cf6" />
              </View>
              <View style={styles.paymentContent}>
                <Text style={styles.paymentTitle}>AutoPay Setup</Text>
                <Text style={styles.paymentSubtitle}>Never miss a payment</Text>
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
                <FontAwesome5 name="credit-card" size={20} color="#34a853" />
              </View>
              <Text style={styles.quickActionText}>Make Payment</Text>
              <Text style={styles.quickActionSubtext}>Pay your balance</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.quickActionButton}>
              <View
                style={[styles.quickActionIcon, { backgroundColor: "#dbeafe" }]}
              >
                <FontAwesome5
                  name="file-invoice-dollar"
                  size={20}
                  color="#1a73e8"
                />
              </View>
              <Text style={styles.quickActionText}>View Statement</Text>
              <Text style={styles.quickActionSubtext}>Monthly summary</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Credit Building */}
        <View style={styles.section}>
          <View style={styles.creditBuildingCard}>
            <View style={styles.creditBuildingContent}>
              <View
                style={[
                  styles.creditBuildingIcon,
                  { backgroundColor: "#dbeafe" },
                ]}
              >
                <FontAwesome5 name="chart-line" size={16} color="#1a73e8" />
              </View>
              <View style={styles.creditBuildingText}>
                <Text style={styles.creditBuildingTitle}>
                  Build Your Credit Score
                </Text>
                <Text style={styles.creditBuildingDescription}>
                  Use your Queue Credit Card responsibly to build credit history
                  while earning crypto rewards.
                </Text>
                <TouchableOpacity style={styles.learnMoreButton}>
                  <Text style={styles.learnMoreText}>Learn More</Text>
                </TouchableOpacity>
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
  balanceSubtext: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
    marginTop: 4,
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 16,
  },
  overviewCard: {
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
  overviewItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  overviewLabel: {
    color: "#6b7280",
    fontSize: 14,
  },
  overviewValue: {
    color: "#111827",
    fontSize: 18,
    fontWeight: "bold",
  },
  overviewValueAvailable: {
    color: "#34a853",
    fontSize: 18,
    fontWeight: "bold",
  },
  overviewValueLimit: {
    color: "#111827",
    fontSize: 16,
    fontWeight: "500",
  },
  rewardsCard: {
    backgroundColor: "#faf5ff",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#e9d5ff",
  },
  rewardsHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  rewardsIcon: {
    borderRadius: 50,
    padding: 12,
    marginRight: 16,
  },
  rewardsContent: {
    flex: 1,
  },
  rewardsTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 4,
  },
  rewardsSubtitle: {
    color: "#6b7280",
  },
  rewardsDetails: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
  },
  rewardsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  rewardsLabel: {
    color: "#6b7280",
    fontSize: 14,
  },
  rewardsAmount: {
    color: "#8b5cf6",
    fontSize: 16,
    fontWeight: "bold",
  },
  rewardsTotal: {
    color: "#111827",
    fontSize: 16,
    fontWeight: "bold",
  },
  paymentCard: {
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
  paymentOption: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  paymentIcon: {
    borderRadius: 50,
    padding: 12,
    marginRight: 16,
  },
  paymentContent: {
    flex: 1,
  },
  paymentTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  paymentSubtitle: {
    color: "#6b7280",
    marginTop: 2,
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
  creditBuildingCard: {
    backgroundColor: "#eff6ff",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#bfdbfe",
  },
  creditBuildingContent: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  creditBuildingIcon: {
    borderRadius: 50,
    padding: 8,
    marginRight: 16,
    marginTop: 2,
  },
  creditBuildingText: {
    flex: 1,
  },
  creditBuildingTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 8,
  },
  creditBuildingDescription: {
    color: "#374151",
    lineHeight: 20,
    marginBottom: 16,
  },
  learnMoreButton: {
    backgroundColor: "#2563eb",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignSelf: "flex-start",
  },
  learnMoreText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },
});
