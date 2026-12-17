import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { BlurView } from "expo-blur";
import * as Haptics from "expo-haptics";

let GlassView: React.ComponentType<any> | null = null;
let isLiquidGlassAvailable = () => false;

try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const glass = require("expo-glass-effect");
  GlassView = glass.GlassView;
  isLiquidGlassAvailable = glass.isLiquidGlassAvailable || (() => false);
} catch {
  // Fallback to BlurView when expo-glass-effect is unavailable (e.g. Expo Go)
}

export type TabKey = "Home" | "Categories" | "Search" | "Cart" | "Profile";

interface Props {
  active: TabKey;
  onSelect: (tab: TabKey) => void;
}

const TABS: TabKey[] = ["Home", "Categories", "Search", "Cart", "Profile"];

export const GlassTabBar: React.FC<Props> = ({ active, onSelect }) => {
  const useNativeGlass = Boolean(GlassView && isLiquidGlassAvailable());
  const Container: React.ComponentType<any> = useNativeGlass && GlassView ? GlassView : BlurView;
  const containerProps = useNativeGlass
    ? { style: styles.container, glassEffectStyle: "regular" }
    : { intensity: 75, tint: "light" as const, style: styles.container };

  return (
    <View style={styles.wrapper}>
      <Container {...containerProps}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => {
              Haptics.selectionAsync();
              onSelect(tab);
            }}
            style={[styles.tab, active === tab && styles.activeTab]}
          >
            <Text style={[styles.label, active === tab && styles.activeLabel]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </Container>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: { position: "absolute", bottom: 20, left: 16, right: 16 },
  container: {
    flexDirection: "row",
    borderRadius: 32,
    overflow: "hidden",
    padding: 6,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.45)",
    backgroundColor: "rgba(255,255,255,0.22)",
  },
  tab: { flex: 1, alignItems: "center", paddingVertical: 10, borderRadius: 24 },
  activeTab: { backgroundColor: "#1d1d1f" },
  label: { fontSize: 12, fontWeight: "600", color: "#1d1d1f" },
  activeLabel: { color: "#ffffff" },
});
