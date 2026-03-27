import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { theme } from "../constants/theme";
import { Article } from "../types";

interface Props {
  article: Article;
  onPress: () => void;
}

export default function ArticleCard({ article, onPress }: Props) {
  const timeAgo = (dateStr: string) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const hours = Math.floor(diff / 3600000);
    if (hours < 1) return "Just now";
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.sourceRow}>
        <Text style={styles.source}>{article.source}</Text>
        <Text style={styles.time}>{timeAgo(article.published_at)}</Text>
      </View>
      <Text style={styles.title}>{article.title}</Text>
      <Text style={styles.preview} numberOfLines={2}>
        {article.simplified_summary}
      </Text>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>✨ AI Simplified</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: theme.border,
  },
  sourceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  source: {
    color: theme.purple,
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  time: {
    color: theme.darkGrey,
    fontSize: 12,
  },
  title: {
    color: theme.white,
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 8,
    lineHeight: 22,
  },
  preview: {
    color: theme.grey,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: theme.border,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    color: theme.purple,
    fontSize: 11,
    fontWeight: "600",
  },
});
