import { FontAwesome5 } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
} from "react-native";

export default function SwapScreen() {
  const [fromToken] = useState("BTC");
  const [toToken] = useState("ETH");
  const [fromAmount, setFromAmount] = useState("0.042");
  const [toAmount, setToAmount] = useState("0.58");

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Swap</Text>
          <Text style={styles.headerSubtitle}>
            Exchange one cryptocurrency for another
          </Text>
        </View>

        {/* Swap Card */}
        <View style={styles.swapContainer}>
          <View style={styles.swapCard}>
            {/* From Token */}
            <View style={styles.tokenSection}>
              <Text style={styles.tokenLabel}>From</Text>
              <View style={styles.tokenInput}>
                <View style={styles.tokenHeader}>
                  <View style={styles.tokenInfo}>
                    <View style={[styles.tokenIcon, { backgroundColor: '#fef3c7' }]}>
                      <FontAwesome5 name="bitcoin" size={20} color="#f7931a" />
                    </View>
                    <Text style={styles.tokenName}>{fromToken}</Text>
                  </View>
                  <TouchableOpacity style={styles.dropdownButton}>
                    <FontAwesome5 name="chevron-down" size={16} color="#5f6368" />
                  </TouchableOpacity>
                </View>
                <TextInput
                  value={fromAmount}
                  onChangeText={setFromAmount}
                  style={styles.amountInput}
                  placeholder="0.0"
                  keyboardType="numeric"
                />
                <Text style={styles.balanceText}>Balance: 0.042 BTC</Text>
              </View>
            </View>

            {/* Swap Arrow */}
            <View style={styles.swapArrow}>
              <View style={styles.swapArrowButton}>
                <FontAwesome5 name="exchange-alt" size={16} color="#1a73e8" />
              </View>
            </View>

            {/* To Token */}
            <View style={styles.tokenSection}>
              <Text style={styles.tokenLabel}>To</Text>
              <View style={styles.tokenInput}>
                <View style={styles.tokenHeader}>
                  <View style={styles.tokenInfo}>
                    <View style={[styles.tokenIcon, { backgroundColor: '#e0e7ff' }]}>
                      <FontAwesome5 name="ethereum" size={20} color="#6366f1" />
                    </View>
                    <Text style={styles.tokenName}>{toToken}</Text>
                  </View>
                  <TouchableOpacity style={styles.dropdownButton}>
                    <FontAwesome5 name="chevron-down" size={16} color="#5f6368" />
                  </TouchableOpacity>
                </View>
                <TextInput
                  value={toAmount}
                  onChangeText={setToAmount}
                  style={styles.amountInput}
                  placeholder="0.0"
                  keyboardType="numeric"
                />
                <Text style={styles.balanceText}>Balance: 0.58 ETH</Text>
              </View>
            </View>

            {/* Swap Button */}
            <TouchableOpacity style={styles.swapButton}>
              <LinearGradient
                colors={["#1a73e8", "#4285f4"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.swapButtonGradient}
              >
                <Text style={styles.swapButtonText}>Swap Now</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        {/* Swap Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Swap Details</Text>
          
          <View style={styles.detailsCard}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Exchange Rate</Text>
              <Text style={styles.detailValue}>1 BTC = 13.8 ETH</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Network Fee</Text>
              <Text style={styles.detailValue}>0.0001 BTC</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Slippage</Text>
              <Text style={styles.detailValue}>0.5%</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Minimum Received</Text>
              <Text style={styles.detailValue}>0.57 ETH</Text>
            </View>
          </View>
        </View>

        {/* Popular Pairs */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular Pairs</Text>
          
          <View style={styles.pairsContainer}>
            <TouchableOpacity style={styles.pairButton}>
              <View style={styles.pairInfo}>
                <View style={[styles.pairIcon, { backgroundColor: '#fef3c7' }]}>
                  <FontAwesome5 name="bitcoin" size={16} color="#f7931a" />
                </View>
                <Text style={styles.pairText}>BTC → ETH</Text>
              </View>
              <FontAwesome5 name="chevron-right" size={14} color="#5f6368" />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.pairButton}>
              <View style={styles.pairInfo}>
                <View style={[styles.pairIcon, { backgroundColor: '#e0e7ff' }]}>
                  <FontAwesome5 name="ethereum" size={16} color="#6366f1" />
                </View>
                <Text style={styles.pairText}>ETH → USDC</Text>
              </View>
              <FontAwesome5 name="chevron-right" size={14} color="#5f6368" />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.pairButton}>
              <View style={styles.pairInfo}>
                <View style={[styles.pairIcon, { backgroundColor: '#dcfce7' }]}>
                  <FontAwesome5 name="dollar-sign" size={16} color="#34a853" />
                </View>
                <Text style={styles.pairText}>USDC → BTC</Text>
              </View>
              <FontAwesome5 name="chevron-right" size={14} color="#5f6368" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Need Help */}
        <View style={styles.section}>
          <View style={styles.helpCard}>
            <View style={styles.helpContent}>
              <View style={[styles.helpIcon, { backgroundColor: '#dbeafe' }]}>
                <FontAwesome5 name="question-circle" size={20} color="#1a73e8" />
              </View>
              <View style={styles.helpText}>
                <Text style={styles.helpTitle}>Need Help?</Text>
                <Text style={styles.helpSubtitle}>
                  Our support team is here to help with any questions
                </Text>
              </View>
            </View>
            <TouchableOpacity style={styles.helpButton}>
              <Text style={styles.helpButtonText}>Contact Support</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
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
    fontWeight: 'bold',
    color: '#111827',
  },
  headerSubtitle: {
    color: '#6b7280',
    marginTop: 4,
  },
  swapContainer: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  swapCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  tokenSection: {
    marginBottom: 24,
  },
  tokenLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 12,
  },
  tokenInput: {
    backgroundColor: '#f9fafb',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  tokenHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  tokenInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tokenIcon: {
    borderRadius: 50,
    padding: 12,
    marginRight: 12,
  },
  tokenName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  dropdownButton: {
    backgroundColor: '#ffffff',
    borderRadius: 50,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  amountInput: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  balanceText: {
    fontSize: 14,
    color: '#6b7280',
  },
  swapArrow: {
    alignItems: 'center',
    marginVertical: 16,
  },
  swapArrowButton: {
    backgroundColor: '#ffffff',
    borderRadius: 50,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
    borderWidth: 2,
    borderColor: '#e5e7eb',
  },
  swapButton: {
    marginTop: 16,
  },
  swapButtonGradient: {
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  swapButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  detailsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  detailLabel: {
    color: '#6b7280',
    fontSize: 14,
  },
  detailValue: {
    color: '#111827',
    fontSize: 14,
    fontWeight: '500',
  },
  pairsContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  pairButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  pairInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pairIcon: {
    borderRadius: 50,
    padding: 8,
    marginRight: 12,
  },
  pairText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  helpCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  helpContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  helpIcon: {
    borderRadius: 50,
    padding: 8,
    marginRight: 16,
    marginTop: 2,
  },
  helpText: {
    flex: 1,
  },
  helpTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  helpSubtitle: {
    color: '#6b7280',
    lineHeight: 20,
  },
  helpButton: {
    backgroundColor: '#1a73e8',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignSelf: 'flex-start',
  },
  helpButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
});
