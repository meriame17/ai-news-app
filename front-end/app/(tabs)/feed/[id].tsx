import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { layout, theme } from "../../../constants/theme";
import { DUMMY_ARTICLES } from "../../../data/dummyData";

export default function ArticleScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const article = DUMMY_ARTICLES.find((a) => a.id === id);
  const isWeb = Platform.OS === "web";

  if (!article) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{ color: theme.white, padding: 20 }}>
          Article not found.
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={[styles.inner, isWeb && styles.innerWeb]}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backText}>← Back to Feed</Text>
          </TouchableOpacity>

          <Text style={styles.source}>{article.source}</Text>
          <Text style={styles.title}>{article.title}</Text>
          <Text style={styles.date}>
            {new Date(article.published_at).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </Text>

          <View style={styles.divider} />

          <View style={styles.summaryBox}>
            <Text style={styles.summaryLabel}>✨ Plain English Summary</Text>
            <Text style={styles.summaryText}>{article.simplified_summary}</Text>
          </View>

          <TouchableOpacity
            style={styles.chatButton}
            onPress={() => router.push("/(tabs)/chat")}
          >
            <Text style={styles.chatButtonText}>
              💬 Ask questions about this
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  scrollContent: {
    flexGrow: 1,
  },
  inner: {
    padding: 20,
    flex: 1,
  },
  innerWeb: {
    maxWidth: layout.maxWidth,
    width: "100%",
    alignSelf: "center",
    paddingHorizontal: layout.webPadding,
    paddingTop: 40,
    paddingBottom: 60,
  },
  backButton: {
    marginBottom: 24,
  },
  backText: {
    color: theme.purple,
    fontSize: 15,
    fontWeight: "500",
  },
  source: {
    color: theme.purple,
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 10,
  },
  title: {
    color: theme.white,
    fontSize: 28,
    fontWeight: "800",
    lineHeight: 36,
    marginBottom: 10,
    letterSpacing: -0.3,
  },
  date: {
    color: theme.darkGrey,
    fontSize: 13,
    marginBottom: 24,
  },
  divider: {
    height: 1,
    backgroundColor: theme.border,
    marginBottom: 24,
  },
  summaryBox: {
    backgroundColor: theme.card,
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: theme.border,
    marginBottom: 28,
  },
  summaryLabel: {
    color: theme.purple,
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 14,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  summaryText: {
    color: theme.text,
    fontSize: 17,
    lineHeight: 28,
  },
  chatButton: {
    backgroundColor: theme.purple,
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
  },
  chatButtonText: {
    color: theme.white,
    fontSize: 16,
    fontWeight: "700",
  },
});
