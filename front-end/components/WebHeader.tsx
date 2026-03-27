import { usePathname, useRouter } from "expo-router";
import React from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { layout, theme } from "../constants/theme";

export default function WebHeader() {
  if (Platform.OS !== "web") return null;
  const router = useRouter();
  const pathname = usePathname();

  return (
    <View style={styles.wrapper}>
      <View style={styles.inner}>
        {/* Logo */}
        <TouchableOpacity onPress={() => router.push("/(tabs)/feed")}>
          <Text style={styles.logo}>AI Brain 🧠</Text>
          <Text style={styles.tagline}>AI news in plain English</Text>
        </TouchableOpacity>

        {/* Nav + CTA */}
        <View style={styles.right}>
          <TouchableOpacity onPress={() => router.push("/(tabs)/feed")}>
            <Text
              style={[
                styles.navLink,
                pathname.includes("feed") && styles.navLinkActive,
              ]}
            >
              Feed
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push("/(tabs)/chat")}>
            <Text
              style={[
                styles.navLink,
                pathname.includes("chat") && styles.navLinkActive,
              ]}
            >
              Ask AI
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.ctaButton}>
            <Text style={styles.ctaText}>📱 Get the App</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: theme.card,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
    width: "100%",
  },
  inner: {
    maxWidth: layout.maxWidth,
    width: "100%",
    alignSelf: "center",
    paddingHorizontal: layout.webPadding,
    paddingVertical: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    color: theme.white,
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  tagline: {
    color: theme.darkGrey,
    fontSize: 12,
    marginTop: 2,
  },
  right: {
    flexDirection: "row",
    alignItems: "center",
    gap: 24,
  },
  navLink: {
    color: theme.grey,
    fontSize: 15,
    fontWeight: "500",
  },
  navLinkActive: {
    color: theme.white,
    fontWeight: "700",
  },
  ctaButton: {
    backgroundColor: theme.purple,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  ctaText: {
    color: theme.white,
    fontSize: 14,
    fontWeight: "700",
  },
});
