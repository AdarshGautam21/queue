import { FontAwesome5 } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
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

export default function ActivityScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const [filter, setFilter] = useState("all"); // all, sent, received, trades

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

  const transactions = [
    {
      id: "1",
      type: "received",
      title: "Received BTC",
      subtitle: "From: 0x1234...5678",
      time: "2 hours ago",
      amount: "+0.005 BTC",
      value: "$210.50",
      icon: "arrow-down",
      iconColor: "#34a853",
      iconBg: "#dcfce7",
      status: "completed",
    },
    {
      id: "2",
      type: "sent",
      title: "Sent ETH",
      subtitle: "To: 0x8765...4321",
      time: "1 day ago",
      amount: "-0.1 ETH",
      value: "$172.30",
      icon: "arrow-up",
      iconColor: "#ea4335",
      iconBg: "#fee2e2",
      status: "completed",
    },
    {
      id: "3",
      type: "trade",
      title: "Swapped USDC → BTC",
      subtitle: "Via DEX Protocol",
      time: "2 days ago",
      amount: "≈ 0.002 BTC",
      value: "$100.00",
      icon: "exchange-alt",
      iconColor: "#8b5cf6",
      iconBg: "#f3e8ff",
      status: "completed",
    },
    {
      id: "4",
      type: "received",
      title: "Received USDC",
      subtitle: "From: Coinbase",
      time: "3 days ago",
      amount: "+500 USDC",
      value: "$500.00",
      icon: "arrow-down",
      iconColor: "#34a853",
      iconBg: "#dcfce7",
      status: "completed",
    },
    {
      id: "5",
      type: "sent",
      title: "Sent ADA",
      subtitle: "To: 0x9876...1234",
      time: "5 days ago",
      amount: "-100 ADA",
      value: "$40.25",
      icon: "arrow-up",
      iconColor: "#ea4335",
      iconBg: "#fee2e2",
      status: "completed",
    },
    {
      id: "6",
      type: "trade",
      title: "Swapped ETH → SOL",
      subtitle: "Via Jupiter Aggregator",
      time: "1 week ago",
      amount: "≈ 2.5 SOL",
      value: "$125.75",
      icon: "exchange-alt",
      iconColor: "#8b5cf6",
      iconBg: "#f3e8ff",
      status: "completed",
    },
    {
      id: "7",
      type: "received",
      title: "Received BTC",
      subtitle: "From: 0x2468...1357",
      time: "1 week ago",
      amount: "+0.01 BTC",
      value: "$435.80",
      icon: "arrow-down",
      iconColor: "#34a853",
      iconBg: "#dcfce7",
      status: "completed",
    },
    {
      id: "8",
      type: "sent",
      title: "Sent MATIC",
      subtitle: "To: 0x1357...2468",
      time: "2 weeks ago",
      amount: "-75 MATIC",
      value: "$60.00",
      icon: "arrow-up",
      iconColor: "#ea4335",
      iconBg: "#fee2e2",
      status: "pending",
    },
  ];

  const filteredTransactions = transactions.filter((tx) => {
    if (filter === "all") return true;
    if (filter === "trades") return tx.type === "trade";
    return tx.type === filter;
  });

  const getStatusColor = (status: string) => {
    return status === "completed" ? "#34a853" : "#f59e0b";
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
        <Text style={styles.headerTitle}>Transaction History</Text>
        <TouchableOpacity style={styles.filterButton}>
          <FontAwesome5 name="filter" size={20} color="#1a73e8" />
        </TouchableOpacity>
      </Animated.View>

      {/* Filter Tabs */}
      <Animated.View
        style={[
          styles.filtersContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {[
            { key: "all", label: "All", count: transactions.length },
            {
              key: "received",
              label: "Received",
              count: transactions.filter((tx) => tx.type === "received").length,
            },
            {
              key: "sent",
              label: "Sent",
              count: transactions.filter((tx) => tx.type === "sent").length,
            },
            {
              key: "trades",
              label: "Trades",
              count: transactions.filter((tx) => tx.type === "trade").length,
            },
          ].map((tab) => (
            <TouchableOpacity
              key={tab.key}
              style={[
                styles.filterTab,
                filter === tab.key && styles.filterTabActive,
              ]}
              onPress={() => setFilter(tab.key)}
            >
              <Text
                style={[
                  styles.filterTabText,
                  filter === tab.key && styles.filterTabTextActive,
                ]}
              >
                {tab.label}
              </Text>
              <View
                style={[
                  styles.filterTabBadge,
                  filter === tab.key && styles.filterTabBadgeActive,
                ]}
              >
                <Text
                  style={[
                    styles.filterTabBadgeText,
                    filter === tab.key && styles.filterTabBadgeTextActive,
                  ]}
                >
                  {tab.count}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Animated.View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Transactions List */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          {filteredTransactions.map((transaction, index) => (
            <TouchableOpacity
              key={transaction.id}
              style={styles.transactionCard}
            >
              <View style={styles.transactionContent}>
                <View style={styles.transactionInfo}>
                  <View
                    style={[
                      styles.transactionIcon,
                      { backgroundColor: transaction.iconBg },
                    ]}
                  >
                    <FontAwesome5
                      name={transaction.icon}
                      size={20}
                      color={transaction.iconColor}
                    />
                  </View>
                  <View style={styles.transactionDetails}>
                    <Text style={styles.transactionTitle}>
                      {transaction.title}
                    </Text>
                    <Text style={styles.transactionSubtitle}>
                      {transaction.subtitle}
                    </Text>
                    <View style={styles.transactionMeta}>
                      <Text style={styles.transactionTime}>
                        {transaction.time}
                      </Text>
                      <View style={styles.statusContainer}>
                        <View
                          style={[
                            styles.statusDot,
                            {
                              backgroundColor: getStatusColor(
                                transaction.status
                              ),
                            },
                          ]}
                        />
                        <Text
                          style={[
                            styles.statusText,
                            { color: getStatusColor(transaction.status) },
                          ]}
                        >
                          {transaction.status}
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
                <View style={styles.transactionValues}>
                  <Text
                    style={[
                      styles.transactionAmount,
                      {
                        color:
                          transaction.type === "received"
                            ? "#34a853"
                            : transaction.type === "sent"
                            ? "#ea4335"
                            : "#8b5cf6",
                      },
                    ]}
                  >
                    {transaction.amount}
                  </Text>
                  <Text style={styles.transactionValue}>
                    {transaction.value}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* Load More Button */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <TouchableOpacity style={styles.loadMoreButton}>
            <FontAwesome5 name="plus" size={16} color="#1a73e8" />
            <Text style={styles.loadMoreText}>Load More Transactions</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Export Options */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.exportCard}>
            <View style={styles.exportHeader}>
              <FontAwesome5 name="download" size={20} color="#1a73e8" />
              <Text style={styles.exportTitle}>Export Transaction History</Text>
            </View>
            <Text style={styles.exportSubtitle}>
              Download your transaction history for tax reporting or record
              keeping
            </Text>
            <View style={styles.exportButtons}>
              <TouchableOpacity style={styles.exportButton}>
                <FontAwesome5 name="file-csv" size={16} color="#34a853" />
                <Text style={styles.exportButtonText}>CSV</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.exportButton}>
                <FontAwesome5 name="file-pdf" size={16} color="#ea4335" />
                <Text style={styles.exportButtonText}>PDF</Text>
              </TouchableOpacity>
            </View>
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
  filterButton: {
    padding: 8,
  },
  filtersContainer: {
    backgroundColor: "#ffffff",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  filterTab: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 12,
    borderRadius: 20,
    backgroundColor: "#f3f4f6",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  filterTabActive: {
    backgroundColor: "#1a73e8",
    borderColor: "#1a73e8",
  },
  filterTabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6b7280",
    marginRight: 8,
  },
  filterTabTextActive: {
    color: "#ffffff",
  },
  filterTabBadge: {
    backgroundColor: "#e5e7eb",
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    minWidth: 24,
    alignItems: "center",
  },
  filterTabBadgeActive: {
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  filterTabBadgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6b7280",
  },
  filterTabBadgeTextActive: {
    color: "#ffffff",
  },
  scrollView: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  transactionCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 20,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  transactionContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  transactionInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  transactionIcon: {
    borderRadius: 50,
    padding: 14,
    marginRight: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    letterSpacing: -0.2,
    textShadowColor: "rgba(0,0,0,0.05)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  transactionSubtitle: {
    color: "#6b7280",
    fontSize: 14,
    marginTop: 2,
    fontWeight: "500",
  },
  transactionMeta: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 6,
  },
  transactionTime: {
    color: "#9ca3af",
    fontSize: 12,
    fontWeight: "500",
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  transactionValues: {
    alignItems: "flex-end",
  },
  transactionAmount: {
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: -0.2,
    textShadowColor: "rgba(0,0,0,0.05)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  transactionValue: {
    color: "#6b7280",
    fontSize: 14,
    marginTop: 2,
    fontWeight: "500",
  },
  loadMoreButton: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 2,
    borderColor: "#1a73e8",
  },
  loadMoreText: {
    color: "#1a73e8",
    fontSize: 16,
    fontWeight: "700",
    marginLeft: 8,
  },
  exportCard: {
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
  exportHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  exportTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginLeft: 12,
    letterSpacing: -0.2,
  },
  exportSubtitle: {
    color: "#6b7280",
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 20,
  },
  exportButtons: {
    flexDirection: "row",
    gap: 12,
  },
  exportButton: {
    flex: 1,
    backgroundColor: "#f8fafc",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  exportButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
    marginLeft: 8,
  },
});
