import React from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { layout, theme } from "../constants/theme";

const FOOTER_LINKS = ["About", "Privacy", "Terms"];
const SOCIAL_LINKS = ["𝕏  Twitter", "GitHub", "LinkedIn"];

export default function WebFooter() {
  if (Platform.OS !== "web") return null;

  return (
    <View style={styles.wrapper}>
      <View style={styles.inner}>
        {/* Tagline */}
        <Text style={styles.tagline}>
          AI Brain — making artificial intelligence news accessible to everyone.
        </Text>

        {/* Links row */}
        <View style={styles.linksRow}>
          {FOOTER_LINKS.map((link) => (
            <TouchableOpacity key={link}>
              <Text style={styles.link}>{link}</Text>
            </TouchableOpacity>
          ))}
          <View style={styles.divider} />
          {SOCIAL_LINKS.map((link) => (
            <TouchableOpacity key={link}>
              <Text style={styles.link}>{link}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Copyright */}
        <Text style={styles.copyright}>
          © {new Date().getFullYear()} AI Brain. All rights reserved.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: theme.card,
    borderTopWidth: 1,
    borderTopColor: theme.border,
    width: "100%",
  },
  inner: {
    maxWidth: layout.maxWidth,
    width: "100%",
    alignSelf: "center",
    paddingHorizontal: layout.webPadding,
    paddingVertical: 32,
    gap: 16,
  },
  tagline: {
    color: theme.grey,
    fontSize: 14,
    lineHeight: 22,
  },
  linksRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 20,
    alignItems: "center",
  },
  link: {
    color: theme.purple,
    fontSize: 14,
    fontWeight: "500",
  },
  divider: {
    width: 1,
    height: 14,
    backgroundColor: theme.border,
  },
  copyright: {
    color: theme.darkGrey,
    fontSize: 12,
  },
});
