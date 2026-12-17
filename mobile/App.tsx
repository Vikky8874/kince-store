import React, { useEffect, useState } from "react";
import { SafeAreaView, ScrollView, Text, View, RefreshControl, TouchableOpacity, Linking, StyleSheet } from "react-native";
import { GlassTabBar, TabKey } from "./src/components/GlassTabBar";
import { apiFetch } from "./src/services/api";

const SUPPORT_EMAIL = process.env.EXPO_PUBLIC_SUPPORT_EMAIL || "";

export default function App() {
  const [tab, setTab] = useState<TabKey>("Home");
  const [products, setProducts] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadProducts = async () => {
    setRefreshing(true);
    try {
      const data = await apiFetch("/product?limit=12");
      if (data.success) setProducts(data.products || []);
    } catch {
      // Offline / dev fallback
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.ambientOrbTop} />
      <View style={styles.ambientOrbBottom} />
      <ScrollView
        contentContainerStyle={styles.scroll}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadProducts} />}
      >
        <Text style={styles.title}>{tab}</Text>
        <Text style={styles.subtitle}>Demo store: no real payments</Text>
        {tab === "Profile" ? (
          <View style={styles.grid}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Help &amp; Support</Text>
              <Text style={styles.subtitle}>Need help with an order or the app?</Text>
              {SUPPORT_EMAIL ? (
                <TouchableOpacity onPress={() => Linking.openURL(`mailto:${SUPPORT_EMAIL}`)}>
                  <Text style={styles.cardPrice}>Email Support</Text>
                </TouchableOpacity>
              ) : null}
            </View>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>About the App</Text>
              <Text style={styles.subtitle}>Version 1.0.0 • Built by [Your Name]</Text>
            </View>
          </View>
        ) : (
          <View style={styles.grid}>
            {products.map((p) => (
              <View key={p._id} style={styles.card}>
                <Text style={styles.cardTitle}>{p.name}</Text>
                <Text style={styles.cardPrice}>₹{p.price}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
      <GlassTabBar active={tab} onSelect={setTab} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#eef2ff" },
  ambientOrbTop: {
    position: "absolute",
    top: -60,
    left: -40,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: "rgba(56, 189, 248, 0.25)",
  },
  ambientOrbBottom: {
    position: "absolute",
    bottom: 40,
    right: -40,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: "rgba(168, 85, 247, 0.2)",
  },
  scroll: { padding: 20, paddingBottom: 100 },
  title: { fontSize: 28, fontWeight: "700", color: "#1d1d1f" },
  subtitle: { fontSize: 12, color: "#6e6e73", marginBottom: 16 },
  grid: { gap: 12 },
  card: { backgroundColor: "#ffffff", borderRadius: 20, padding: 16 },
  cardTitle: { fontSize: 16, fontWeight: "600", color: "#1d1d1f" },
  cardPrice: { fontSize: 14, color: "#0071e3", marginTop: 4 },
});
