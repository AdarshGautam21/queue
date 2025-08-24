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

export default function AssetsScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const [sortBy, setSortBy] = useState("value"); // value, name, change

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

  const assets = [
    {
      name: "Bitcoin",
      symbol: "BTC",
      icon: "bitcoin",
      iconColor: "#f59e0b",
      iconBg: "#fef3c7",
      value: "$1,847.32",
      amount: "0.042 BTC",
      change: "+8.2%",
      changeType: "up",
      price: "$43,980.50",
    },
    {
      name: "Ethereum",
      symbol: "ETH", 
      icon: "ethereum",
      iconColor: "#6366f1",
      iconBg: "#e0e7ff",
      value: "$1,000.00",
      amount: "0.58 ETH",
      change: "-2.1%",
      changeType: "down",
      price: "$1,724.30",
    },
    {
      name: "USD Coin",
      symbol: "USDC",
      icon: "dollar-sign",
      iconColor: "#34a853",
      iconBg: "#dcfce7",
      value: "$500.00",
      amount: "500.00 USDC",
      change: "+0.1%",
      changeType: "up",
      price: "$1.00",
    },
    {
      name: "Cardano",
      symbol: "ADA",
      icon: "coins",
      iconColor: "#8b5cf6",
      iconBg: "#f3e8ff",
      value: "$250.50",
      amount: "625.12 ADA",
      change: "+5.4%",
      changeType: "up",
      price: "$0.40",
    },
    {
      name: "Solana",
      symbol: "SOL",
      icon: "sun",
      iconColor: "#06b6d4",
      iconBg: "#cffafe",
      value: "$180.75",
      amount: "3.25 SOL",
      change: "-1.8%",
      changeType: "down",
      price: "$55.61",
    },
    {
      name: "Polygon",
      symbol: "MATIC",
      icon: "gem",
      iconColor: "#ec4899",
      iconBg: "#fce7f3",
      value: "$120.00",
      amount: "150.00 MATIC",
      change: "+3.7%",
      changeType: "up",
      price: "$0.80",
    },
  ];

  const totalValue = assets.reduce((sum, asset) => {
    return sum + parseFloat(asset.value.replace("$", "").replace(",", ""));
  }, 0);

  const sortedAssets = [...assets].sort((a, b) => {
    switch (sortBy) {
      case "value":
        return parseFloat(b.value.replace("$", "").replace(",", "")) - 
               parseFloat(a.value.replace("$", "").replace(",", ""));
      case "name":
        return a.name.localeCompare(b.name);
      case "change":
        return parseFloat(b.change.replace("%", "")) - 
               parseFloat(a.change.replace("%", ""));
      default:
        return 0;
    }
  });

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
        <Text style={styles.headerTitle}>Your Assets</Text>
        <TouchableOpacity style={styles.searchButton}>
          <FontAwesome5 name="search" size={20} color="#1a73e8" />
        </TouchableOpacity>
      </Animated.View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Portfolio Overview */}
        <Animated.View 
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }
          ]}
        >
          <View style={styles.portfolioCard}>
            <Text style={styles.portfolioLabel}>Total Portfolio Value</Text>
            <Text style={styles.portfolioValue}>${totalValue.toLocaleString()}</Text>
            <View style={styles.portfolioTrend}>
              <FontAwesome5 name="trending-up" size={16} color="#34a853" />
              <Text style={styles.portfolioTrendText}>+$247.32 (6.8%) Today</Text>
            </View>
          </View>
        </Animated.View>

        {/* Sort Options */}
        <Animated.View 
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }
          ]}
        >
          <View style={styles.sortContainer}>
            <Text style={styles.sortLabel}>Sort by:</Text>
            <View style={styles.sortButtons}>
              {[
                { key: "value", label: "Value" },
                { key: "name", label: "Name" },
                { key: "change", label: "Change" },
              ].map((option) => (
                <TouchableOpacity
                  key={option.key}
                  style={[
                    styles.sortButton,
                    sortBy === option.key && styles.sortButtonActive,
                  ]}
                  onPress={() => setSortBy(option.key)}
                >
                  <Text
                    style={[
                      styles.sortButtonText,
                      sortBy === option.key && styles.sortButtonTextActive,
                    ]}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </Animated.View>

        {/* Assets List */}
        <Animated.View 
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }
          ]}
        >
          {sortedAssets.map((asset, index) => (
            <TouchableOpacity key={asset.symbol} style={styles.assetCard}>
              <View style={styles.assetHeader}>
                <View style={styles.assetInfo}>
                  <View style={[styles.assetIcon, { backgroundColor: asset.iconBg }]}>
                    <FontAwesome5 name={asset.icon} size={24} color={asset.iconColor} />
                  </View>
                  <View>
                    <Text style={styles.assetName}>{asset.name}</Text>
                    <Text style={styles.assetSymbol}>{asset.symbol}</Text>
                    <Text style={styles.assetPrice}>{asset.price}</Text>
                  </View>
                </View>
                <View style={styles.assetValues}>
                  <Text style={styles.assetValue}>{asset.value}</Text>
                  <Text style={styles.assetAmount}>{asset.amount}</Text>
                  <View style={styles.assetChange}>
                    <FontAwesome5 
                      name={asset.changeType === "up" ? "trending-up" : "trending-down"} 
                      size={12} 
                      color={asset.changeType === "up" ? "#34a853" : "#ea4335"} 
                    />
                    <Text 
                      style={[
                        styles.assetChangeText,
                        { color: asset.changeType === "up" ? "#34a853" : "#ea4335" }
                      ]}
                    >
                      {asset.change}
                    </Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* Action Buttons */}
        <Animated.View 
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }
          ]}
        >
          <View style={styles.actionsContainer}>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => router.push('/add-money')}
            >
              <FontAwesome5 name="plus" size={20} color="#ffffff" />
              <Text style={styles.actionButtonText}>Buy More</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.actionButton, styles.actionButtonSecondary]}
              onPress={() => router.push('/send')}
            >
              <FontAwesome5 name="exchange-alt" size={20} color="#1a73e8" />
              <Text style={[styles.actionButtonText, styles.actionButtonTextSecondary]}>
                Trade
              </Text>
            </TouchableOpacity>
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
  searchButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  portfolioCard: {
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 28,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  portfolioLabel: {
    fontSize: 16,
    color: "#6b7280",
    fontWeight: "500",
    marginBottom: 8,
  },
  portfolioValue: {
    fontSize: 36,
    fontWeight: "900",
    color: "#111827",
    marginBottom: 12,
    textShadowColor: "rgba(0,0,0,0.1)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: -1,
  },
  portfolioTrend: {
    flexDirection: "row",
    alignItems: "center",
  },
  portfolioTrendText: {
    fontSize: 15,
    color: "#34a853",
    fontWeight: "600",
    marginLeft: 8,
  },
  sortContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sortLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  sortButtons: {
    flexDirection: "row",
    gap: 8,
  },
  sortButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#f3f4f6",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  sortButtonActive: {
    backgroundColor: "#1a73e8",
    borderColor: "#1a73e8",
  },
  sortButtonText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#6b7280",
  },
  sortButtonTextActive: {
    color: "#ffffff",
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
  },
  assetInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  assetIcon: {
    borderRadius: 50,
    padding: 16,
    marginRight: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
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
    fontSize: 14,
    fontWeight: "500",
    marginTop: 2,
  },
  assetPrice: {
    color: "#9ca3af",
    fontSize: 12,
    marginTop: 2,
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
    marginTop: 2,
  },
  assetChange: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  assetChangeText: {
    fontSize: 12,
    fontWeight: "500",
    marginLeft: 4,
  },
  actionsContainer: {
    flexDirection: "row",
    gap: 16,
  },
  actionButton: {
    flex: 1,
    backgroundColor: "#1a73e8",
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
  actionButtonSecondary: {
    backgroundColor: "#ffffff",
    borderWidth: 2,
    borderColor: "#1a73e8",
  },
  actionButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
    marginLeft: 8,
  },
  actionButtonTextSecondary: {
    color: "#1a73e8",
  },
});
